import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()

const DB_URL=process.env.DB_URL

mongoose.connect(DB_URL);

const db = mongoose.connection;

db.on('error',console.error.bind(console,'Error connecting to database'));

db.once('open',function(){
    console.log("SUCCESFULY CONNECTED TO THE DATABASE")
});
export default db