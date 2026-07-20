const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema}=require("./schema.js");
const {reviewSchema}=require("./schema.js");
module.exports.isLoggedIn = (req, res, next) => {    
    if (!req.isAuthenticated()) {
        req.session.redirectUrl=req.originalUrl;
        req.flash("error", "You must be signed in first!");
        return res.redirect("/login");
    }
    next();
};


module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner=async (req,res,next)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
     if( !listing.owner.equals(res.locals.currentUser._id)){
          req.flash("error", "You do not have permission to edit this listing");
          return res.redirect(`/listings/${id}`);
        }
        next();
};

module.exports.validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body, { abortEarly: false });

  if (error) {
    const errMsg = error.details.map(el => el.message).join(", ");
    return next(new ExpressError(400, errMsg));
  }

  next();
};
module.exports.validateReview = (req, res, next) => {
  if (req.body?.review?.rating !== undefined && req.body.review.rating !== "") {
    req.body.review.rating = Number(req.body.review.rating);
  }

  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map(el => el.message).join(", ");
    throw new ExpressError(400, errMsg);
  }
  next();
};

module.exports.isReviewAuthor=async (req,res,next)=>{
    let {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }
    if( !review.author.equals(res.locals.currentUser._id)){
          req.flash("error", "You did not create this review, you do not have permission to delete it");
          return res.redirect(`/listings/${id}`);
        }
        next();
};