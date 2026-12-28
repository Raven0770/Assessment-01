import { useEffect } from "react";

export default function Search({ handleSearch, search }) {
    return (
        <div className="z-10 mt-1 rounded-lg border border-gray-300 bg-white p-1.5 shadow-lg mb-4 ml-10 m-10">
            <label>Search For Ticket: </label>
            <input
                type="text"
                value={search}
                placeholder="Type your Ticket name, Code, ..."
                className="w-96 max-w-full border border-gray-300 rounded-md px-3 py-2"
                onChange={(event)=> handleSearch(event.target.value)}
            />
        </div>
    )
}