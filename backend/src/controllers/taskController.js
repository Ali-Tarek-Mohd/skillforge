const prisma = require("../config/prisma");

// Recalculates project progress based on completed tasks
async function updateProjectProgress(projectId) {
  const totalTasks = await prisma.task.count({
    where: {
      projectId: Number(projectId),
    },
  });

  const completedTasks = await prisma.task.count({
    where: {
      projectId: Number(projectId),
      completed: true,
    },
  });

  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  await prisma.project.update({
    where: {
      id: Number(projectId),
    },
    data: {
      progress,
    },
  });

  return progress;
}

// Gets tasks only if the project belongs to the logged-in user
async function getTasksByProject(req, res) {
  try {
    const { projectId } = req.params;

    const project = await prisma.project.findFirst({
      where: {
        id: Number(projectId),
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const tasks = await prisma.task.findMany({
      where: {
        projectId: Number(projectId),
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(tasks);
  } catch (error) {
    console.error("Get tasks error:", error);
    res.status(500).json({
      message: "Failed to get tasks",
    });
  }
}

// Creates a task only inside a project owned by the logged-in user
async function createTask(req, res) {
  try {
    const { projectId } = req.params;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    const project = await prisma.project.findFirst({
      where: {
        id: Number(projectId),
        userId: req.user.id,
      },
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const task = await prisma.task.create({
      data: {
        title,
        projectId: Number(projectId),
      },
    });

    const progress = await updateProjectProgress(projectId);

    res.status(201).json({
      task,
      projectProgress: progress,
    });
  } catch (error) {
    console.error("Create task error:", error);
    res.status(500).json({
      message: "Failed to create task",
    });
  }
}

// Toggles a task only if it belongs to a project owned by the logged-in user
async function toggleTask(req, res) {
  try {
    const { taskId } = req.params;

    const task = await prisma.task.findUnique({
      where: {
        id: Number(taskId),
      },
      include: {
        project: true,
      },
    });

    if (!task || task.project.userId !== req.user.id) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: Number(taskId),
      },
      data: {
        completed: !task.completed,
      },
    });

    const progress = await updateProjectProgress(updatedTask.projectId);

    res.json({
      task: updatedTask,
      projectProgress: progress,
    });
  } catch (error) {
    console.error("Toggle task error:", error);
    res.status(500).json({
      message: "Failed to toggle task",
    });
  }
}

// Deletes a task only if it belongs to a project owned by the logged-in user
async function deleteTask(req, res) {
  try {
    const { taskId } = req.params;

    const task = await prisma.task.findUnique({
      where: {
        id: Number(taskId),
      },
      include: {
        project: true,
      },
    });

    if (!task || task.project.userId !== req.user.id) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await prisma.task.delete({
      where: {
        id: Number(taskId),
      },
    });

    const progress = await updateProjectProgress(task.projectId);

    res.json({
      message: "Task deleted successfully",
      projectProgress: progress,
    });
  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({
      message: "Failed to delete task",
    });
  }
}

module.exports = {
  getTasksByProject,
  createTask,
  toggleTask,
  deleteTask,
};