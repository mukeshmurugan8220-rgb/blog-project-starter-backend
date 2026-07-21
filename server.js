const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");


const app = express();   // 👈 first create app


app.use(cors());

app.use(express.json());


// Routes 👇

app.use("/api/auth", authRoutes);

app.use("/api/blogs", blogRoutes);



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");
})
.catch((error)=>{
    console.log(error);
});



app.get("/",(req,res)=>{

    res.send("Blog Backend Running");

});



app.listen(process.env.PORT,()=>{

    console.log(`Server running on ${process.env.PORT}`);

});