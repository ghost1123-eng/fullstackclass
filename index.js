const express=require('express');
const path=require('path');
const user = require("./data");
const { default: mongoose } = require('mongoose');
const app=express();

app.use(express.urlencoded({extended:true}));


// mongoose.connect("mongodb://localhost:27017/fullstack")
port=5000;
app.get("/", (req,res)=>{
    res.send("Hello World");
});
app.get("/a", (req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});
app.post("/cd", (req,res)=>{
    console.log(req.body);
    res.send("running ");
});
app.listen(port,()=>{console.log("running on port 5000");
});
app.post("/submit",(req,res)=>{
    console.log(req.body);
    res.send("data");
});
app.post("/asyc",(req,res)=>{
    console.log(req.body);
    res.send("data");
}); 

