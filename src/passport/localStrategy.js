const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const { User } = require('../models');

const MAX_ATTEMPTS = process.env.PASSWORD_MAX_ATTEMPTS || 3;
const LOCK_DURATION_MINUTES = process.env.LOCK_DURATION_MINUTES || 15;

module.exports = new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return done(null, false, { message: 'Invalid credentials' });

    // Check if account is locked
    if (user.locked_until && new Date() < user.locked_until) {
      return done(null, false, {
        message: 'Account locked. Try again later.',
      });
    }

    //const isMatch = await bcrypt.compare(password, user.password);
    const isMatch = await (async () => {
        console.log("Password from request:", password);
        console.log("Password hash from DB:", user.password);
        return bcrypt.compare(password, user.password_hash);
    })();
    if (!isMatch) {
      user.login_attempts += 1;

      if (user.login_attempts >= MAX_ATTEMPTS) {
        user.locked_until = new Date(Date.now() + LOCK_DURATION_MINUTES * 60 * 1000);
      }

      await user.save();
      return done(null, false, { message: 'Invalid credentials' });
    }

    // Reset on success
    user.login_attempts = 0;
    user.locked_until = null;
    await user.save();

    return done(null, user);
  } catch (err) {
    return done(err);
  }
});
