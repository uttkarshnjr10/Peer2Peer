require("dotenv").config(); 
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const path = require("path"); 
const roomHandler = require("./socket/roomHandler");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "*"
}));

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST"],
    },
});

roomHandler(io);

// DEPLOYMENT CONFIGURATION

const PORT = process.env.PORT || 5000;

// Serve Static Files 
if (process.env.NODE_ENV === "production") {

    app.use(express.static(path.join(__dirname, "../client/dist")));

    app.get(/^(.*)$/, (req, res) => {
        res.sendFile(path.join(__dirname, "../client/dist", "index.html"));
    });
}

server.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});