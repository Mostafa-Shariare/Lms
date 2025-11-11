const express = require("express")
const app = express();
const cors = require("cors")
require("dotenv").config();

require("./conn/conn")

const user = require("./routes/user")
const resource = require("./routes/resource")


app.use(cors())

app.use(express.json())



//routes
app.use("/api/v1", user)
app.use("/api/v1", resource)





app.get("/", (req, res) => {
    res.send("hello from backend side")
})

//creating Port
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`server started at the port ${PORT}`)
})