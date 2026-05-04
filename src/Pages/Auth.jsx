import axios from 'axios'
import { signInWithPopup } from 'firebase/auth'
import { motion } from 'framer-motion'
import { Book, Sparkles } from 'lucide-react'
import { FcGoogle } from 'react-icons/fc'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setuserData } from '../Store/Slice'
import { auth, provider } from '../Utils/Authentication'



const serverUrl=import.meta.env.VITE_SERVER_URL;


const Auth = () => {
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const MotionDiv = motion.div
  const MotionButton = motion.button

  const containerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  }


  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const response=await axios.post(`${serverUrl}/api/auth/google`, {
        name: result.user.displayName || result.user.email?.split('@')[0] || 'Google User',
        email: result.user.email
      }, {
        withCredentials: true
      });
      dispatch(setuserData(response.data?.user || null));
      navigate('/');





    } catch (error) {
      console.error("Error:", error.response?.data || error.message)
      dispatch(setuserData(null));
    }
  }

  return (
    <MotionDiv
      variants={containerVariants}
      initial='hidden'
      animate='visible'
      className='w-full min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20'
    >

      <MotionDiv
        variants={itemVariants}
        className='w-full max-w-md p-8 rounded-3xl bg-white shadow-2xl border border-gray-200'
      >

        {/* Header */}
        <MotionDiv variants={itemVariants} className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <Book size={22} />
          </div>
          <h2 className='font-bold text-lg'>AI Resume Analyzer</h2>
        </MotionDiv>

        {/* Title */}
        <motion.h1 variants={itemVariants} className='text-2xl md:text-3xl font-semibold text-center mb-6'>
          Continue With
          <span className='ml-2 bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex  items-center gap-2'>
            <Sparkles size={16} />
            Smart Resume AI
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p variants={itemVariants} className='text-gray-500 text-center text-sm mb-8'>
          Sign in to analyze your resume, get AI-powered suggestions, and improve your job chances.
        </motion.p>

        {/* Button */}
        <MotionButton
          onClick={handleGoogleAuth}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='w-full flex items-center justify-center gap-3 bg-black rounded-full text-white py-3 font-medium text-lg shadow-md cursor-pointer transition-transform duration-200'
        >
          <FcGoogle size={28} />
          Sign in with Google
        </MotionButton>

      </MotionDiv>

    </MotionDiv>
  )
}

export default Auth
