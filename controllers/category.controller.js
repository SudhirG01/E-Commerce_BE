const categoryModel = require("../models/category.model")

const createCategory = async (req, res) => {
    
    try {
        const category = await categoryModel.create({
            name : req.body.name,
            description : req.body.description
        })

        return res.status(200).send(category)
        
    }catch(err){
        console.log("Getting error while creating category")
        return res.status(500).send({
            message : "Failed ! Getting error while creating category"
        })
    }
}

module.exports = {
    createCategory : createCategory
}