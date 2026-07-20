const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsnyc.js");
const ExpressError = require("../utils/ExpressError.js");

const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


//reviews
//post
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

//delet review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports=router;