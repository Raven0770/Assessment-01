import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider(){
    const [token, setToken] = useState(()=> localStorage.getItem("access_token"));

    const login = (newToken) => {
        localStorage.setItem("access_token", newToken);
        setToken(newToken)
    };

    const logout = () => {
        localStorage.removeItem("access_token");
        setToken(null);
    }

    
}