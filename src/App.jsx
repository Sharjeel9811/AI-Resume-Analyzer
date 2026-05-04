import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Route, Routes } from 'react-router-dom'
import Auth from './Pages/Auth'
import History from './Pages/History'
import Home from './Pages/Home'
import Pricing from './Pages/Pricing'
import UploadResume from './Pages/UploadResume'
import { setuserData } from './Store/Slice'



const App = () => {
  const dispatch=useDispatch();

  useEffect(()=>{
const getUser=async()=>{
  try {
      const res=await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/user/getCurrentUser`,{},{withCredentials:true});
  dispatch(setuserData(res.data?.user || null));




  } catch (error) {
    console.log("Error is",error.message);
    dispatch(setuserData(null));


  }
}
getUser();
    },[dispatch])
  return (

    <>
    <Routes>

      <Route path="/" element={<Home/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/history' element={<History/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
      <Route path='/upload' element={<UploadResume/>}/>
    </Routes>
    </>
  )
}

export default App

