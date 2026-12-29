import { useAuth } from "../../hooks/useAuth";

export default function Search({ handleSearch }) {
    const {searchParameter} = useAuth();
    return (
        <div className="z-10 mx-auto ml-10 my-6 flex max-w-2xl flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-md sm:flex-row sm:items-center sm:justify-between">
            <label
                htmlFor="ticket-search"
                className="text-sm font-medium text-gray-700 whitespace-nowrap"
            >
                Search For Ticket: 
            </label>
            <input
                id="ticket-search"
                type="text" 
                defaultValue={searchParameter ?? "" }
                placeholder="Type your Ticket name, Code, ..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:w-80"
                onChange={handleSearch}
            />
        </div>
    )
}