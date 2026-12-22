// Ticket endpoint functions (getTickets, createTicket, updateStatus)

import httpClient from "./httpClient";

export const authAPI = {
    register: (credentials) => httpClient.post('auth/register', credentials, {skipAuth: true}),
    
    login: (credentials) => httpClient.post('auth/login', credentials, {skipAuth: true}),
}