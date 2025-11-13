import express from "express";
import mongoose from "mongoose";
import cors from "cors";
const app = express();
app.use(cors());  
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/testdb");
const productSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});
const productModel = mongoose.model('users', productSchema)

// data();

app.post("/register", async(req, resp) => {
    let user = new productModel(req.body)
    console.log(user);
    user =await user.save();
    resp.send(user);
});
app.listen(5000, () => {
    console.log("server is running in port no 5000");
});
console.log("amit");
