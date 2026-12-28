export default function Filter({handleFilter}){
    return (
        <div className="z-10 mt-1  rounded-lg border border-gray-300 bg-white p-1.5 shadow-lg mb-4 ml-10 mr-10 h-10">
            <label className="">Filter By Status: </label>
            <select name="filter" onChange={handleFilter}>
                <option value="ALL">ALL</option>
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="CLOSED">CLOSED</option>
            </select>
        </div>
    )
}