const userModel = require("../models/user.model")

const verifySignUpBody = async (req, res, next) => {
    // Intercept the api
    
    // Read the request body
    try{

        if(!req.body.name){
            return res.status(400).send({
                message : "Name is not provided !!"
            })
        }
        if(!req.body.username){
            return res.status(400).send({
                message : "Username is not provided !!"
            })
        }
        if(!req.body.email){
            return res.status(400).send({
                message : "Email is not provided !!"
            })
        }

        // Checking if user with same username is present in the db or not.
        var user = await userModel.findOne({username : req.body.username})

        if(user){
            return res.status(400).send({
                message : "User with same username is already present !!"
            })
        }

        user = await userModel.findOne({email : req.body.email})

        if(user){
            return res.status(400).send({
                message : "This Email is already registered !!"
            })
        }

        next();
    }catch(err) {
        console.log("Error while validating the user", err)
        res.status(500).send({
            message : "Error while validating the user"
        }) 
    }
}

module.exports = {
    verifySignUpBody : verifySignUpBody
}