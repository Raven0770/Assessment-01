import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { listTickets } from "../network/ticketApi";
import LoadingSpinner from "../components/common/LoadingSpinner";
import EmptyState from "../components/common/EmptyState";
import TicketCard from "../components/tickets/TicketCard"
import { TicketModal } from "../components/tickets/TicketModal";
import Filter from "../components/common/Filter";
import Search from "../components/common/Search";




export default function Dashboard() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const [tickets, setTickets] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [totalTicket, setTotalTicket] = useState(0)
    const [selectedGroup, setSelectedGroup] = useState("ALL");
    const [search, setSearch] = useState("");
    const [queryParameter, setQueryParameter] = useState({
        filter: undefined,
        search: undefined
    })



    useEffect(() => {
        if (!user) return;

        let isMounted = true;

        async function loadTickets() {
            setIsLoading(true);
            setError("");
            try {
                const data = await listTickets();
                if (isMounted) {
                    setTickets(data["items"]);
                    setTotalTicket(data["total"]);
                }
            } catch (err) {
                if (!isMounted) {
                    return;
                }
                if (err.status === 401 || err.response?.status === 401) {
                    logout();
                    navigate("/login", { replace: true });
                    return
                }
                setError(err.message || "Failed to load Tickets")
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadTickets();
        return () => {
            isMounted = false
        };
    }, [user])

    if (!user) {
        return <Navigate to="/login" replace={true} />;
    }

    
    function handlefinalSubmit(){
        console.log(selectedGroup)
        if(selectedGroup !== "ALL"){
            setQueryParameter(preObj=>({
                ...preObj,
                filter: selectedGroup,
                search: search
            }))
        }
        else{
            setQueryParameter(preObj=>({
                ...preObj,
                filter: undefined,
                search: search
            }))
        }
    }

    function handleFilter(event) {
        setSelectedGroup(event.target.value)    
    }

    function handleSearch(newSearch) {
        setSearch(newSearch)
    }


    // useEffect(()=>{}, [queryParameter])




    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 ml-10">
                    Tickets ({totalTicket})
                </h1>
                {/* <Link
                    to="/ticket/new"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    New Ticket
                </Link> */}
                <div className="mr-10 flex items-center gap-3">
                    <TicketModal className="!border-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" />

                    <button className="!border-0 mr-10 border-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" onClick={logout}>
                        Logout
                    </button>
                </div>

            </div>

            <Filter handleFilter={handleFilter} />
            <Search handleSearch={handleSearch} search={search} />
            <button 
                type="button"
                onClick={handlefinalSubmit}
                className="!border-0 mr-10 border-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ml-10"
            >
                Filter and Search
            </button>
            

            {error && (
                <p className="alert alert-error" role="alert">
                    {error}
                </p>
            )}

            {isLoading ? (
                <LoadingSpinner />
            ) : totalTicket === 0 || error ? (
                <EmptyState />
            ) : (
                <div>

                    {
                        tickets.map((ticket) => (
                            <TicketCard key={ticket.id} ticket={ticket} />
                        ))
                    }
                </div>
            )}
        </>
    )
}