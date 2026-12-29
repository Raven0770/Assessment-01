// * Auth endpoint functions (login)

import httpClient from "./httpClient";

export const listTickets = async (status, search) => {
    try {
        const response = await httpClient.get(
            'tickets',
            {
                params: {
                    status: status || undefined,
                    search: search || undefined
                }
            }
        )
        return response.data;
    } catch (error) {
        console.error("Failed to load notes. Details: ", error.response?.data?.detail);
        window.alert(error?.response?.data?.detail)
        return error
    }
}


export const createTic = async ({title, description, priority}) => {
    // console.log({title, description, priority})
    try {
        const response = await httpClient.post(
            'tickets',
            {title, description, priority}
        );
        return response.data;
    } catch (err) {
        console.error("Failed to create Ticket:", err.response?.data?.detail);
        window.alert(err.response?.data?.detail)
        return err
    }
}


export const updateStatusPatch = async (ticket_id, status) => {
    try{
        const response = await httpClient.patch(
            `tickets/${ticket_id}/status`,
            {status}
        );
        return response.data;
    } catch(error){
        console.error("Failed to update Status: ", error.response?.data?.detail);
        window.alert(error.response?.data?.detail)
        return error
    }
}





const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
});

export function formatDateTime(isoString) {
    if (!isoString) return "";
    return dateTimeFormatter.format(new Date(isoString));
}

