// Khởi tạo global state thực sự kèm logic cập nhật state và export provider
import { useState } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { ContextUser } from "@/types/context";

type Props = {
    children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {

    const [currentUser, setCurrentUser] = useState<ContextUser | null>(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    // const [accessToken, setAccessToken] = useState<string | null>(null);  // TODO: nên dùg zustand

    // Các hàm cập nhật cụ thể để tối thiểu hóa quyền
    const contextLogin = (user: ContextUser, token: string) => {
        setCurrentUser(user);
        // setAccessToken(token);
        console.log(token)
        localStorage.setItem("user", JSON.stringify(user)); // lưu lâu dài để dùng lại khi refresh
    };
    const contextLogout = () => {
        setCurrentUser(null);
        // setAccessToken(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ currentUser, contextLogin, contextLogout }}>
            {children}
        </AuthContext.Provider>
    );
};
