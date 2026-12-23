//*  Base fetch/Axios instance, base URL, auth & custom headers, 401 handler
import axios from "axios";

const BASE_URL = "http://localhost:8000/api/v1"

const httpClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Portal-Source': 'Web-Client',
  },
});


httpClient.interceptors.request.use(
    (config) => {
        config.headers['X-Request-Timestamp'] = new Date().toISOString();
        
        if(!config.skipAuth){
            const token = localStorage.getItem('access_token');
            if(token){
                config.headers['Authorization'] = `Bearer ${token}`;
            }
        }
        delete config.skipAuth
        return config;
    },
    (error) => Promise.reject(error)
)

export default httpClient;