// Khởi tạo global state thực sự kèm logic cập nhật state và export provider
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { apartmentService } from "@/services/apartmentService";
import { AptNumbersContext } from "./AptNumbersContext";

type Props = {
    children: ReactNode;
};

export const AptNumbersProvider = ({ children }: Props) => {

    const [aptNumbers, setAptNumbers] = useState<string[]>([]);

    useEffect(() => {
        const fetchAptNumbers = async () => {
            try {
                const list = await apartmentService.getAllAptNumber()
                setAptNumbers(list)
            } catch (err) {
                if (err instanceof Error)
                    console.log(err.message)
            }
        }
        fetchAptNumbers()
    }, [])

    return (
        <AptNumbersContext.Provider value={aptNumbers}>
            {children}
        </AptNumbersContext.Provider>
    );
};
