const express = require("express");
const app = express();

const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
const flash=require("connect-flash");



const path=require("path");
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/getsignedcookie", (req, res) => {
//     res.cookie("made-in", "India", { signed: true });
//     res.send("signed cookie sent");
// });

// app.get("/verify", (req, res) => {
//     console.log(req.signedCookies);
//     res.send("verified");
// });

// app.get("/getcookies", (req, res) => {
//     res.cookie("greet", "namaste");
//     res.send("cookie sent");
// });

// app.get("/greet", (req, res) => {
//     let { name = "anonymous" } = req.cookies;
//     res.send(`Hi, ${name}`);
// });

// app.get("/", (req, res) => {
//     console.dir(req.cookies);
//     res.send("Hi, I am root!");
// });

// app.use("/users", users);
// app.use("/posts", posts);














// app.use(session({secret:"My suber secretestring",resave:false,saveUninitialized:true}));
// // app.get("/test", (req, res) => {
// //     res.send("test sucessfull!");
// // });


// app.get("/request", (req, res) => {
//     req.session.count = req.session.count ? req.session.count + 1 : 1;
//     res.send(`you sent a request ${req.session.count} times `);
// });








const secessionoption={
    secret:"My suber secretstring",resave:false,saveUninitialized:true};
app.use(session(secessionoption));
app.use(flash());


app.use((req,res,next)=>{
    res.locals.sucessmessage=req.flash("success");
    res.locals.errormessage=req.flash("error");
    next();
});

app.get("/register",(req,res)=>{
    let{name="super"}=req.query;
    console.log(req.session);
    req.session.name=name;
    req.flash("success","user registered sucessfully");
    res.redirect("/hello");
});
app.get("/hello",(req,res)=>{
    // let msg1=req.flash("success");
    // console.log(msg1);

//     res.render("page.ejs",{name:req.session.name,msg:msg1});
    res.locals.sucessmessage=req.flash("success");
    res.locals.errormessage=req.flash("error");
    res.render("page.ejs",{name:req.session.name});
 });

app.listen(3000, () => {
    console.log("server is listening to 3000");
});