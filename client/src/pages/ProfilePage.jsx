import React ,{useContext, useState}from 'react'
import {useNavigate} from 'react-router-dom'
import assets from '../assets/assets'
import { AuthContext } from '../../context/ContextProvider'

function ProfilePage() {
  
  const {user,updateUserProfile} = useContext(AuthContext)

  const [selectedImg,setSelectedImg] = useState("null")
  const [name, setName] = useState(user.fullName)
  const [bio,setBio] = useState(user.bio)
  const navigate = useNavigate()
  
  const handleSubmit = async(e)=>{
     e.preventDefault()
     if(!selectedImg)
     {
        updateUserProfile({fullName:name,bio})
        navigate('/')
        return ;
     }
     const reader = new FileReader()
     reader.readAsDataURL(selectedImg)
     reader.onload= async ()=>{

        const base64Image = reader.result;
        await updateUserProfile({profilePic:base64Image,fullName:name,bio})

     }
  }
  return (
    <div className='min-h-screen bg-cover bg-no-repeat flex justify-center items-center'>
        <div className='w-5/6 max max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between
        max-sm:flex-col-reverse rounded-lg'>
            <form className='flex-1 flex flex-col gap-5 p-10 ' onSubmit={handleSubmit}>
                <h3>Profile Details</h3>
            
            <label htmlFor='avatar' className='flex item-center gap-3 cursor-pointer '>
              <input type='file' id='avatar' accept='.png, .jpg, .jpeg'
              onChange={(e)=>{setSelectedImg(e.target.files[0])}} hidden/>
              <img src={selectedImg && selectedImg instanceof File ? URL.createObjectURL(selectedImg) : assets.avatar_icon} alt="" 
              className={`w-12 h-12 ${selectedImg && 'rounded-full'}`}/>
              upload profile image
            </label>
            <input type="text" className="p-2 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" 
            onChange={(e)=>{setName(e.target.value)}} value={name}
            required
            placeholder='your name'/>
            <textarea 
             placeholer="your bio"
             row={4}
             className="p-2 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
             onChange={(e)=>{setBio(e.target.value)}}
             value={bio}
             ></textarea>

             <button
             type='submit'
             className="p-2 rounded-full text-lg cursor-pointer bg-linear-to-r from-purple-400 to-violet-600 text-white ">
              Save
             </button>
            </form>
            <img src={user?.profilePic || assets.logo_icon}
            className={`max-w-44 aspect-square rounded-full mx-10 max-sm:mt-1 ${selectedImg && 'rounded-full'}`}/>
        </div>
    </div>
  )
}

export default ProfilePage