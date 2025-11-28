import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:4000/api/v1",
    withCredentials: true // important si cookies refresh token plus tard
});