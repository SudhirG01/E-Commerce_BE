const mongoose = require("mongoose")

// Creating or Defining user schema 

const user_schema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    username : {
        type : String,
        required : true,
        unique : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
        minLength : 10,
        lowercase : true
    },
    password : {
        type : String,
        required : true
    },
    userType : {
        type : String,
        default : "CUSTOMER",
        enum : ["ADMIN","CUSTOMER"] // userType can only be one of this.
    }
}, {timestamps : true, versionKey : false})

module.exports = mongoose.model("User",user_schema)