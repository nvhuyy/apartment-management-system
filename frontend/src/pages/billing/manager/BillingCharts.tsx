import { SearchSelect } from "@/components/ui/SearchSelect";
import { billingService, type InvoiceStatusPieChartDto } from "@/services/billingService";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, } from "recharts";
import { toast } from "sonner";

const COLORS: Record<string, string> = {
    UNPAID: "#ffa0a0",
    PAID: "#76ffcd",
};

export default function BillingCharts() {

    const [pieData, setPieData] = useState<InvoiceStatusPieChartDto[]>([])
    const { data: periods } = useQuery({
        queryKey: ["billing-periods"],
        queryFn: billingService.fetchPeriods
    });
    const [selectedPeriodTitle, setSelectedPeriodTitle] = useState("Điện-nước-dịch vụ 5/2026")
    const [isSelectingPeriod, setIsSelectingPeriod] = useState<boolean>(false)

    useEffect(() => {
        const getRequestCountGroupByType = async () => {
            const promise = billingService.getInvoiceCountGroupByStatus(selectedPeriodTitle)
            toast.promise(promise, {
                error: (err) => err?.message ?? "Lỗi khi lấy số liệu thống kê"
            })
            setPieData(await promise)
        }
        getRequestCountGroupByType()
    }, [selectedPeriodTitle])


    return (
        <div className="px-2 grid grid-cols-2 gap-4">

            {/* PIE CHART */}
            <div>
                <h3 className="font-semibold mb-2">Tỉ lệ số hoá đơn giữa các trạng thái</h3>

                <label>Tên đợt thu:</label>
                <SearchSelect currentValue={selectedPeriodTitle}
                    changeCurrValue={setSelectedPeriodTitle}
                    placeholder="Chọn đợt thu"
                    list={periods ? periods.map(p => p.title) : []}
                    isContentOpen={isSelectingPeriod}
                    setIsContentOpen={setIsSelectingPeriod}
                />

                <PieChart width={250} height={215}>
                    <Pie
                        data={pieData}      // mảng các obj ứng với các lát
                        dataKey="value"     // tên prop lưu độ lớn của mỗi lát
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
