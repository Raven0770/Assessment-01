import { useEffect, useRef, useState } from "react";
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
    const { logout, user, isLoading, setIsLoading, tickets, setTickets, error, setError, totalTicket, setTotalTicket, isMounted, setIsMounted, loadTickets, filteredStatus, setFilterStatus, searchParameter, setSearchParameter, status, setStatus, updateStatus } = useAuth();
    const navigate = useNavigate();

    async function render() {
        if (isMounted) {
            try {
                const data = await loadTickets(filteredStatus, searchParameter)
                setTickets(data["items"]);
                setTotalTicket(data["total"]);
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
    }


    useEffect(() => {
        if (!user) {
            setIsMounted(false);
        }

        setIsMounted(true);
        setIsLoading(true);
        setError("");
        // async function render() {
        //     if (isMounted) {
        //         try {
        //             const data = await loadTickets()
        //             setTickets(data["items"]);
        //             setTotalTicket(data["total"]);
        //         } catch (err) {
        //             if (!isMounted) {
        //                 return;
        //             }
        //             if (err.status === 401 || err.response?.status === 401) {
        //                 logout();
        //                 navigate("/login", { replace: true });
        //                 return
        //             }
        //             setError(err.message || "Failed to load Tickets")
        //         } finally {
        //             if (isMounted) {
        //                 setIsLoading(false);
        //             }
        //         }
        //     }
        // }

        render()
        return () => {
            setIsMounted(false);
        }
    }, [user]);


    if (!user) {
        return (<Navigate to="/login" replace={true} />);
    }

    // async function loadTickets() {
    //     setIsLoading(true);
    //     setError("");
    //     try {
    //         const data = await listTickets();
    //         if (isMounted) {
    //             setTickets(data["items"]);
    //             setTotalTicket(data["total"]);
    //         }
    //     } catch (err) {
    //         if (!isMounted) {
    //             return;
    //         }
    //         if (err.status === 401 || err.response?.status === 401) {
    //             logout();
    //             navigate("/login", { replace: true });
    //             return
    //         }
    //         setError(err.message || "Failed to load Tickets")
    //     } finally {
    //         if (isMounted) {
    //             setIsLoading(false);
    //         }
    //     }
    // }

    const handleFilter = (e) => {
        const val = e.target.value
        setFilterStatus(val === "" ? undefined : val)
    }

    useEffect(() => {
        if (!user) {
            setIsMounted(false);
        }

        setIsMounted(true);
        setIsLoading(true);
        setError("");
        // async function render() {
        //     if (isMounted) {
        //         try {
        //             const data = await loadTickets(status = filteredStatus)
        //             setTickets(data["items"]);
        //             setTotalTicket(data["total"]);
        //         } catch (err) {
        //             if (!isMounted) {
        //                 return;
        //             }
        //             if (err.status === 401 || err.response?.status === 401) {
        //                 logout();
        //                 navigate("/login", { replace: true });
        //                 return
        //             }
        //             setError(err.message || "Failed to load Tickets")
        //         } finally {
        //             if (isMounted) {
        //                 setIsLoading(false);
        //             }
        //         }
        //     }
        // }

        render()
        return () => {
            setIsMounted(false);
            setFilterStatus(undefined);
        }

    }, [filteredStatus])

    // console.log(tickets)


    let searchTimeout;
    const handleSearch = (e) => {
        clearTimeout(searchTimeout)
        const val = e.target.value.trim();
        searchTimeout = setTimeout(()=>{
            setSearchParameter(val === ""? undefined: val)
        }, 1000)
    } 


    useEffect(() => {
        if (!user) {
            setIsMounted(false);
        }

        setIsMounted(true);
        setIsLoading(true);
        setError("");
        // async function render() {
        //     if (isMounted) {
        //         try {
        //             const data = await loadTickets(search = searchParameter )
        //             setTickets(data["items"]);
        //             setTotalTicket(data["total"]);
        //         } catch (err) {
        //             if (!isMounted) {
        //                 return;
        //             }
        //             if (err.status === 401 || err.response?.status === 401) {
        //                 logout();
        //                 navigate("/login", { replace: true });
        //                 return
        //             }
        //             setError(err.message || "Failed to load Tickets")
        //         } finally {
        //             if (isMounted) {
        //                 setIsLoading(false);
        //             }
        //         }
        //     }
        // }

        render(searchParameter)
        console.log(searchParameter)
        return () => {
            setIsMounted(false);
            // setSearchParameter(undefined)
        }

    }, [searchParameter])


    const handleStatusChange = async (ticket_id, newStatus) =>{
        console.log(ticket_id, newStatus)
        try{
            await updateStatus(ticket_id, newStatus);
            const data = await loadTickets()
            setTickets(data["items"]);
        }catch(error){
            console.log(error)
            return error
        }

    }
    


    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 ml-10">
                    Tickets ({totalTicket})
                </h1>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 ml-10">
                    Vendor Issue and Ticket Portal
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
            <Search handleSearch={handleSearch}/>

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
                            <TicketCard key={ticket.id} ticket={ticket} handleStatusChange={handleStatusChange}/>
                        ))
                    }
                </div>
            )}
        </>
    )
}