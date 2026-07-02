// Viết logic xử lý chung khi UI component lấy context
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const useAuth = () => {
    const context = useContext(AuthContext);
    
    // Xử lý lỗi tập trung
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
};
