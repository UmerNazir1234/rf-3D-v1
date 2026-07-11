const mongoose = require("mongoose");
// unaughtException should be at first
process.on("uncaughtException", error => {
  console.log(error.name, error.message);
  process.exit(1);
});

const app = require("./app");

//CONNECT DATABASE
const db = process.env.DB ? process.env.DB.replace("<password>", process.env.PASSWORD || "") : "";
if (db) {
  try {
    mongoose.connect(db)
      .then(() => console.log("Connected to database"))
      .catch((error) => console.log("Database connection error:", error));
  } catch (error) {
    console.log(error);
  }
} else {
  console.error("Database connection string (DB) is not defined in environment variables!");
}

let server;
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  //START SERVER
  server = app.listen(port, () => {
    console.log(`Rf Architects API is listening at http://localhost:${port}`);
  });
}

// unnhandled promise rejection
process.on("unhandledRejection", error => {
  console.log(error.name, error.message);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

module.exports = app;