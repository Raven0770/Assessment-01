// Ticket endpoint functions (getTickets, createTicket, updateStatus)

import httpClient from "./httpClient";

export const loginUser = async ({email, password}) => {
    try {
        const response = await httpClient.post(
            'auth/login',
            {email, password},
            {"skipAuth": true}
        )
        return response.data
    } catch(error){
        console.error("Login Failed, error:", error.response?.data?.detail);
        window.alert(error?.response?.data?.detail)
        return error;
    }
};

export const registerUser = async (credentials = {}) => {
    credentials["skipAuth"] = true;
    try {
        const response = await httpClient.post(
            'auth/register',
            credentials
        )
        return response.data
    } catch (error) {
        console.log("Registration error:", error.response?.data?.detail)
        window.alert(error?.response?.data?.detail)
        return error
    }
};

export const fetchUserProfile = async () => {
    // credentials["skipAuth"] = false;
    try {
        const response = await httpClient.get(
            'auth/me',
        )
        return response.data
    } catch (error) {
        console.error("Fetch user profile error", error.response?.data?.detail);
        return error;
    }
};