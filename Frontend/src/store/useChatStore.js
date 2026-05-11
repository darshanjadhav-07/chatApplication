import { create } from "zustand";
import { axiousInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useChatStore = create((set,get) => ({
    users: [],
    messages: [],
    selectedUser: null,
    isUsersLoading: false,
    isMessagesLoading: false,

    getUsers:async()=>{
        try{
            set({isUsersLoading:true});
            const res = await axiousInstance.get("/messages/users");
            set({users:res.data});
        }catch(error){
            toast.error("Error fetching users");
        }
        finally{
            set({isUsersLoading:false});
        }
    },
    getMessages:async(user)=>{
        try{
            set({isMessagesLoading:true});
            const res = await axiousInstance.get(`messages/${user}`);
            set({messages:res.data});
        }catch(error){
            toast.error("error while loading messages");
        }
        finally{
            set({isMessagesLoading:false});
        }
    },
    setSelectedUser: (selectedUser) => set({ selectedUser }),
    sendMessage: async (messageData) => {
        const { selectedUser, messages } = get();
        try {
          const res = await axiousInstance.post(`/messages/send/${selectedUser._id}`, messageData);
          set({ messages: [...messages, res.data] });
        } catch (error) {
          toast.error(error.response.data.message);
        }
      }
}))