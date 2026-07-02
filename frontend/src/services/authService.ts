import apiClient from "@/lib/apiClient";
import type { ResBody } from "@/types/api";
// import type { AxiosResponse } from "axios";

export type Role = "MANAGER" | "TECHNICIAN" | "RESIDENT" | "ACCOUNTANT"

export interface LoginResponse {
    accessToken: string,
    // refreshToken: string,  // js ko đc biết gì về refresh token
    username: string,
    role: Role
}

const API_CONSTANT = "/auth";   // api path constant, tránh harccode

export const authService = {    // service layer đang mỏng quá!
    login: (username: string, password: string): Promise<ResBody<LoginResponse>> =>
        apiClient.post(`${API_CONSTANT}/login`, { username, password }, { withCredentials: true, }),

    logout: (): Promise<void> =>
        apiClient.post(`${API_CONSTANT}/logout`,
            {},
            { withCredentials: true, }  // cho phép browser tự gắn cookie đag có vào req & lấy cookie mới ở res tự lưu vào browser storage
        ),

    refresh: (): Promise<ResBody<{ accessToken: string }>> =>
        apiClient.post(
            `${API_CONSTANT}/refresh`,
            {},
            {
                withCredentials: true,
            }
        ),

    getOtpForgotPassword: (username: string, email: string): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/forgot-password/otp`, { username, email }),

    resetForgotPassword: (username: string, email: string, otp: string, newPassword: string): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/forgot-password/reset`, { username, email, otp, newPassword }),

    changePassword: (username: string, currentPassword: string, newPassword: string): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/change-password`, { username, currentPassword, newPassword }),
};
