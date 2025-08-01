import express from "express";
import dotenv from "dotenv";


dotenv.config()

const app = express()

//Setting up Mongoose Database
import db from './config/mongoose.js'
const PORT = process.env.PORT || 8000

//Setting up Routes
import routes from "./routes/routes.js"
app.use("/",routes)

app.listen(PORT,(err)=>{
    if(err){
        console.log("ERROR OCCURRED",err);
        return 
    }
    console.log(("SERVER STARTED AT PORT ",PORT));
})


