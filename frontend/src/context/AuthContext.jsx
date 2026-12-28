import { createContext, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, fetchUserProfile, registerUser } from "../network/authApi";
import {createTic} from "../network/ticketApi"

const AuthContext = createContext({});

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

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
    if (response?.access_token) {
      localStorage.setItem("access_token", response.access_token);
      setToken(response.access_token);
      const userProfile = await fetchUserProfile(response.access_token);
      setUser(userProfile);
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


  const createTicket = async ({title, description, priority}) =>{
    await createTic({title, description, priority})
  }


  return (
    <AuthContext.Provider value={{ token, user, login, register, logout, createTicket }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };


