import axios from 'axios';
import { motion } from 'framer-motion';
import { Coins, File, LogOut, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setuserData } from '../Store/Slice';

const Navbar = () => {
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const MotionDiv=motion.div;


  const handleLogout=async()=>{
    try {
      const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/auth/logout`, {
        withCredentials: true,
      });
      if(response.data.success){
        setShowUserPopup(false);
        navigate('/auth');
      }
      dispatch(setuserData(null));

    } catch (error) {
    console.log("Logout Error",error.message);
      dispatch(setuserData(null));

    }
  }

  const userData = useSelector((state) => state.user?.userdata);



  const [showUserPopup, setShowUserPopup] = useState(false);
  const [showCreditPopUp, setshowCreditPopUp] = useState(false);
  const popupContainerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (popupContainerRef.current && !popupContainerRef.current.contains(event.target)) {
        setShowUserPopup(false);
        setshowCreditPopUp(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowUserPopup(false);
        setshowCreditPopUp(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <MotionDiv
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className='bg-white flex items-center max-w-4xl shadow-md rounded-full px-6 py-4 mx-auto mt-6 justify-between'
    >
     <div>
       <h1 className='flex items-center'>
        <File className='mr-2' size={18}
        />
        <span className='font-bold text-lg text-gray-800'>
    Ai ResumeAnalyzer
        </span>

      </h1>
     </div>

    <div className='flex items-center gap-4 relative' ref={popupContainerRef}>
      <button onClick={()=>{setshowCreditPopUp(!showCreditPopUp);setShowUserPopup(false)}} className='inline-flex items-center justify-center h-10 min-w-16 px-3 bg-gray-900 text-white rounded-full text-sm font-semibold shadow-sm hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 transition-all duration-200 gap-2 relative'>
        <Coins className='w-4 h-4'/>
        <span className='leading-none'>{userData?.credits||0}</span>

      </button>

      {showCreditPopUp&&(
        <div className='absolute right-0 top-full mt-3 w-64 bg-white rounded-md shadow-sm text-sm p-5 z-20'>
          <p className='text-gray-500 text-left text-sm '>
            You have <span className='font-bold'>{userData?.credits||0}</span> credits remaining.
          </p>

          <button className='w-full py-3 bg-black rounded-lg text-white cursor-pointer mt-5' onClick={() => navigate('/pricing')}>
            Need More Credits
          </button>


        </div>
      )}
      <button onClick={()=>{setShowUserPopup(!showUserPopup); setshowCreditPopUp(false)}} className='inline-flex items-center justify-center w-10 h-10 bg-gray-900 text-white rounded-full shadow-sm hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 transition-all duration-200 relative'>
        {userData?.name?.slice(0,1).toUpperCase()||<User className='w-5 h-5'/>}


      </button>
      {showUserPopup&&(
        <div className='absolute right-0 top-full mt-3 z-20 w-64 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl'>

          <div className='text-left'>
            <p className='text-xs font-semibold uppercase tracking-wide text-gray-500'>Account</p>
            <p className='mt-1 text-sm font-semibold text-gray-900'>{userData?.name || 'UserName'}</p>

            <div className='my-3 h-px bg-gray-100'></div>

            <button className='w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-100' onClick={() => navigate('/history')}>
              Interview History
            </button>
            <button className='mt-1 inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50' onClick={handleLogout}>
              <LogOut size={16}/>
              Logout
            </button>
          </div>


        </div>
      )}

     </div>


    </MotionDiv>
  )
}

export default Navbar

