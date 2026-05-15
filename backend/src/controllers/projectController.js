const prisma = require("../config/prisma");

// Gets only the projects owned by the logged-in user
async function getProjects(req, res) {
  try {
    const projects = await prisma.project.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        tasks: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(projects);
  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({
      message: "Failed to get projects",
    });
  }
}

// Creates a project for the logged-in user
async function createProject(req, res) {
  try {
    const {
      title,
      description,
      status,
      progress,
      githubUrl,
      liveUrl,
      technologies,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        status: status || "Planning",
        progress: progress ? Number(progress) : 0,
        githubUrl: githubUrl || null,
        liveUrl: liveUrl || null,
        technologies: technologies || null,
        userId: req.user.id,
      },
    });

    res.status(201).json(project);
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({
      message: "Failed to create project",
    });
  }
}

// Updates only projects owned by the logged-in user
async function updateProject(req, res) {
  try {
    const { projectId } = req.params;
    const {
      title,
      description,
      status,
      githubUrl,
      liveUrl,
      technologies,
    } = req.body;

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

    if (!title || !description || !status) {
      return res.status(400).json({
        message: "Title, description, and status are required",
      });
    }

    const updatedProject = await prisma.project.update({
      where: {
        id: Number(projectId),
      },
      data: {
        title,
        description,
        status,
        githubUrl: githubUrl || null,
        liveUrl: liveUrl || null,
        technologies: technologies || null,
      },
    });

    res.json(updatedProject);
  } catch (error) {
    console.error("Update project error:", error);
    res.status(500).json({
      message: "Failed to update project",
    });
  }
}

// Deletes only projects owned by the logged-in user
async function deleteProject(req, res) {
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

    await prisma.project.delete({
      where: {
        id: Number(projectId),
      },
    });

    res.json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete project error:", error);
    res.status(500).json({
      message: "Failed to delete project",
    });
  }
}

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};