const express = require('express');
const {Server} = require('socket.io');
const {createServer} = require('http');
const cors = require('cors');

const app = express();

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
});

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
}));

app.get('/', (req, res)=>{
    res.send('Hello World');
})


let allOnlineUsers = []; 
/*
   functionality ->  
   1. show all registered/online user on front-end 
   2. when a online user is click on an user then they both can start chat

    schema of users to communicate{
        userName,
        socketID
    }
*/

io.on('connection', (socket)=>{
    console.log('a user connected', socket.id);
    socket.emit('Welcome', `welcome to the server ${socket.id}`);

    // Add user to online list
    allOnlineUsers.push({ socketId: socket.id });
    console.log('User added. Total online:', allOnlineUsers.length);
    // Broadcast to all clients including the new one
    io.emit('online-users', allOnlineUsers);

    socket.on('register-user', ({ userName }) => {
        // Update existing user with username, don't add duplicate
        const existing = allOnlineUsers.find(u => u.socketId === socket.id);
        if (existing) {
            existing.userName = userName;
        }
        // Broadcast updated list to all clients
        io.emit('online-users', allOnlineUsers);
    });

    socket.on('send-message', (data)=>{ //
        /* data = {
            message, receiverId(socketId)
        } */
        console.log("data send -> ", data.message)
        socket.to(data.receiverId).emit('receive-message', data);
    })

    socket.on('disconnect', ()=>{
        console.log(`user disconnected ${socket.id}`)
        allOnlineUsers = allOnlineUsers.filter(u => u.socketId !== socket.id);
        console.log('User removed. Total online:', allOnlineUsers.length);
        io.emit('online-users', allOnlineUsers);
    })

})

server.listen(3000, ()=>{
    console.log('server is running on port 3000');
})
