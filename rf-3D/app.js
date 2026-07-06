/* eslint-disable prettier/prettier */

const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");
const cors = require("cors");
const path = require("path");
const dbMiddleware = require("./middleware/db");

const authRoute = require('./routes/auth');
const userRoute = require('./routes/user');
const ravenRoute = require('./routes/raven');
const assetsRoute = require('./routes/assets');

const app = express();

// app.post('/webhook', express.raw({type: 'application/json'}), webhook);

//Cross origin resource sharing
app.use(cors());

//body parser
app.use(express.json({ limit: "10mb" }));

// Data sanitization: NoSQL Query injection
app.use(mongoSanitize());
app.use(express.static("public"));

// const bodyParser = require("body-parser");

// app.use(bodyParser.urlencoded({ extended: false }));

require("dotenv").config({ path: path.resolve(process.cwd(), "config.env") });


// app.use(dbMiddleware);





// app.use(bodyParser.raw({ inflate: true, limit: "10mb", type: "text/xml" }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RF-3D API is running successfully 🚀",
    version: "1.0.0",
  });
});

app.use('/api/raven', ravenRoute);

app.use('/api/auth', authRoute);
app.use('/api/user', userRoute);
app.use('/api/assets', assetsRoute);


if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static('client/build'));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

//404 not found error (unhandled routes )
// app.all("*", (req, res, next) => {
//   // passing anything in next() considers an error by default
//   return res.status(400).send({
//     message: `This route ${req.originalUrl} does not exist.`,
//     status: "fail",
//   });
// });

module.exports = app;
