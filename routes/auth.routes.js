const authController = require("../controllers/auth.controller")
const authMw = require("../middlewares/auth.mw")

module.exports = (app) => {
    // SignUp
    app.post("/signup", [authMw.verifySignUpBody], authController.signUp)

    // SignIn
    app.post("/signin", authController.signIn)
}