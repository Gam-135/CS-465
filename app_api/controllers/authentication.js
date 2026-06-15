const mongoose = require('mongoose');
const User = mongoose.model('users');
const passport = require('passport');

const register = async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({
      message: 'All fields are required'
    });
  }

  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email
    });

    user.setPassword(req.body.password);

    await user.save();

    const token = user.generateJWT();

    return res.status(200).json({
      token
    });
  } catch (error) {
    return res.status(400).json(error);
  }
};

const login = (req, res, next) => {
  console.log('Login controller reached');
  console.log('Request body:', req.body);

  if (!req.body.email || !req.body.password) {
    return res.status(400).json({
      message: 'All fields required'
    });
  }

  passport.authenticate('local', (err, user, info) => {
    console.log('Passport callback reached');
    console.log('Error:', err);
    console.log('User found:', Boolean(user));
    console.log('Info:', info);

    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json(
        info || { message: 'Authentication failed' }
      );
    }

    const token = user.generateJWT();

    return res.status(200).json({
      token
    });
  })(req, res, next);
};
module.exports = {
  register,
  login
};