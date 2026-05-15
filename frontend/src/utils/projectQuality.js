import { isValidGithubUrl, isValidWebUrl } from "./urlValidation";

export function calculateQualityScore(project) {
  let score = 0;
  const strengths = [];
  const suggestions = [];

  const hasDescription = project.description && project.description.length >= 30;
  const hasTechnologies = Boolean(project.technologies);
  const hasTasks = project.tasks.length > 0;
  const hasCompletedTask = project.tasks.some((task) => task.completed);

  const hasGithub =
    Boolean(project.githubUrl) && isValidGithubUrl(project.githubUrl);

  const hasLiveDemo =
    Boolean(project.liveUrl) && isValidWebUrl(project.liveUrl);

  const hasProgress = project.progress > 0;

  if (hasDescription) {
    score += 15;
    strengths.push("Project has a meaningful description.");
  } else {
    suggestions.push("Write a clearer project description.");
  }

  if (hasTechnologies) {
    score += 20;
    strengths.push("Technologies are listed.");
  } else {
    suggestions.push("Add technologies such as React, Node.js, or SQLite.");
  }

  if (hasTasks) {
    score += 15;
    strengths.push("Project has tasks for progress tracking.");
  } else {
    suggestions.push("Add tasks to show how the project is being built.");
  }

  if (hasCompletedTask) {
    score += 15;
    strengths.push("At least one task has been completed.");
  } else {
    suggestions.push("Complete at least one task to show progress.");
  }

  if (hasGithub) {
    score += 15;
    strengths.push("Valid GitHub repository link is added.");
  } else {
    suggestions.push("Add a valid GitHub repository link.");
  }

  if (hasLiveDemo) {
    score += 10;
    strengths.push("Valid live demo link is added.");
  } else {
    suggestions.push("Add a valid live demo link when the project is deployed.");
  }

  if (hasProgress) {
    score += 10;
    strengths.push("Project progress is being tracked.");
  } else {
    suggestions.push("Complete tasks to increase the progress score.");
  }

  return {
    score,
    strengths,
    suggestions,
  };
}

export function getScoreStatus(score) {
  if (score >= 90) {
    return {
      label: "Excellent",
      textColor: "text-emerald-300",
      barColor: "bg-emerald-500",
      badgeClass: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    };
  }

  if (score >= 70) {
    return {
      label: "Portfolio Ready",
      textColor: "text-indigo-300",
      barColor: "bg-indigo-500",
      badgeClass: "border-indigo-400/20 bg-indigo-500/10 text-indigo-300",
    };
  }

  if (score >= 40) {
    return {
      label: "Good Start",
      textColor: "text-amber-300",
      barColor: "bg-amber-500",
      badgeClass: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    };
  }

  return {
    label: "Needs Work",
    textColor: "text-red-300",
    barColor: "bg-red-500",
    badgeClass: "border-red-400/20 bg-red-500/10 text-red-300",
  };
}