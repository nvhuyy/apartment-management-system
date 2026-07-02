// Viết logic xử lý chung khi UI component lấy context
import { useContext } from "react";
import { AptNumbersContext } from "../context/AptNumbersContext";

export const useAptNumbers = () => {
    const context = useContext(AptNumbersContext);
    
    // Xử lý lỗi tập trung
    if (!context) {
        throw new Error("useGlobalState must be used within a provider");
    }

    return context;
};
