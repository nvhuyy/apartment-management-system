import { apartmentService, type GroupByFloor } from "@/services/apartmentService";
import { useEffect, useState } from "react";
import {
    Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

export const Charts = () => {
    const [aptGroups, setAptGroups] = useState<GroupByFloor[]>([])
    
    useEffect(() => {
        (async () => {
            const data = await apartmentService.getGroupsByFloor();
            // console.log("Ds apt groups", data)
            setAptGroups(data)
        })()
    }, [])


    // ===== BAR DATA (số dân mỗi tầng) =====
    const barData = aptGroups.map(group => ({
        floor: `Tầng ${group.floor}`,
        residents: group.apartments.reduce(
            (sum, apt) => sum + apt.residentCount,
            0
        )
    }));
    // console.log(barData)

    return (
        <div className="px-2">

            {/* BAR CHART */}
            <div>
                <h3 className="font-semibold mb-2">Số dân theo tầng</h3>
                <BarChart width={240} height={220} data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />  {/* hiện lưới với nét đứt 3-3 */}
                    <XAxis dataKey="floor" interval={0} tick={{ fontSize: 11 }}/>    {/* nếu width nhỏ quá sẽ ẩn bớt tick ít gtri nên cần chủ động đặt interval */}
                    <YAxis allowDecimals={false}/>
                    <Tooltip />
                    <Bar dataKey="residents" name="Số dân" />
                </BarChart> 
            </div>

        </div>
    );
};
