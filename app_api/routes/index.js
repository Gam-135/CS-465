const express = require('express');
const router = express.Router();
const authController = require('../controllers/authentication');
const { expressjwt: jwt } = require('express-jwt');
const tripsController = require('../controllers/trips');

const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256']
});
// GET all trips
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(auth, tripsController.tripsAddTrip);

// GET one trip by code
router
  .route('/register')
  .post(authController.register);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(auth, tripsController.tripsUpdateTrip)
  .delete(auth, tripsController.tripsDeleteTrip);

// POST login
router
  .route('/login')
  .post(authController.login);

module.exports = router;
