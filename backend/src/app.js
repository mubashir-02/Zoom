import express from "express";
import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({limit:"40kb"}));

app.get("/home",(req,res)=>{
    res.send("Hello World");
})
server.listen(app.get("port"), async() => {
  const connectionDb = await mongoose.connect("mongodb+srv://mubashirnaseem18_db_user:ikRIvvsplJNEXLqR@cluster0.uxavd4u.mongodb.net/");
  console.log("Database connected successfully");
  console.log("Server is running on port 8000");
});