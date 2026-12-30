import { useAuth } from "../../hooks/useAuth";


export default function Filter({handleFilter}){
    const {filteredStatus} = useAuth();
    return (
        <div className="z-10 mt-1 rounded-lg border border-gray-300 bg-white p-1.5 shadow-sm mb-4 mx-10 flex items-center px-3 py-1.5 w-fit">
            <label htmlFor="status-filter" className="text-sm font-medium text-gray-700">Filter By Status: </label>
            <select
                className="cursor-pointer rounded-md border-none bg-transparent py-0.5 pl-1 pr-6 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                name="filter"
                onChange={handleFilter}
                defaultValue={filteredStatus ?? ""}
            >
                <option name="ALL" value="">ALL</option>
                <option name="OPEN" value="OPEN">OPEN</option>
                <option name="IN_PROGRESS" value="IN_PROGRESS">IN_PROGRESS</option>
                <option name="CLOSED" value="CLOSED">CLOSED</option>
            </select>
        </div>
    )
}
