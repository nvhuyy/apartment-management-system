import axios from "axios";
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from "axios";

type ErrorResponseData = {
    message: string;
};  // interface?

const apiClient: AxiosInstance = axios.create({
    baseURL: "/api",
    // headers: { "Content-Type": "application/json" }, // còn TH "multipart/form-data", tốt nhất để axios tự chọn
});

apiClient.interceptors.request.use( // cần 2 nhánh (onFulfilled, onRejected) tức khi status 2xx và !=2xx
    (config: InternalAxiosRequestConfig) => {
        // const token = localStorage.getItem("token");
        // if (token && config.headers) {
        //     config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        return response.data;   // tách lấy body + parse từ json thành obj
    },
    (error: AxiosError<ErrorResponseData>) => {
        if (error.response) {   // đã gửi tới proxy/app server và server phản hồi 4xx, 5xx (vì ko kết nối đc app server hoặc kết nối đc app server nhưg vẫn response 4xx, 5xx)
            const message = error.response.data?.message;
            return Promise.reject(new Error(message));
        }
        if (error.request) {    // đã gửi req nhưg ko nhận đc phản hồi nào (do proxy server tắt, mất mạng)
            return Promise.reject(new Error("Không kết nối được proxy server"));
        }
        return Promise.reject(new Error("Lỗi không xác định")); // lỗi config phía client
    }
);

export default apiClient;
