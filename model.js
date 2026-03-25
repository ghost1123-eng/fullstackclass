const mongoose = require("mongoose");
const usersSchema = require("./schema");
const user = mongoose.model("user", usersSchema);
module.exports = user;