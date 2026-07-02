import { maintenanceService, type RepairTypePieChartDto } from "@/services/maintenanceService";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, } from "recharts";
import { toast } from "sonner";

const COLORS: Record<string, string> = {
    ELECTRICAL: "#ffe629",
    WATER: "#7eb8ff",
    ELEVATOR: "#ffa0a0",
    INTERNET: "#76ffcd",
    OTHER: "#b8bcc1"
};

export const Charts = () => {

    const [pieData, setPieData] = useState<RepairTypePieChartDto[]>([])

    useEffect(() => {
        const getRequestCountGroupByType = async () => {
            const promise = maintenanceService.getRequestCountGroupByType()
            toast.promise(promise, {
                error: (err) => err?.message ?? "Lỗi khi lấy số liệu thống kê"
            })
            setPieData(await promise)
        }
        getRequestCountGroupByType()
    }, [])

    return (
        <div className="px-2 grid grid-cols-2 gap-4">

            {/* PIE CHART */}
            <div>
                <h3 className="font-semibold mb-2">Tỉ lệ số yêu cầu giữa các loại sửa chữa</h3>
                <PieChart width={250} height={215}>
                    <Pie
                        data={pieData}      // mảng các obj ứng với các lát
                        dataKey="value"     // tên prop lưu kthc của mỗi lát
                        nameKey="name"      // tên prop lưu nhãn hiển thị của mỗi lát
                        outerRadius={75}
                        label={({ percent }) => percent && `${(percent * 100).toFixed(0)}%`}
                    >
                        {pieData.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[entry.name]}
                            />  // tô màu cho mỗi lát
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </div>
        </div>
    );
};
