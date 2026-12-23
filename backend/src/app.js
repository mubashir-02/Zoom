import express from "express";
import {createServer} from "node:http";
import {Server} from "socket.io";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get("/home",(req,res)=>{
    res.send("Hello World");
})
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});