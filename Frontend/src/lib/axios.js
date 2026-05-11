import axaios from "axios";

export const axiousInstance = axaios.create({
    baseURL:"http://localhost:5000/api",
    withCredentials:true
});