import { api } from "./axios";

export const registerUser = async (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}) => {
    const res = await api.post()
}