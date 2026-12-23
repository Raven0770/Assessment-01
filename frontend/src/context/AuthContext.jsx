import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, fetchUserProfile, registerUser } from "../network/authApi";
const AuthContext = createContext({});

function AuthProvider({children}){
    const [token, setToken] = useState(()=> localStorage.getItem("access_token"));
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        if (token){
            const getUser = async () =>{
                const user = await fetchUserProfile({});
                setUser(user);
            }
            getUser();
        }
        else{
            navigate('/login')
        }
    }, [token]);

    const login = async (email, password) => {
        const response = await loginUser({ email, password });
        if (response?.access_token){
            setToken(response.access_token);
            localStorage.setItem("access_token",response.access_token);
            const userProfile = await fetchUserProfile(response.access_token);
            setUser(userProfile);
            navigate('/dashboard')
        };
    };
    
    const register = async (full_name, email, password) => {
        await registerUser({full_name, email, password});
        navigate('/login');
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("access_token");
        setToken(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{token, user, login, register, logout, navigate}}>
            {children}
        </AuthContext.Provider>
    );
};



export {AuthContext, AuthProvider};