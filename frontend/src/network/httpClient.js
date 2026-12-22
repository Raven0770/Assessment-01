//*  Base fetch/Axios instance, base URL, auth & custom headers, 401 handler
import axios from axios;

const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:8000/api/v1"

const httpClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Portal-Source': 'Web-Client',
  },
});


httpClient.interceptors.request.use(
    (payload) => {
        payload.headers['X-Request-Timestamp'] = new Date().toISOString();
        
        if(!payload.skipAuth){
            const token = localStorage.getItem('access_token');
            if(token){
                payload.headers['Authorization'] = `Bearer ${token}`;
            }
        }
        return payload;
    },
    (error) => Promise.reject(error)
)

export default httpClient;