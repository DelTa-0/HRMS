import axios from 'axios'
const baseURI=import.meta.env.VITE_API_URI;
const http=axios.create({
    baseURL:baseURI,
    headers:{
        "Content-Type":'application/json',
    },
    httpAgent:false,
    withCredentials:true
})
http.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");
if (accessToken) { 
    // if access token is present, add it to the bearer-token
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },

  (error) => {
    console.error("Request error ::", error);
    return Promise.reject(error);
  }
);
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);


export default http
