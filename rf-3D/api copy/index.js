const mongoose = require("mongoose");
// unaughtException should be at first
process.on("uncaughtException", error => {
  console.log(error.name, error.message);
  process.exit(1);
});

const app = require("./app");

//CONNECT DATABASE
const db = process.env.DB.replace("<password>", process.env.PASSWORD);
// const db = process.env.DATABASE_LOCAL;
try {
  mongoose.connect(db)
    .then(() => console.log("Connected to database"))
    .catch((error) => console.log(error));
} catch (error) {
  console.log(error);
}

const port = process.env.PORT;
//START SERVER
const server = app.listen(port, () => {
  console.log(`Ozelu API is listening at http://localhost:${port}`);
});

// unnhandled promise rejection
process.on("unhandledRejection", error => {
  console.log(error.name, error.message);
  server.close(() => {
    process.exit(1);
  });
});