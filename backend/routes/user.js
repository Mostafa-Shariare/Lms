const express = require("express")
const router = express.Router()

const user = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const {authenticateToken} = require("./userAuth")


//sign-up
router.post("/signup", async (req, res) => {
    try {
        const { username, email, password, level, subject  } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        if(username.length < 3){
            return res.status(400).json({
                message: "Username must be at least 3 characters long"
            })
        }

        //check if username exists
        const existingUser = await user.findOne({ username: username })
        if (existingUser) {
            return res.status(400).json({
                message: "Username already exists"
            })
        }

        //check if email exists
        const existingEmail = await user.findOne({ email: email })
        if (existingEmail) {
            return res.status(400).json({
                message: "Email already exists"
            })
        }

        //check password length
        if(password.length < 6){
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            })
        }

        //check level
        if(level == " "){
            return res.status(400).json({
                message: " Level is required"
            })
        }

        //check subject
        if(subject == " "){
            return res.status(400).json({
                message: " Subject is required"
            })
        }


        //hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        //create user
        const newUser = new user({
            username: username,
            email: email,
            password: hashedPassword,
            level: level,
            subject: subject
        })

        const savedUser = await newUser.save()
        res.status(201).json({
            message: "User created successfully",
            user: savedUser
        })

        

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
        
    }
})


//login
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body

        const existingUser = await user.findOne({ username: username })
        if (!existingUser) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const isMatch = await bcrypt.compare(password, existingUser.password)
        if (isMatch) {
            const authClaims = [
                { name: existingUser.username },
                { role: existingUser.role }
            ]
            const token = jwt.sign({ authClaims }, process.env.JWT_SECRET || "LMS123", {
                expiresIn: "30d",
            })

            return res.status(200).json({
                id: existingUser._id,
                role: existingUser.role,
                message: "Login successful",
                token: token
            })
        }

        return res.status(401).json({
            message: "Invalid credentials"
        })

        
    } catch (error) {
           res.status(500).json({
            message: error.message
        })
        
    }
})

//get user information
router.get("/profile", authenticateToken, async (req, res) => {
    try {
        //get user information
        const { id } = req.headers;
        const data = await user.findById(id)
        return res.status(200).json(data)

        
    } catch (error) {
        res.status(500).json({
            message: "endpoint not found"
        })
        
    }
})


 
// update user level and subject
router.put("/profile", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers
        const { level, subject } = req.body

        if(!level || !subject){
            return res.status(400).json({ message: "level and subject are required" })
        }

        const updated = await user.findByIdAndUpdate(id, { level, subject }, { new: true })
        if(!updated){
            return res.status(404).json({ message: "User not found" })
        }
        return res.status(200).json({ message: "Profile updated", user: updated })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
})

module.exports= router;