require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3000,
  dbURL: process.env.DB_URL,
  secretKey: process.env.JWT_SECRET,
};
