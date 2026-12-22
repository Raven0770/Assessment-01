// * Auth endpoint functions (login)

import httpClient from "./httpClient";

export const ticketAPI = {
    getTickets: (payload) => httpClient.get('/tickets', { payload }),

    createTicket: (payload) => httpClient.post('/tickets', payload),

    updateStatus: (id, payload) => httpClient.post(`/ticket/${id}`, payload)
}