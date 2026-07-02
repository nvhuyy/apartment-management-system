// Viết logic xử lý chung khi UI component lấy context
import { useContext } from "react";
import { FloorNumbersContext } from "../context/FloorNumbersContext";

export const useFloorNumbers = () => {
    const context = useContext(FloorNumbersContext);
    
    // Xử lý lỗi tập trung
    if (!context) {
        throw new Error("useFloors must be used within FloorsProvider");
    }

    return context;
};
