import {useEffect, useState } from "react";
import axios from 'axios'
import { toast } from "react-hot-toast";
import {io} from 'socket.io-client'
import { AuthContext } from "./ContextProvider";

const backendUrl = import.meta.env.VITE_BACKEND_URL
axios.defaults.baseURL = backendUrl



export const AuthProvider = ({children})=>{
    
    const [token,setToken] = useState(localStorage.getItem('token'))
    const [user,setUser] = useState(null)
    const [onlineUsers,setOnlineUsers] = useState([])
    const [socket,setSocket] = useState(null)
    
    const checkAuth = async()=>{
        try {
            const {data} = await axios.get('/api/auth/check')
            if(data.success)
            {
                setUser(data.user)
                connectSocket(data.user)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

// fonction de gestion des connection au socket et des mises a jour des utilisateurs 

    const connectSocket = (userData)=>{
        
        if(!userData || socket?.connected) return;
        const newSocket = io(backendUrl,{
            query:{
                userId:userData._id
            }
        })
        newSocket.connect()
        setSocket(newSocket)

        newSocket.on("getOnlineUsers",(userIds)=>{
            setOnlineUsers(userIds)
        })
    }

// fonction charge de gerer l'authentification des utilisateurs ainsi que la connexion au socket

const login = async(state,credentials)=>{

    try {
        const {data} = await axios.post(`/api/auth/${state}`,credentials)
         if(data.success)
         {
             setUser(data.userData)
             connectSocket(data.userData)
             axios.defaults.headers.common["token"] = data.token
             setToken(data.token)
             localStorage.setItem("token",data.token)
             toast.success(data.message)
         }
         else
         {
            toast.error(data.message)
         }
        
    } catch (error) {
        toast.error(error.message)
    }
}

//fonction de gestion de la deconnexion des  utilisateurs et des sockets 

const logout = async ()=>{
    
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    setOnlineUsers([])
    axios.defaults.headers.common["token"] = null
    toast.success('logged out successfully !')
    socket.disconnect()
}

//fonction de mise a jour e profils utilisateurs 

const updateUserProfile = async (body)=>{

    try {
        const {data} = await axios.put('/api/auth/update-profile',body)
        if(data.success)
        {
            setUser(data.user)
            toast.success('profile updated succcesfully !')

        }
    } catch (error) {
        toast.error(error.message)
    }
}

    useEffect(()=>{
        if(token)
        {
            axios.defaults.headers.common['token'] = token
            checkAuth()
        }
    })

    const value = {
        axios,
        user,
        onlineUsers,
        socket,
        login,
        logout,
        updateUserProfile
    }

    return (
        <AuthContext.Provider value={value}>
           {children}
        </AuthContext.Provider>
    )
}