const express = require("express");
const app = express();

const moviesRouter = require("./routers/movies");

const cors = require("cors");

app.use(cors());

// middleware
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

// rotte
app.use("/movies", moviesRouter);

//  QUESTO VA DOPO TUTTE LE ROTTE
app.use(notFound);

//  QUESTO SEMPRE PER ULTIMO
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server su http://localhost:3000");
});
