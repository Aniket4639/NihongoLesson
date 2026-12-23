const express = require("express");
const tourController = require("../controllers/tourController");
const authController = require("../controllers/authController");

const router = express.Router();

// router.param('id', tourController.checkID)

router
  .route("/top-5-cheap")
  .get(authController.protect, tourController.aliasTopTours, tourController.getAllTours);

// router
//   .route("/")
//   .get(tourController.getAllTours)
//   .post(tourController.createTour)
//   .delete(tourController.deleteToursByRating);

// check token loggedIn
router
  .route("/")
  .get(tourController.getAllTours) // ✅ BOTH will run sequentially
  .post(tourController.createTour);

router
  .route("/:id")
  .get(tourController.getTourById)
  .patch(
    authController.protect,
    authController.restrictTo("admin", "lead-guide"), //134 Authorization: User Roles and Permissions
    tourController.updateTour
  )
  .delete(
    authController.protect,
    authController.restrictTo("admin", "lead-guide"), //134 Authorization: User Roles and Permissions
    tourController.deleteTour
  );
module.exports = router;
