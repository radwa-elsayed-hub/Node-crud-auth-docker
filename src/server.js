const mongoose = require("mongoose");
const config = require("./config");
const app = require("./app");

mongoose
  .connect(config.mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(config.port, () =>
      console.log(`Server running on port ${config.port}`)
    );
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });
