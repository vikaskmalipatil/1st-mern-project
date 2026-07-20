const express = require("express");
const mongoose = require("mongoose");
const app = express();

const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsnyc.js");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const flash=require("connect-flash");
const listingsrouter=require("./routes/listing.js");
const reviewsrouter=require("./routes/review.js");
const userrouter=require("./routes/user.js");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");






async function main() {
  await mongoose.connect("mongodb://localhost:27017/wanderlust");
}
main()
  .then(() => {
    console.log("connected to mongodb");
  })
  .catch((err) => {
    console.log("error connecting to mongodb", err);
  });

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

const sessionoption = {
  secret: "My super secret string",
  resave: false,
  saveUninitialized: true,
  cookie:{
    expires:Date.now()+1000*60*60*24*7,
    maxAge:1000*60*60*24*7,
    httpOnly:true,
  }
};
app.get("/", (req, res) => {
  res.send("hellouncle");
});
app.use(session(sessionoption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());







app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.error=req.flash("error");
  res.locals.currentUser=req.user;
  next();
}
);

// app.get("/demouser",async(req,res)=>{
//   let fakeuser=new User({email:"demo@example.com",username:"demouser"});
//   let registeredUser=await User.register(fakeuser,"demopassword");
//   res.send(registeredUser);
// });



app.use("/listings",listingsrouter);

app.use("/listings/:id/reviews",reviewsrouter);
app.use("/",userrouter);
// app.get("/listings",async (req,res)=>{
//     let samplelisting=new Listing({
//         title:"Eiffel Tower",
//         description:"The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.",
//         price:100,
//         location:"Paris",
//         country:"France",
//     });
//     await samplelisting.save();
//     console.log("sample was saved");
//     res.send("sample listing was saved to database");
// });
// 404 handler (must come AFTER all routes)
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { err });
  //res.status(statusCode).send(message);
});






app.listen(8081, () => {
  console.log("server is listening to port 8080");
});
