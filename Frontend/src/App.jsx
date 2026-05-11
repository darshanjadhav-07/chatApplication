import React, { useEffect } from 'react'
import { Navigate, Route,Routes } from 'react-router-dom';
import Home from './Components/Module_1/Home';
import SignUp from './Components/Module_2/Signup/SignUp';
import LogIn from './Components/Module_2/Login/Login';
import Settings from './Components/Module_3/Settings/Settings';
import Profile from './Components/Module_3/Profile/Profile';
import Navbar from './Components/Module_1/Navbar';
import { useAuthStore } from './store/useAuthStore';
import {Loader} from 'lucide-react'
import tost, { Toaster } from 'react-hot-toast';
import { useTheamStore } from './store/useTheamStore';

const App = () => {
  const {authUser,checkAuth,isCheckingAuth} = useAuthStore();
  const {theme} = useTheamStore();

  useEffect(()=>{
    checkAuth();
  },[checkAuth]);

  
  if(isCheckingAuth && !authUser){
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader size="50" />
      </div>
    )
  }

  return (
    <div data-theme={theme}>
      <Navbar/>
      <Routes>
        <Route path="/" element={authUser?<Home/>:<Navigate to="/login"/>}/>
        <Route path="/signup" element={!authUser?<SignUp/>:<Navigate to="/"/>}/>
        <Route path="/login" element={!authUser?<LogIn/>:<Navigate to="/"/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/profile" element={authUser?<Profile/>:<Navigate to="/login"/>}/>
      </Routes>
      <Toaster/>
    </div>
  )
}

export default App;
