import { create } from "zustand";


export const useTheamStore = create((set)=>({
    theme:localStorage.getItem("theam") || "light",
    setTheme:(theme)=>{
        localStorage.setItem("theam",theme);
        set({theme});
    }
}));