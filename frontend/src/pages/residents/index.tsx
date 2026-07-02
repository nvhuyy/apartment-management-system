import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Resident } from "@/services/apartmentService";
import { residentService } from "@/services/residentService";
import { useEffect, useState } from "react";
import { PaginationIndexes } from "../../components/ui/PaginationIndexes";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EditPopup } from "./EditPopup";
import { CreatePopup } from "./CreatePopup";
import { ExpandableCard } from "@/components/ExpandableCard";
import { Charts } from "./Charts";
import { DocsCard } from "./DocsCard";
import { useAptNumbers } from "@/hooks/useAptNumbers";

export default function ResidentsPage() {

    const [residents, setResidents] = useState<Resident[]>([])
    const [totalPages, setTotalPages] = useState(1)
    const [totalElements, setTotalElements] = useState(0)
    const [sortField, setSortField] = useState<string>("id")
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
    // const [filterId, setFilterId] = useState("")
    const [filterFullname, setFilterFullname] = useState("")
    // const [filterAptNumber, setFilterAptNumber] = useState("")
    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("5")
    const [runHandlePaginate, setRunHandlePaginate] = useState(false)
    const [deleteResident, setDeleteResident] = useState<Resident | null>(null)
    const [editResident, setEditResident] = useState<Resident | null>(null)
    const aptNumbers = useAptNumbers()
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [chosenResToDoc, setChosenResToDoc] = useState<Resident | null>(null)

    const handlePaginate = async () => {
        try {
            const pageData = await residentService.getResidentPage(pageIndex, Number(pageSize), filterFullname, sortField, sortOrder)
            setResidents(pageData.content)
            setTotalPages(pageData.totalPages)
            setTotalElements(pageData.totalElements)
            if (pageIndex > pageData.totalPages - 1)
                setPageIndex(pageData.totalPages - 1)
        } catch (err) {
            if (err instanceof Error) alert(err.message)
        }
    }

    useEffect(() => {
        handlePaginate()
        return () => {
            setRunHandlePaginate(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pageIndex, pageSize, runHandlePaginate, sortField, sortOrder])

    const confirmDeleteResident = async () => {
        try {
            if (!deleteResident) return null;
            const data = await residentService.deleteResident(deleteResident.id)
            handlePaginate()
            console.log(data.message)
            setDeleteResident(null)
        } catch (err) {
            if (err instanceof Error) alert(err.message)
        }
    }

    const handleSort = (field: string) => {
        if (sortField === field) {
            setSortOrder(prev => prev === "asc" ? "desc" : "asc")   // click lại thì đảo chiều
        } else {
            setSortField(field)
            setSortOrder("asc")
        }
    }

    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <Card className="px-6">
                    <CardHeader className="px-0 text-2xl font-bold">Danh sách các cư dân</CardHeader>

                    {/* Filter */}
                    <div className="flex flex-row gap-2">
                        <Input value={filterFullname} placeholder="Tìm theo họ tên"
                            onChange={(e) => setFilterFullname(e.target.value)}
                        />

                        <Button onClick={() => { setPageIndex(0); setRunHandlePaginate(true) }}>
                            Lọc
                        </Button>
                    </div>

                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Có {totalElements} cư dân
                        </p>

                        <Button onClick={() => setIsCreateOpen(true)}
                            className="cursor-pointer justify-end"
                        >
                            Tạo mới 1 cư dân
                        </Button>
                    </div>


                    {/* List */}
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300 w-50"></TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer"
                                    onClick={() => handleSort("id")}
                                >
                                    Mã cư dân {sortField === "id" && (sortOrder === "asc" ? "↑" : "↓")}
                                </TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer"
                                    onClick={() => handleSort("fullname")}
                                >
                                    Họ tên {sortField === "fullname" && (sortOrder === "asc" ? "↑" : "↓")}
                                </TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer"
                                    onClick={() => handleSort("phone")}
                                >
                                    SĐT {sortField === "phone" && (sortOrder === "asc" ? "↑" : "↓")}
                                </TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer"
                                    onClick={() => handleSort("apartment.number")}
                                >
                                    Mã căn hộ {sortField === "apartment.number" && (sortOrder === "asc" ? "↑" : "↓")}
                                </TableHead>
                                <TableHead className="border border-gray-300">Tầng</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {residents.length > 0 && residents.map((resident) => (
                                <TableRow key={resident.id}>
                                    <TableCell className="border border-gray-300 flex gap-2">
                                        <Button variant="outline" className="cursor-pointer" onClick={() => setChosenResToDoc(resident)}>Giấy tờ</Button>
                                        <Button variant="outline" className="cursor-pointer" onClick={() => setEditResident(resident)}>Sửa</Button>
                                        <Button variant="destructive" className="cursor-pointer" onClick={() => setDeleteResident(resident)}>Xóa</Button>
                                    </TableCell>
                                    <TableCell className="border border-gray-300">{resident.id}</TableCell>
                                    <TableCell className="border border-gray-300">{resident.fullname}</TableCell>
                                    <TableCell className="border border-gray-300">{resident.phone}</TableCell>
                                    <TableCell className="border border-gray-300">{resident.aptNumber || "N/A"}</TableCell>
                                    <TableCell className="border border-gray-300">{resident.aptNumber?.slice(0, -2) || "N/A"}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <div className="flex flex-row gap-4 justify-end">
                        <Select value={pageSize} onValueChange={setPageSize}>
                            <SelectTrigger className="w-22">
                                <SelectValue placeholder="Số hàng" />
                            </SelectTrigger>
                            <SelectContent side="bottom" position="popper">
                                <SelectItem value="2">2 hàng</SelectItem>
                                <SelectItem value="5">5 hàng</SelectItem>
                            </SelectContent>
                        </Select>

                        <PaginationIndexes
                            currentPage={pageIndex}
                            totalPages={totalPages}
                            onPageChange={setPageIndex}
                        />
                    </div>
                </Card>
            </div>

            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-2">
                <ExpandableCard title="Thống kê">
                    <Charts />
                </ExpandableCard>

                {chosenResToDoc && 
                    <DocsCard resident={chosenResToDoc}/>    
                }
            </div>


            <EditPopup key={editResident?.id}   // key thay đổi thì component này sẽ unmount rồi refresh
                editResident={editResident} aptNumbers={aptNumbers}
                onClose={() => { setEditResident(null); handlePaginate() }}
            />

            <CreatePopup isOpen={isCreateOpen} aptNumbers={aptNumbers}
                onClose={() => { setIsCreateOpen(false); handlePaginate() }}
            />

            {/* Pop up xóa dân */}
            <Dialog open={!!deleteResident} onOpenChange={() => setDeleteResident(null)}>
                <DialogContent className="p-6">
                    <DialogHeader>
                        <DialogTitle>Xác nhận xóa</DialogTitle>
                    </DialogHeader>
                    <DialogDescription></DialogDescription>
                    {deleteResident && (
                        <div className="space-y-2">
                            <p>Bạn có chắc muốn xóa cư dân sau khỏi chung cư ?</p>
                            <p>• <strong>{deleteResident.fullname}</strong> - {deleteResident.id}</p>

                            <div className="flex gap-2">
                                <Button variant="outline" onClick={() => setDeleteResident(null)}>Hủy</Button>
                                <Button variant="destructive" onClick={() => confirmDeleteResident()}>Xóa</Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
