import type { GroupByFloor } from "@/services/apartmentService";
import {
    PieChart, Pie, Cell, Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

type Props = {
    aptGroups: GroupByFloor[];
};

const COLORS: Record<string, string> = {
    VACANT: "#b8bcc1",
    RENTED: "#7eb8ff",
    SOLD: "#48efb2",
    MAINTENANCE: "#ffd66d",
};

const VIE_STATUS: Record<string, string> = {
    VACANT: "Trống",
    RENTED: "Đang thuê",
    SOLD: "Đã bán",
    MAINTENANCE: "Bảo trì",
};

export const Charts = ({ aptGroups }: Props) => {

    // ===== PIE DATA (tổng status) =====
    const statusMap: Record<string, number> = {};

    aptGroups.forEach(group => {
        group.apartments.forEach(apt => {
            statusMap[apt.status] = (statusMap[apt.status] || 0) + 1;
        });
    });

    const pieData = Object.entries(statusMap).map(([status, value]) => ({
        name: VIE_STATUS[status] || status,
        value,
        status
    }));


    // ===== BAR DATA (số dân mỗi tầng) =====
    const barData = aptGroups.map(group => ({
        floor: `Tầng ${group.floor}`,
        residents: group.apartments.reduce(
            (sum, apt) => sum + apt.residentCount,
            0
        )
    }));
    console.log(barData)

    return (
        <div className="px-2 grid grid-cols-2 gap-4">

            {/* PIE CHART */}
            <div>
                <h3 className="font-semibold mb-2">Tỉ lệ số căn hộ giữa các trạng thái</h3>
                <PieChart width={220} height={220}>
                    <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={75}
                        label={({ percent }) => percent && `${(percent * 100).toFixed(0)}%`}
                    >
                        {pieData.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[entry.status]}
                            />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </div>

            {/* BAR CHART */}
            <div>
                <h3 className="font-semibold mb-2">Số dân theo tầng</h3>
                <BarChart width={240} height={220} data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />  {/* hiện lưới với nét đứt 3-3 */}
                    <XAxis dataKey="floor" interval={0} tick={{ fontSize: 11 }} />    {/* nếu width nhỏ quá sẽ ẩn bớt tick ít gtri nên cần chủ động đặt interval */}
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="residents" name="Số dân" />
                </BarChart>
            </div>

        </div>
    );
};
