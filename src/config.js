// require("dotenv").config();

require("dotenv").config({
  path: process.env.NODE_ENV === "test" ? ".env.test" : ".env",
});


module.exports = {
  port: process.env.PORT || 3000,
  //   mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/myappdb",
  // mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/myappdb",
  mongoUri: process.env.MONGO_URI || "mongodb://mongo:27017/myappdb",

  jwtSecret: process.env.JWT_SECRET || "changeme",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  bcryptSaltRounds: +process.env.BCRYPT_SALT_ROUNDS || 10,
};
