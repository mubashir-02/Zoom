import 'dotenv/config';
import express from "express";

import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({extended:true, limit:"40kb"}));

app.use("/api/v1/users", userRoutes);

app.get("/home",(req,res)=>{
    res.send("Hello World");
})
server.listen(app.get("port"), async() => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("Database connected successfully");
  console.log("Server is running on port 8000");
});