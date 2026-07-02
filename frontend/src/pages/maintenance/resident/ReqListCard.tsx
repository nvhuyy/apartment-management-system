import { Card, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { maintenanceService, type RequestInListDto } from "@/services/maintenanceService";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PaginationIndexes } from "@/components/ui/PaginationIndexes";
import { REPAIR_STATUS_UI } from "@/constants/repair_status_ui";
import { Badge } from "@/components/ui/badge";
import { REPAIR_TYPE_UI } from "@/constants/repair_type_ui";
import { useAuth } from "@/hooks/useAuth";

// type Args = {
//     setSelectedReq: (reqDetail: RequestInListDto) => void
// }

export function ReqListCard() {

    // const [filterCreator, setFilterCreator] = useState("")
    const [filterTechnician, setFilterTechnician] = useState("")
    const [filterStatus, setFilterStatus] = useState("")
    const {currentUser} = useAuth()
    const [requests, setRequests] = useState<RequestInListDto[]>([])
    const [numRow, setNumRow] = useState(0)
    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("5")
    const [totalPages, setTotalPages] = useState(1)

    useEffect(() => {
        const fetchRequestPage = async () => {
            try {
                if(!currentUser) return
                const page = await maintenanceService.getRequestPageOfResident(currentUser?.username, pageIndex, Number(pageSize))
                setRequests(page.content)
                setNumRow(page.content.length)
                setTotalPages(page.totalPages)
            } catch (err) {
                if (err instanceof Error)
                    toast.error(err.message ?? "Lỗi lấy dữ liệu từ server")
            }
        }
        fetchRequestPage()
    }, [currentUser, pageIndex, pageSize])

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Danh sách các yêu cầu sửa chữa</CardHeader>

            {/* Filter */}
            <div className="flex flex-row gap-2">
                {/* <Input value={filterCreator} placeholder="Lọc theo người tạo..."
                    onChange={(e) => setFilterCreator(e.target.value)}
                /> */}
                <Input value={filterTechnician} placeholder="Lọc theo người sửa..."
                    onChange={(e) => setFilterTechnician(e.target.value)}
                />
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                        <SelectValue placeholder="Lọc theo trạng thái" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                        <SelectItem value="PENDING">Đang chờ duyệt</SelectItem> {/* đang bị RY */}
                        <SelectItem value="ASSIGNED">Đã gán KTV</SelectItem>
                        <SelectItem value="IN_PROGRESS">Đang sửa</SelectItem>
                        <SelectItem value="COMPLETED">Hoàn thành</SelectItem>
                        <SelectItem value="CANCELLED">Đã hủy</SelectItem>
                    </SelectContent>
                </Select>
                {/* <Button onClick={() => { setPageIndex(0); setRunHandlePaginate(true) }}>
                    Lọc
                </Button> */}
            </div>

            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Có {numRow} yêu cầu
                </p>
            </div>


            {/* List */}
            <Table>
                <TableHeader>
                    <TableRow>
                        {/* <TableHead className="border border-gray-300 w-50"></TableHead> */}
                        <TableHead className="border border-gray-300 cursor-pointer">ID</TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer"
                        // onClick={() => handleSort("id")}
                        >
                            Loại sự cố {/*sortField === "id" && (sortOrder === "asc" ? "↑" : "↓")*/}
                        </TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer">
                            Trạng thái hiện tại
                        </TableHead>
                        {/* <TableHead className="border border-gray-300 cursor-pointer">
                            Người tạo
                        </TableHead> */}
                        <TableHead className="border border-gray-300 cursor-pointer">
                            Kỹ thuật viên
                        </TableHead>
                        <TableHead className="border border-gray-300 cursor-pointer">
                            Tầng
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.length > 0 &&
                        requests.map((req) => (
                                <TableRow key={req.id}>
                                    {/* <TableCell className="border border-gray-300 flex gap-2">
                                        <Button onClick={() => setSelectedReq(req)}
                                            className="cursor-pointer"
                                        >Chi tiết</Button>
                                        <Button variant="destructive" className="cursor-pointer">Hủy</Button>
                                    </TableCell> */}
                                    <TableCell className="border border-gray-300">{req.id}</TableCell>
                                    <TableCell className="border border-gray-300">
                                        <Badge className={REPAIR_TYPE_UI[req.type]?.color}>
                                            {REPAIR_TYPE_UI[req.type]?.label}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="border border-gray-300">
                                        <Badge className={REPAIR_STATUS_UI[req.currentStatus]?.color}>
                                            {REPAIR_STATUS_UI[req.currentStatus]?.label}
                                        </Badge>
                                    </TableCell>
                                    {/* <TableCell className="border border-gray-300">{req.creatorAccName}</TableCell> */}
                                    <TableCell className="border border-gray-300">
                                        {req.technicians.map(item => item.fullname).join(', ') || "Chưa gán"}
                                    </TableCell>
                                    <TableCell className="border border-gray-300">{req.floors?.join(', ')}</TableCell>
                                </TableRow>
                            ))
                    }
                </TableBody>
            </Table>

            <div className="flex flex-row gap-4 justify-end">
                <Select value={pageSize} onValueChange={setPageSize}>
                    <SelectTrigger className="w-22">
                        <SelectValue placeholder="Số hàng" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="3">3 hàng</SelectItem>
                        <SelectItem value="5">5 hàng</SelectItem>
                    </SelectContent>
                </Select>

                <PaginationIndexes currentPage={pageIndex}
                    totalPages={totalPages}
                    onPageChange={setPageIndex}
                />
            </div>
        </Card>
    )
}
