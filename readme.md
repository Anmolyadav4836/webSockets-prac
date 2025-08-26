# WebSocket Chat Application - Revising WebSocket Concepts

A real-time chat application built with React, Node.js, and Socket.IO that allows users to communicate in real-time with online users.

## 🚀 Features

- **Real-time messaging** using WebSocket connections
- **Online user tracking** - see who's currently connected
- **Direct messaging** - send messages to specific users by their socket ID
- **Username registration** - set custom usernames for better identification
- **Responsive design** with Tailwind CSS
- **Message history** - view sent and received messages in a chat interface
- **Visual message distinction** - outgoing messages (right) vs incoming messages (left)

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - WebSocket client library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.IO** - WebSocket server library
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
WebSocket/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main chat component
│   │   ├── index.css      # Global styles
│   │   └── main.jsx       # App entry point
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
├── server/                 # Node.js backend
│   ├── index.js           # Socket.IO server
│   └── package.json       # Backend dependencies
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd WebSocket
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm start
   ```
   The server will run on `http://localhost:3000`

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```
   The client will run on `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## 💬 How to Use

### 1. Connect to Chat
- The application automatically connects to the WebSocket server
- Your connection status and socket ID will be displayed at the top

### 2. Set Username
- Enter your desired username in the "username" field
- Click "Add Username" to register

### 3. View Online Users
- See all currently connected users below the header
- Each user shows their username (if set) or socket ID

### 4. Send Messages
- Enter your message in the "message" field
- Enter the receiver's socket ID in the "roomId/receiverId" field
- Click "Send" to transmit the message

### 5. Quick User Selection
- Click on any online user's name/socket ID to automatically set them as the receiver
- This populates the receiver ID field for quick messaging

## 🔧 Configuration

### Server Configuration
The server runs on port 3000 by default. To change this, modify `server/index.js`:

```javascript
server.listen(3000, () => {
    console.log('server is running on port 3000');
})
```

### CORS Settings
CORS is configured to allow connections from `http://localhost:5173`. Update in `server/index.js` if needed:

```javascript
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
});
```

## 📡 WebSocket Events

### Client to Server
- `connect` - Client connects to server
- `register-user` - Register username: `{ userName }`
- `send-message` - Send message: `{ message, receiverId }`
- `disconnect` - Client disconnects

### Server to Client
- `Welcome` - Welcome message with socket ID
- `online-users` - List of all online users
- `receive-message` - Incoming message from another user

## 🎨 UI Components

### Chat Interface
- **Message Input**: Text field for composing messages
- **Receiver Input**: Field for target user's socket ID
- **Send Button**: Transmits messages
- **Chat Box**: Displays message history with visual distinction

### User Management
- **Username Registration**: Set custom display names
- **Online Users List**: Shows all connected users
- **Connection Status**: Displays current socket ID

## 🐛 Troubleshooting

### Common Issues

1. **Connection Failed**
   - Ensure the backend server is running on port 3000
   - Check browser console for CORS errors

2. **Messages Not Sending**
   - Verify the receiver ID is correct
   - Check that both message and receiver fields are filled

3. **Users Not Appearing Online**
   - Refresh the page to reconnect
   - Check server console for connection logs

4. **Tailwind Styles Not Loading**
   - Ensure Tailwind CSS is properly installed
   - Check that `@tailwind` directives are in `index.css`

### Debug Mode
Enable detailed logging by checking the browser console and server terminal for connection events and message flow.

## 🔮 Future Enhancements

- [ ] **Room-based chat** - Create and join chat rooms
- [ ] **File sharing** - Send images and documents
- [ ] **User profiles** - Avatar and status messages
- [ ] **Message encryption** - End-to-end encryption
- [ ] **Push notifications** - Browser notifications for new messages
- [ ] **Message search** - Search through chat history
- [ ] **User blocking** - Block unwanted users

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions, please open an issue on the repository.

---

**Happy Chatting! 🎉**
