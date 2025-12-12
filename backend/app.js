// Built-in modules
const express = require("express");
const cors = require("cors");

// Custom modules
const divisionsRouter = require("./Routers/divisionsRouter");
const cornersRouter = require("./Routers/cornersRouter");
const menuRouter = require("./Routers/menuRouter");
const ordersRouter = require("./Routers/ordersRouter");
const adminsRouter = require("./Routers/adminsRouter");
const ingredientsRouter = require("./Routers/ingredientsRouter");
const foodIngredientsRouter = require("./Routers/food_ingredientsRouter");

const app = express();

// Enables CORS middleware before setting up routes
const corsOptions = {
  origin: true,
  credentials: true,
};
app.use(cors(corsOptions));

// Middleware for parsing JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("test url");
});

// All routes
app.use("/api/v1/divisions", divisionsRouter);
app.use("/api/v1/corners", cornersRouter);
d;
app.use("/api/v1/menu", menuRouter);
app.use("/api/v1/orders", ordersRouter);
app.use("/api/v1/ingredients", ingredientsRouter);
app.use("/api/v1/food_ingredients", foodIngredientsRouter);
app.use("/api/v1/admins", adminsRouter);

module.exports = app;
