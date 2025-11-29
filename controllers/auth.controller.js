const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const secret = require("../configs/auth.config");

// Creating a method to register.
const signUp = async (req, res) => {

    // reading request body on api call
    const request_body = req.body;

    // creating/registering the user
    try {
        user = await userModel.create({
            name : request_body.name,
            username : request_body.username,
            email : request_body.email,
            password : bcrypt.hashSync(request_body.password, 8),
            userType : request_body.userType
        })

        const user_obj = {
            name : user.name,
            username : user.username,
            email : user.email,
            userType : user.userType,
            createdAt : user.createdAt,
            updatedAt : user.updatedAt
        }
    
        return res.status(201).send(user_obj);

    } catch(err) {
        console.log("Error while registering user", err)
        return res.status(500).send({
            message : "Getting error while creating the user"
        });
    }
}

const signIn = async (req, res) => {
    // read body
    // search user with username 
    const user = await userModel.findOne({username : req.body.username})

    if(user == null){
        return res.status(400).send({
            message : "Failed to Login ! Username is not valid"
        })
    }

    // vaidate password
    const isPasswordValid = bcrypt.compareSync(req.body.password, user.password)

    if(!isPasswordValid){
        return res.status(400).send({
            message : "Failed to Login ! Password is incorrect"
        })
    }

    // generate token
    const token = jwt.sign({id : user.username}, secret.secretKey, {expiresIn : 120})

    res.status(200).send({
        name : user.name,
        username : user.username, 
        email : user.email,
        userType : user.userType,
        accessToken : token
    })
}

module.exports = {
    signUp : signUp,
    signIn : signIn
}