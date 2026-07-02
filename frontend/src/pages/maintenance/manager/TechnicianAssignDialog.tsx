import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { REPAIR_TYPE_UI } from "@/constants/repair_type_ui";
import { maintenanceService, type RequestInListDto, type TechnicianDto } from "@/services/maintenanceService";
import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Args = {
    isOpen: boolean,
    onClose: () => void,
    repairRequest: RequestInListDto
}

export function TechnicianAssignDialog({ isOpen, onClose, repairRequest }: Args) {

    const [technicians, setTechnicians] = useState<TechnicianDto[]>([])
    const [assignedTechnicians, setAssignedTechnicians] = useState<TechnicianDto[]>([])

    useEffect(() => {
        if (!isOpen) return
        const handleFetchTechnicians = async () => {
            const promise = maintenanceService.getTechnicians()
            toast.promise(promise, {
                error: (err) =>
                    err?.message ?? "Không thể lấy dữ liệu. Vui lòng thử lại.",
            })
            const list = await promise
            setTechnicians(list)
        }
        handleFetchTechnicians()
    }, [isOpen])

    useEffect(() => {
        const handleSetAssigned = () => {
            setAssignedTechnicians(repairRequest.technicians)
        }
        handleSetAssigned()
    }
    , [repairRequest])

    const handleAddTechnician = async (tid: number) => {
        toast.promise(maintenanceService.addTechnicianIntoRequest(repairRequest.id, tid),
            {
                loading: "Đang kết nối server...",
                success: (body) => {
                    setAssignedTechnicians(body.data)
                    return body.message
                },
                error: (err) => err?.message ?? "Server báo lỗi. Vui lòng thử lại.",
            }
        )
    }

    const handleRemoveTechnician = async (tid: number) => {
        toast.promise(maintenanceService.removeTechnicianFromRequest(repairRequest.id, tid),
            {
                loading: "Đang kết nối server...",
                success: (body) => {
                    setAssignedTechnicians(body.data)
                    return body.message
                },
                error: (err) => err?.message ?? "Server báo lỗi. Vui lòng thử lại.",
            }
        )
    }

    return (
        <Dialog open={!!isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Phân công kỹ thuật viên cho yêu cầu mã {repairRequest.id}</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="border border-gray-300 cursor-pointer"></TableHead>
                            <TableHead className="border border-gray-300 cursor-pointer">ID</TableHead>
                            <TableHead className="border border-gray-300 cursor-pointer">Họ tên</TableHead>
                            <TableHead className="border border-gray-300 cursor-pointer">Chuyên môn</TableHead>
                            <TableHead className="border border-gray-300 cursor-pointer">SĐT</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {technicians.length > 0 &&
                            technicians.map((technician) => (
                                <TableRow key={technician.id}>
                                    <TableCell className="border border-gray-300">
                                        {assignedTechnicians.some(item => item.id === technician.id)
                                            ? <Button variant="destructive" onClick={() => handleRemoveTechnician(technician.id)}>
                                                <X />
                                            </Button>
                                            : <Button variant="outline" onClick={() => handleAddTechnician(technician.id)}>
                                                <Plus />
                                            </Button>
                                        }
                                    </TableCell>
                                    <TableCell className="border border-gray-300">{technician.id}</TableCell>
                                    <TableCell className="border border-gray-300">{technician.fullname}</TableCell>
                                    <TableCell className="border border-gray-300">{REPAIR_TYPE_UI[technician.specialty].label}</TableCell>
                                    <TableCell className="border border-gray-300">{technician.phone}</TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            </DialogContent>
        </Dialog>
    )
}
