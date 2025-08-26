import React, { useEffect } from 'react'
import { useState } from 'react'
import io from 'socket.io-client'

const App = () => {

  const [socket, setSocket] = useState(null)
  const [socketId, setSocketId] = useState("");
  const [message, setMessage] = useState('');
  const [receiverId, setReceiverId] = useState("");
  const [receivedMessage, setReceivedMessage] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [userName, setUserName] = useState("");
  const [user, setUser] = useState({});



  useEffect(()=>{

    const skt = io('http://localhost:3000');
    setSocket(skt);

    skt.on('connect', ()=>{
      setSocketId(skt.id);
      console.log(`connected to server, ${skt.id}`)
    })

    skt.on('disconnect', ()=>{
      setSocketId("");
    })

    skt.on('Welcome', (data)=>{
      console.log(data);
    })

    skt.on('receive-message', (payload)=>{
        // payload may be a string or an object like { message, receiverId }
        const text = payload?.message;
        console.log("message-received", text)
        setReceivedMessage((prevMessages)=>{
          return [
            ...prevMessages,
            { message: text, outgoing: false }
          ]
        })
    })

    skt.on('online-users', (users)=>{
        setOnlineUsers(users);
    })

    return () => {
      skt.removeAllListeners();
      skt.disconnect();
    };
    
  },[])


  const handleSendMessage = ()=>{
      if(!socket) return;
      if(!message.trim() || !receiverId.trim()) return;
      socket.emit('send-message', {message, receiverId});
      console.log("Message Sent from Client", socket.id);
      // Optimistically add to chat as outgoing
      setReceivedMessage((prev)=>[
        ...prev,
        { message, outgoing: true }
      ]);
      setMessage("");
      setReceiverId("");
  }

  const registerHandler = ()=>{
    if(!socket) return;
    socket.emit('register-user', {userName})
    setUser({userName, socketId});
    setUserName("");
  }

// task create a chat-box (done )
// when click on online Users chat directly with them


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Chat App</h1>
          <span className="text-sm px-2 py-1 rounded bg-green-100 text-green-700">{user.userName ||socketId || 'connecting...'}</span>
        </div>

        {/* Online Users */}
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-gray-700">Online Users</h2>
          <div className="flex flex-wrap gap-2">
            {
              onlineUsers.map((u,i)=>{
                return socketId !== u.socketId && (
                  <div key={i} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs hover:cursor-pointer"
                  onClick={() => setReceiverId(u.socketId)}>
                    { u.userName ? u.userName :  u.socketId }
                  </div>
                )
              })
            }
          </div>
        </div>

        {/* Message composer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="message"
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
            className="col-span-1 md:col-span-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="roomId/receiverId"
            value={receiverId}
            onChange={(e)=> setReceiverId(e.target.value)}
            className="col-span-1 md:col-span-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="col-span-1 inline-flex items-center justify-center rounded bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50"
            disabled={!message.trim() || !receiverId.trim()}
          >
            Send
          </button>
        </div>

        {/* Register username */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="username"
            value={userName}
            onChange={(e)=> setUserName(e.target.value)}
            className="w-full sm:flex-1 rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={registerHandler}
            className="inline-flex items-center justify-center rounded bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-50"
            disabled={!userName.trim()}
          >
            Add Username
          </button>
        </div>

        {/* chat-box */}
        <div className="h-80 overflow-y-auto bg-white rounded border border-gray-200 p-4 space-y-2">
          {
            receivedMessage.map((m, i)=>{
              const isOutgoing = !!m?.outgoing;
              const text = m?.message ?? m;
              return (
                <div key={i} className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-lg px-3 py-2 ${isOutgoing ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                    {text}
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default App