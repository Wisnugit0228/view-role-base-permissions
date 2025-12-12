import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true
});

// SET authorization default saat axios dibuat
const token = localStorage.getItem("accessToken");
if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

//jika expires refresh token
api.interceptors.response.use(
    res => res,
    async err => {
        const originalReq = err.config;

        if (err.response?.status === 401 && !originalReq._retry) {
            originalReq._retry = true;

            try {
                const refresh = await api.get('/refresh-token');
                const newAccess = refresh.data.accessToken;

                localStorage.setItem('accessToken', newAccess);
                api.defaults.headers.common["Authorization"] = `Bearer ${newAccess}`;
                originalReq.headers["Authorization"] = `Bearer ${newAccess}`; // ← FIX TYPO

                return api(originalReq);
            } catch (error) {
                localStorage.removeItem('accessToken');
                window.location.href = '/login';
            }
        }

        return Promise.reject(err);
    }
);

export default api;
