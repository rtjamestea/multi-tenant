const logAction = async ({ req, userId, action, metadata = {} }) => {
  await ActionLog.create({
    userId,
    action,
    ip: req.ip,
    userAgent: req.headers['user-agent'],
    metadata
  });
};

module.exports = { logAction };
