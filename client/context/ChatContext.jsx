import { Children, useContext, useState,useEffect } from "react";
import { ChatContext } from "./ContextProvider";
import { AuthContext } from "./ContextProvider";
import toast from "react-hot-toast";

export const ChatProvider = ({children})=>{

    const [messages,setMessages] = useState([])
    const [users,setUsers] = useState([])
    const [selectedUser,setSelectedUser] = useState(null)
    const [unseenMessages,setUnseenMessages] = useState({})
    
    const {axios,socket} = useContext(AuthContext)
    
    const getUsers = async ()=>{
        try {
            const {data} = await axios.get('/api/messages/users')
            if(data.success)
            {
                setUsers(data.users)
                setUnseenMessages(data.unseenMessage)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const getMessages = async(userId)=>{
       
        try {
            const {data} = await axios.get(`/api/messages/${userId}`)
            if(data.success)
            {
                setMessages(data.messages)
            }
            else
            {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const sendMessage = async (messageData)=>{

        try {
            
            const data = await axios.post(`/api/messages/send/${selectedUser._id}`,messageData)
            if(data.success)
            {
                setMessages((prevMessage)=>[...prevMessage,data.message])
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    // methode permetant de sosucrire a nun nouvea message 

    const subscribeToMessage = ()=>{

        if(!socket) return;

        socket.on('newMessage',(newMessage)=>{
           if(selectedUser && newMessage.senderId===selectedUser._id)
           {
            newMessage.seen=true
            setMessages((prevMessage)=>[...prevMessage,newMessage])
            axios.put(`/api/messages/mark/${newMessage._id}`)
           }
           else
           {
             setUnseenMessages((prevUnseenMessages)=>({...prevUnseenMessages,[newMessage.senderId]:
                prevUnseenMessages[newMessage.senderId] ? prevUnseenMessages[newMessage.senderId]+1:1}))
           }
        })
    }
    
    //methode pour me desabonner des messages

    const unsubscribeFromMessage = ()=>{

        if(socket) socket.off("newMessage")
    }
    
    useEffect(()=>{
        subscribeToMessage()
        return ()=>unsubscribeFromMessage()
    })

     const value = {
         messages,
         users,
         selectedUser,
         getUsers,
         sendMessage,
         setSelectedUser,
         unseenMessages,
         setUnseenMessages,
         getMessages
     }

    return(
    <ChatContext.Provider value={value}>
       {children}
    </ChatContext.Provider>)
}