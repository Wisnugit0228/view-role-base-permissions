import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true, // penting kalau refresh-token pakai cookie
});

/**
 * REQUEST INTERCEPTOR
 * Selalu ambil token TERBARU dari localStorage
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * RESPONSE INTERCEPTOR
 * Auto refresh token kalau 401
 */
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // jika token expired & belum retry
        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                // hit refresh token
                const refresh = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/refresh-token`,
                    { withCredentials: true }
                );

                const newAccessToken = refresh.data.data;

                // simpan token baru
                localStorage.setItem("accessToken", newAccessToken.accessToken);

                // set ulang header
                api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                // retry request lama
                return api(originalRequest);
            } catch (refreshError) {
                console.error("REFRESH TOKEN FAILED");

                localStorage.removeItem("accessToken");
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    }
);

export default api;
