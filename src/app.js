
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/auth.routes");
const booksRoutes = require("./routes/books.routes");
const errorMiddleware = require("./middlewares/error.middleware");
const setupSwagger = require("../swagger"); 

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));


setupSwagger(app);

app.use("/api/auth", authRoutes);
app.use("/api/books", booksRoutes);

app.get("/", (req, res) => res.json({ ok: true, msg: "API is running" }));

app.use(errorMiddleware);

module.exports = app;
