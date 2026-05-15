function getHealthStatus(req, res) {
  res.json({
    status: "ok",
    app: "SkillForge API",
  });
}

module.exports = {
  getHealthStatus,
};