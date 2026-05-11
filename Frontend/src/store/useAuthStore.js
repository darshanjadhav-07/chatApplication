import { create } from "zustand";
import {axiousInstance} from "../lib/axios.js";
import toast from "react-hot-toast";

export const useAuthStore = create((set)=>({
    authUser:null,
    isSigningUp:false,
    isLoggingIn:false,
    isUpdatingProfile:false,
    isCheckingAuth:true,
    onlineUsers: [],

    checkAuth:async()=>{
        try{
            const responce = await axiousInstance.get("/auth/check");
            set({authUser:responce.data});
        }
        catch(error){
            set({authUSer:null});
            console.log("error in Authentication");
        }
        finally{
            set({isCheckingAuth:false});    
        }
    },
    signup:async(data)=>{
        console.log(data)
        set({isSigningUp:true});
        try{
            const res = await axiousInstance.post("/auth/signup",data);
            console.log("Yooo man");
            console.log(res.data.user);
            set({authUser:res.data.user});
            toast.success('Successfully siged up');
        }catch(error){
            // console.log(error.message);
            toast.error("Some error occured");
            toast.error(error.responce.data);
            set({authUser:null});
        }
        finally{
            set({isSigningUp:false});
        }
    },
    logout:async()=>{
        try{
            await axiousInstance.get("/auth/logout");
            set({authUser:null});
            toast.success("Successfully logged out");
        }catch(error){
            toast.error(error);
        }
    },
    login:async(data)=>{
        set({isLoggingIn:true});
        console.log(data.email);
        try{
            let res =  await axiousInstance.post("/auth/login",data);
            console.log(res.data);
            console.log(res.data);
            set({authUser:res.data});
            toast.success("Successfully logged in");    
        }catch(error){
            // toast.error("Some error occured");
            set({authUser:null});
        }
        finally{
            set({isLoggingIn:false});
        }
    },
    updateProfile:async(data)=>{
        set({isUpdatingProfile:true});
        try{
            const res = await axiousInstance.put("/auth/update",data);
            set({authUser:res.data});
            toast.success("Profile updated successfully");
        }catch(error){
            toast.error("Some error occured");
        }
        finally{
            set({isUpdatingProfile:false});
        }
    }
}));