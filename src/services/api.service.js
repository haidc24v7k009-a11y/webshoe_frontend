import axios from "axios";

const commonConfig = {
    headers: {
        // "Content-Type": "application/json",
        Accept: "application/json",
    },
};
export default (baseURL) => {
    const api = axios.create({
        baseURL,
        withCredentials: true,
        ...commonConfig,
    });

    api.interceptors.request.use((config) => {

        const token = localStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    });

    api.interceptors.response.use(
        (response) => response,

        async (error) => {

            if (!error.response) {
                return Promise.reject(error);
            }

            switch (error.response.status) {

                case 401:
                    localStorage.removeItem("accessToken");
                    router.push("/login");
                    break;

                case 403:
                    router.push("/403");
                    break;
            }

            return Promise.reject(error);
        }
    );

    return api;
};