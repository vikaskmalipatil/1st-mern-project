const Listing = require("../models/listing");

module.exports.index=async (req, res) => {
    const allListings = await Listing.find({});

    res.render("listing/index.ejs", { allListings });
  };

module.exports.renderNewForm=(req, res) => {
  
  res.render("listing/new.ejs");
}

module.exports.renderEditForm=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Cannot find that listing");
      return res.redirect("/listings");
    }
    res.render("listing/edit.ejs", { listing });
  }

module.exports.showListing=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if (!listing) {
      req.flash("error", "Cannot find that listing");
      return res.redirect("/listings");
    }
    res.render("listing/show.ejs", { listing });
  }

module.exports.createListing=async (req, res, next) => {
    const newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success", "Successfully made a new listing");
    res.redirect("/listings");
  }

module.exports.updateListing=async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    req.flash("success", "Successfully updated a listing");
    res.redirect(`/listings/${id}`);
  }

module.exports.destroyListing=async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Successfully deleted a listing");
    res.redirect("/listings");
  }