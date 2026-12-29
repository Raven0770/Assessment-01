import { createContext, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, fetchUserProfile, registerUser } from "../network/authApi";
import { createTic, listTickets, updateStatusPatch } from "../network/ticketApi"


const AuthContext = createContext({});

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");
  const [totalTicket, setTotalTicket] = useState(0);
  const [isMounted, setIsMounted] = useState(true);
  const [filteredStatus, setFilterStatus] = useState(undefined);
  const [searchParameter, setSearchParameter] = useState(undefined);
  const [status, setStatus] = useState();


  useEffect(() => {
    if (token) {
      const getUser = async () => {
        try {
          const userData = await fetchUserProfile();
          setUser(userData);
        } catch (error) {
          logout();
        }
      };
      getUser();
    }
  }, [token]);

  const login = async (email, password) => {
    const response = await loginUser({ email, password });
    // console.log("1:",response.user)
    if (response?.access_token && response?.user) {
      localStorage.setItem("access_token", response.access_token);
      setToken(response.access_token);
      // const userProfile = await fetchUserProfile(response.access_token);
      // console.log("2:", userProfile)
      setUser(response.user);
      navigate("/");
    }
  };

  // const searchAndFilter = async () => {
  //   const 
  // }

  const register = async (full_name, email, password) => {
    await registerUser({ full_name, email, password });
    navigate("/login");
  };

  const logout = useCallback(() => {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  }, []);


  const createTicket = async ({ title, description, priority }) => {
    await createTic({ title, description, priority })
  }

  const loadTickets = async (status = undefined, search=undefined) => await listTickets(status, search)

  const updateStatus = async (ticket_id, status) => {
    await updateStatusPatch(ticket_id, status)
  }


  return (
    <AuthContext.Provider value={{ token, user, login, register, logout, createTicket, isLoading, setIsLoading, tickets, setTickets, error, setError, totalTicket, setTotalTicket, isMounted, setIsMounted, loadTickets, loadTickets, filteredStatus, setFilterStatus, searchParameter, setSearchParameter, updateStatus, status, setStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };


