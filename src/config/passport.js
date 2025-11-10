// src/config/passport.js
const passport = require("passport");
//const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const FacebookStrategy = require("passport-facebook").Strategy;
const { User, OAuthAccount } = require("../models");
const bcrypt = require("bcrypt");
const localStrategy = require('../passport/localStrategy');

// Local email/password
passport.use(localStrategy);

// Optional: serialize/deserialize
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  const user = await User.findByPk(id);
  done(null, user);
});

// OAuth link/creation helper
async function findOrCreateOAuthUser(provider, profile, refreshToken, done) {
  try {
    const email = profile.emails?.[0]?.value;
    if (!email) return done(new Error("Email missing from provider"));
    let user = await User.findOne({ where: { email } });
    if (!user) {
      user = await User.create({ email, role: "user" });
    }
    let oa = await OAuthAccount.findOne({
      where: { provider, providerUserId: profile.id },
    });
    if (!oa) {
      await OAuthAccount.create({
        provider,
        providerUserId: profile.id,
        refreshToken,
        userId: user.id,
      });
    } else if (refreshToken !== oa.refreshToken) {
      oa.refreshToken = refreshToken;
      await oa.save();
    }
    return done(null, user);
  } catch (err) {
    done(err);
  }
}

// Google Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_ID,
  clientSecret: process.env.GOOGLE_SECRET,
  callbackURL: process.env.GOOGLE_CB
}, (accessToken, refreshToken, profile, done) => {
  findOrCreateOAuthUser("google", profile, refreshToken, done);
}));

// Facebook Strategy
passport.use(new FacebookStrategy({
  clientID: process.env.FB_ID,
  clientSecret: process.env.FB_SECRET,
  callbackURL: process.env.FB_CB,
  profileFields: ["id", "emails", "name"]
}, (accessToken, refreshToken, profile, done) => {
  findOrCreateOAuthUser("facebook", profile, refreshToken, done);
}));

module.exports = passport;
