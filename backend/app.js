require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const morgan = require("morgan");
const helmet = require('helmet');
const cors = require('cors');
const Tour = require("./models/tourModel");
const lessonRouter = require("./routes/lessonRoute");
const userRouter = require("./routes/userRoute");
const { xss } = require('express-xss-sanitizer');

const app = express();


// 🛡️ SECURE HEADERS FIRST: Place Helmet at the top of the stack so
// protective HTTP headers are applied to EVERY response, including
// errors, static files, and early API route exits.
app.use(helmet());
app.use(cors({
  origin: (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "")
}))
app.use(express.json());


//logger
app.use(morgan("dev"));


// //protects your app from Cross-Site Scripting (XSS)—an attack where someone submits hidden code (like <script>stealCookies()</script>)
app.use(xss()); 

app.set("query parser", "extended"); // for query paramter lte, gte


app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});


app.use("/api/v1/lessons", lessonRouter);
app.use("/api/v1/users", userRouter);

module.exports = app;
