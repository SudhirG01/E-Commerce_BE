const express = require("express")
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const serverConfig = require("./configs/server.config")
const dbConfig =  require("./configs/db.config")
const userModel = require("./models/user.model") 

// initializing the server.
const app = express();

// Middleware to convert incoming JSON request to JS object.
app.use(express.json())

// defining path to create DB.
mongoose.connect(dbConfig.DB_URL)

// creating/starting connection with mongoDB server. 
const db = mongoose.connection;

// handling error if connection fails.
db.on("error", () => {
    console.log("Getting error while connecting to mongoDB")
})

// handling if connection happens successfully.
db.once("open", () => {
    console.log("Connected to MongoDB")
    init(); // initialization function
})

const init = async () => {

    try {
        let user = await userModel.findOne({userType : "ADMIN"})
    
        // check if admin is present or not. 
        if(user) {
            console.log("Admin is already present")
            return;
        }
    } catch(err) {
        console.log("Error while reading the data", err);
    }

    // creating an admin if not present.
    try {
        user = await userModel.create({
            name : "Sudhir",
            username : "suds123",
            email : "sudhir@gmail.com",
            password : bcrypt.hashSync("Welcome@01", 8),
            userType : "ADMIN",
        })
    
        console.log("Admin Created : ", user)
    } catch(err) {
        console.log("Error while creating admin", err)
    }
}

// Stich the routes to the server.
require("./routes/auth.routes")(app)
require("./routes/category.routes")(app)

// Starting the server
app.listen(serverConfig.PORT, () => {
    console.log("Server started at port number : ", serverConfig.PORT);
})