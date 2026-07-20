const express=require("express");
const router=express.Router();
const passport=require("passport");
const {saveRedirectUrl}=require("../middleware");
const userController=require("../controllers/users.js");



router.route("/signup")
.get(userController.renderSignupForm)
.post(userController.signup);

//router.get("/signup", userController.renderSignupForm);

// router.post("/signup", async (req, res, next) => {
//     try {
//         let { username, email, password } = req.body;
//         const newUser = new User({ email, username });
//         const registeredUser = await User.register(newUser, password);
//         req.login(registeredUser, (err) => {
//             if (err) return next(err);
//             req.flash("success", "Welcome to the site");
//             res.redirect("/listings");
//         });
//         await User.register(newUser, password);

//         res.redirect("/listings");
//     } catch (err) {
//         next(err);
//         res.redirect("/signup");
//     }
// });
//router.post("/signup", userController.signup);


router.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);

// router.get("/login", userController.renderLoginForm);


// router.post("/login",saveRedirectUrl,passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), userController.login);

router.get("/logout", userController.logout);

module.exports=router;