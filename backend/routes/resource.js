const express = require("express")
const router = express.Router()

const User = require("../models/user")
const Resource = require("../models/resource")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const {authenticateToken} = require("./userAuth")

//add a resource
router.post("/add-resource", authenticateToken, async (req, res) => {
    try {
        
        const { id } = req.headers;
        const existingUser = await User.findById(id)

        if(!existingUser){
            return res.status(404).json({
                message: "User not found"
            })
        }

        if(existingUser.role !== "admin"){
            return res.status(403).json({
                message: "Forbidden"
            })
        }

        const resourceDoc = new Resource({
            title: req.body.title,
            image: req.body.image,
            link: req.body.link,
            description: req.body.description,
            category: req.body.category,
            level: req.body.level,
            subject: req.body.subject
        })

        await resourceDoc.save()
        return res.status(201).json({
            message: "Resource added successfully",
            resource: resourceDoc
        })
      

        
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
})


//update a resource
router.put("/update-resource", authenticateToken, async (req, res) => {
    try {
        
        const { id } = req.headers;
        await Resource.findByIdAndUpdate(id, {
            title: req.body.title,
            image: req.body.image,
            link: req.body.link,
            description: req.body.description,
            category: req.body.category,
            level: req.body.level,
            subject: req.body.subject
        })

        return res.status(200).json({
            message: "Resource updated successfully"
        })


        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error"
        })
        
    }

})

//delete a resource
router.delete("/delete-resource", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        await Resource.findByIdAndDelete(id)
        return res.status(200).json({
            message: "Resource deleted successfully"
        })
        
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
})

//get all resources
router.get("/get-resources", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const existingUser = await User.findById(id)

        if(!existingUser){
            return res.status(404).json({ message: "User not found" })
        }
        if(!existingUser.level || !existingUser.subject){
            return res.status(400).json({ message: "User level and subject must be set" })
        }

        const resources = await Resource.find({
            level: existingUser.level,
            subject: existingUser.subject
        }).sort({ createdAt: -1 })
        return res.status(200).json({
            status: "success",
            data: resources
        })
       
        
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
})


//get resouces by catagory
router.get("/get-resources/:category", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const existingUser = await User.findById(id)

        if(!existingUser){
            return res.status(404).json({ message: "User not found" })
        }
        if(!existingUser.level || !existingUser.subject){
            return res.status(400).json({ message: "User level and subject must be set" })
        }

        const resources = await Resource.find({
            category: req.params.category,
            level: existingUser.level,
            subject: existingUser.subject
        }).sort({ createdAt: -1 })
        return res.status(200).json(resources)
        
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
})


//get resource by id
router.get("/get-resource/:id", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const existingUser = await User.findById(id)

        if(!existingUser){
            return res.status(404).json({ message: "User not found" })
        }

        const resourceDoc = await Resource.findById(req.params.id)
        if(!resourceDoc){
            return res.status(404).json({ message: "Resource not found" })
        }

        if(resourceDoc.level !== existingUser.level || resourceDoc.subject !== existingUser.subject){
            return res.status(403).json({ message: "Forbidden" })
        }
        return res.status(200).json(resourceDoc)
        
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
        
    }
})



module.exports= router;