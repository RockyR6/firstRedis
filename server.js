import http from "node:http";
import fs from "node:fs/promises"
import path from "path"
import { WebSocketServer } from "ws";

const PORT = process.env.PORT ?? 3000;

const httpServer = http.createServer(async function(req, res){
    // Serve the index.html file for any incoming HTTP request
    const indexFile = await fs.readFile(path.resolve("./index.html"), "utf-8")
    // Set the Content-Type header to text/html
    res.setHeader("Content-Type", "text/html")
    // Send the contents of index.html as the response
    return res.end(indexFile)
})

// Create a WebSocket server and attach it to the HTTP server
const wsServer = new WebSocketServer({ server: httpServer });

// Handle WebSocket connections 
wsServer.on("connection", (socket) => {
    console.log("New WebSocket connection established.")
    // Handle incoming messages from the client
    socket.on("message", (data) => {
        console.log(`webSocket Received message`, data.toString())
        // // Send a response back to the client
        // socket.send("Hi from server")

        // Broadcast the received message to all connected clients
        wsServer.clients.forEach((client) => {
            client.send(data.toString())
        })
    })
})

httpServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

//