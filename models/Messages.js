const mongoose = require("mongoose");


const messagesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },
  },
  {
    versionKey: false,
  }
);


module.exports = mongoose.model("Messages", messagesSchema);
