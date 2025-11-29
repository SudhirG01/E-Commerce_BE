const categoryController = require("../controllers/category.controller")

module.exports = (app) => {
    // Create Category
    app.post("/categories", categoryController.createCategory)
}