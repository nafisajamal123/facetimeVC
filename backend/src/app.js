import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    try {
      const connectionDb = await mongoose.connect(
        "mongodb+srv://nafisa:123@cluster0.y8nrnef.mongodb.net/zoom?retryWrites=true&w=majority"
      );
  
      console.log(`Mongo Connected: ${connectionDb.connection.host}`);
  
      server.listen(app.get("port"), () => {
        console.log("LISTENING ON PORT 8000");
      });
    } catch (error) {
      console.log(error);
    }
  };



start();