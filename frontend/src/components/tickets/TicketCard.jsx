import { Link } from "react-router-dom";
import { formatDateTime } from "../../network/ticketApi";


export default function TicketComponent({ ticket }) {

    return (
        <>
            {/* <!-- Interactive/Card with Actions --> */}
            <div className='text-xl bg-white m-10 p-6 rounded-lg shadow-lg  max-w border-2' >
                <h2 className='text-2xl font-semibold text-black-800 mb-2 text-center'>{ticket.title || "Ticket Title"}</h2>
                <br />
                <div>
                    <div className='m-0 text-xl font-semibold text-grey-800 mb-2 text-right'>{ticket.ticket_code || "Ticket Code"}</div>
                    <div className='m-0 text-xl font-semibold text-red-800 mb-2 text-right'>{"Owner: "} {ticket.creator_name || "John"}</div>
                </div>
                <br />
                <div className='flex justify-between items-center border-t border-gray-200 pt-4'>
                    <div className='grid space-x-2'>
                        <p>
                            <span className='text-red-800 mb-4 font-semibold text-xl'>{"Description: "}</span>
                            <span className='text-xl text-black-600 mb-4 text-justify'>{ticket.description || "Ticket Description"}</span>
                        </p>
                        <br />
                        <p>
                            <span className='text-xl text-red-800 mb-4 font-semibold'>{"Created At: "}</span>
                            <span className='text-xl text-black-600 mb-4'>{formatDateTime(ticket.created_at) || "15/05/2003"}</span>
                        </p>
                        <br />
                        <p>
                            <span className='text-xl text-red-800 mb-4 font-semibold'>{"Updated At: "}</span>
                            <span className='text-xl text-black-600 mb-4'>{formatDateTime(ticket.updated_at) || "15/05/2003"}</span>
                        </p>
                        <br />
                        <span>
                            <span className='text-xl text-red-800 mb-4 font-semibold' >{"Ticket Status: "}</span>
                            <select className='text-xl px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors' >
                                <option value="{ticket.status}">{ticket.status || "OPEN"}</option>
                                <option value="IN_PROGRESS">{"IN_PROGRESS"}</option>
                                <option value="{ticket.status}">{"CLOSED"}</option>
                            </select>
                        </span>
                    </div>

                </div>
            </div>
        </>
    );
}

