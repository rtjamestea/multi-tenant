// src/utils/validatePassword.js
require('dotenv').config();

const validatePassword = (password) => {
  const errors = [];

  const minLength = parseInt(process.env.PASSWORD_MIN_LENGTH || '8');
  const requireUppercase = process.env.PASSWORD_REQUIRE_UPPERCASE !== 'false';
  const requireLowercase = process.env.PASSWORD_REQUIRE_LOWERCASE !== 'false';
  const requireNumber = process.env.PASSWORD_REQUIRE_NUMBER !== 'false';
  const requireSpecial = process.env.PASSWORD_REQUIRE_SPECIAL !== 'false';

  if (password.length < minLength) {
    errors.push(`Password must be at least ${minLength} characters long.`);
  }
  if (requireUppercase && !/[A-Z]/.test(password)) {
    errors.push("Password must include at least one uppercase letter.");
  }
  if (requireLowercase && !/[a-z]/.test(password)) {
    errors.push("Password must include at least one lowercase letter.");
  }
  if (requireNumber && !/[0-9]/.test(password)) {
    errors.push("Password must include at least one number.");
  }
  if (requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Password must include at least one special character.");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = validatePassword;
