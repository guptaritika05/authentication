const express=require("express");
const ejsMate=require("ejs-mate");
const path= require("path");
const cookieParser=require("cookie-parser");
const session=require("express-session");

const app=express();
port=8080;

app.set("view engine","ejs");
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.set("views", path.join(__dirname, "views"));


app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(session({secret:"1234",resave:false,saveUninitialized:true}));

app.get("/form",(req,res)=>{
    console.dir(req.cookies)
    res.send("got the cookies");
    

});

app.get("/forms/login",(req,res)=>{
    res.render("front.ejs")

})

app.get("/login", (req, res) => {
  // res.send("done");
  return res.redirect("signup.ejs")
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;  
  if (email === "kukki123@gmail.com" && password === "password") {
    res.cookie('email',email, { maxAge: 3600000 }); 
    req.session.email = email; 
    return res.render("signup.ejs",{ email})
  //  return res.render("front.ejs", { email});
    
  } else {
    res.send("Invalid credentials");
  }
});

app.get("/signup",(req,res)=>{
    res.render("signup.ejs");
})


app.listen(port, () => {
  console.log(`server is working on ${port}`);
});

