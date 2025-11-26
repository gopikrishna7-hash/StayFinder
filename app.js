// app.js — quick dev version: connect-mongo disabled so it runs without errors
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const expressErr = require("./utils/expressErr.js");
const session = require("express-session");
// const MongoStore = require("connect-mongo"); // disabled for dev quick-fix
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./model/user.js");

// multer (if used)
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

// routers
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const dbUrl = process.env.ATLASDB_URL;
if (!dbUrl) {
  console.error("Missing ATLASDB_URL in .env");
  process.exit(1);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// connect to MongoDB
(async function main() {
  try {
    await mongoose.connect(dbUrl); // no deprecated options
    console.log("db connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
})();

// ---------------------
// SESSION (DEV QUICK-FIX)
// ---------------------
// We intentionally do NOT use connect-mongo here to avoid the runtime error.
// This will use express-session's MemoryStore (OK for local development ONLY).
const sessionOptions = {
  secret: process.env.SECRET || "fallbackSecret",
  resave: false,
  saveUninitialized: false,
  // store: undefined -> MemoryStore used
  cookie: {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxAge: 7 * 24 * 60 * 60 * 1000,
   

    httpOnly: true
  }
};

app.use(session(sessionOptions));
app.use(flash());

// passport initialization
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// expose locals
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user || null;
  next();
});

// root route (redirect to listings)
app.get("/", (req, res) => {
  return res.redirect("/listings");
});

// mount routers
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// catch-all (non-error handler signature)
app.all("*", (req, res, next) => {
  next(new expressErr(404, "Page not found!"));
});

// error handler — guard against double-send
app.use((err, req, res, next) => {
  if (res.headersSent) {
    // If headers already sent, delegate to the default Express error handler
    return next(err);
  }
  const { statusCode = 500, message = "Something went wrong." } = err;
  console.error(err);
  res.status(statusCode).render("error", { message });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
