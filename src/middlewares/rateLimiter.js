const rateLimit = require('express-rate-limit');
const { ActionLog } = require('../models');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: async (req, res) => {
    // Log blocked request
    await ActionLog.create({
      userId: req.user?.id || null,
      action: 'rate_limit_block',
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      metadata: JSON.stringify({ url: req.originalUrl }),
    });

    res.status(429).json({ message: 'Too many requests, please try again later.' });
  }
});

module.exports = limiter;


// Use the Rate Limiter Middleware

// Apply globally or per route in app.js:

// const rateLimiter = require('./middlewares/rateLimiter');
// app.use(rateLimiter); // Global

// Or on sensitive routes only:

// router.post('/auth/login', rateLimiter, loginHandler);
