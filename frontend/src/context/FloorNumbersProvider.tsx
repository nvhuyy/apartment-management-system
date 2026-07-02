// Khởi tạo global state thực sự kèm logic cập nhật state và export provider
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { FloorNumbersContext } from "./FloorNumbersContext";
import { apartmentService } from "@/services/apartmentService";

type Props = {
    children: ReactNode;
};

export const FloorNumbersProvider = ({ children }: Props) => {

    const [floorNumbers, setFloorNumbers] = useState<number[]>([]);

    useEffect(() => {
        const fetchFloorNumbers = async () => {
            const groups = await apartmentService.getGroupsByFloor();
            setFloorNumbers(groups.map(group => group.floor))
        }
        fetchFloorNumbers()
    }, [])

    return (
        <FloorNumbersContext.Provider value={floorNumbers}>
            {children}
        </FloorNumbersContext.Provider>
    );
};
