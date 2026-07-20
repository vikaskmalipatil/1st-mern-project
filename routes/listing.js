const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsnyc.js");

const{listingSchema,reviewSchema}=require("../schema.js");
const {isLoggedIn}=require("../middleware.js");
const{isOwner,validateListing}=require("../middleware.js");
const Listing=require("../models/listing.js");
const listingController=require("../controllers/listings.js");



router.route("/")
.get(
  
  wrapAsync(listingController.index),
)
//create route
.post(
  
  isLoggedIn,
  validateListing,
  wrapAsync(listingController.createListing),
);

//new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.put(
  
  isLoggedIn,
  isOwner,
  validateListing,
  wrapAsync(listingController.updateListing),
)
.get(
 
  wrapAsync(listingController.showListing),
)
.delete(
  
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListing),
);




//edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);


module.exports = router;