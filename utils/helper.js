const mongoose = require("mongoose");

exports.isEmailValid = (email) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};

exports.createObjectId = (id) => {
  try {
    const userObjectId = mongoose.Types.ObjectId.createFromHexString(id);
    return userObjectId;
  } catch (error) {
    console.log(error);
  }
};

exports.isIdValid = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};
