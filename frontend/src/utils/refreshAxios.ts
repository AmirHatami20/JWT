import axios from "axios";

const refreshAxios = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});

export default refreshAxios;
