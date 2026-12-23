// Mongodb server --> database --> collection --> documents(json data)
// collection --> model
// document --> schema
// schema ==> Document Structure --> Document Look and Data Validation

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/mongodb-basic");

const userSchema = mongoose.Schema({
    username: String,
    fullname: String,
    email: String,
    isActive: Boolean,
});

module.exports = mongoose.model("user", userSchema);

//string --> text, email, special texts
// number --> number
// boolean --> true, false
// objectId --> mongodb Id