import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { REPAIR_STATUS_UI } from "@/constants/repair_status_ui";
import { maintenanceService, type RequestDetailDto, type RequestInListDto, type RequestLogDto } from "@/services/maintenanceService";
import { useEffect, useState } from "react";
import { toast } from "sonner";
type Args = {
    selectedReq: RequestInListDto
}

export function ReqDetail({ selectedReq }: Args) {

    const [logs, setLogs] = useState<RequestLogDto[]>([])
    const [reqDetail, setReqDetail] = useState<RequestDetailDto | null>(null)
    // const [isTechnicianAssignOpen, setIsTechnicianAssignOpen] = useState(false)
    

    useEffect(() => {
        if (selectedReq) {
            const getRequestDetail = async (rid: number) => {
                const promise = maintenanceService.fetchRequestDetail(rid)
                toast.promise(promise, {
                    // loading: "Đang lấy dữ liệu...",
                    // success: "Lấy dữ liệu thành công!",
                    error: (err) =>
                        err?.message ?? "Không thể lấy dữ liệu. Vui lòng thử lại.",
                })
                const data = await promise
                setLogs(data.logs)
                setReqDetail(data)
            }
            getRequestDetail(selectedReq.id)
        }
    }, [selectedReq])

    if (!selectedReq) return;

    return (
        <div>
            <div className="grid grid-cols-2 gap-2 mb-4 items-center">
                <div>ID: <strong>{reqDetail?.id}</strong> </div>
                <div>Vị trí chi tiết: <strong>{reqDetail?.positionDetail || "Chưa mô tả"}</strong> </div>
                <div>Tổng tiền sửa chữa: <strong>{reqDetail?.repairCost || "Chưa xác định"}</strong> </div>
                <div>Mã căn hộ có sự cố: <strong>{reqDetail?.aptNumber || "Chưa mô tả"}</strong> </div>
                <div>Mô tả: <strong>{reqDetail?.description}</strong> </div>

            </div>

            <div>Tiến độ cập nhật:</div>
            <Table className="mb-4">
                <TableHeader>
                    <TableRow>
                        <TableHead className="border border-gray-300 cursor-pointer">Trạng thái trước</TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer">Trạng thái sau</TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer">Thời điểm cập nhật</TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer">Chú thích</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {logs.length > 0 &&
                        logs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="border border-gray-300">
                                    <Badge className={REPAIR_STATUS_UI[log.oldStatus]?.color}>
                                        {REPAIR_STATUS_UI[log.oldStatus]?.label || "Không xác định"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="border border-gray-300">
                                    <Badge className={REPAIR_STATUS_UI[log.newStatus].color}>
                                        {REPAIR_STATUS_UI[log.newStatus].label || "Không xác định"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="border border-gray-300">{new Date(log.createdAt).toLocaleString('vi-VN')}</TableCell>
                                <TableCell className="border border-gray-300">{log.note}</TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>

            
            {/* <Button onClick={() => setIsTechnicianAssignOpen(true)}>Phân công kỹ thuật viên</Button> */}

            {/* <Button>Yêu cầu làm rõ</Button> */}

            {/* <TechnicianAssignDialog isOpen={isTechnicianAssignOpen} onClose={() => setIsTechnicianAssignOpen(false)} 
                repairRequest={selectedReq}
            /> */}
        </div>
    )
}
