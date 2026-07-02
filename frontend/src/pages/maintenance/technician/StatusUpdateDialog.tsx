import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { type RequestInListDto } from "@/services/maintenanceService";
import { useState } from "react";

type Args = {
    selectedReq: RequestInListDto,
    isOpen: boolean,
    onClose: () => void
}

export default function StatusUpdateDialog({selectedReq, isOpen, onClose }: Args) {

    const [newStatus, setNewStatus] = useState<string>(String(selectedReq?.currentStatus))
    const [note, setNote] = useState("")

    return (
        <Dialog open={!!isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Cập nhật tiến độ cho yêu cầu mã {selectedReq.id}</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="grid grid-cols-2 gap-y-4">
                    <label>Trạng thái mới:</label>
                    <Select value={String(newStatus)} onValueChange={setNewStatus}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Chọn vai trò" />
                        </SelectTrigger>
                        <SelectContent side="bottom" position="popper">
                            <SelectItem value="PENDING">Đang chờ duyệt</SelectItem>
                            <SelectItem value="ASSIGNED">Đã gán KTV</SelectItem>
                            <SelectItem value="IN_PROGRESS">Đang sửa</SelectItem>
                            <SelectItem value="COMPLETED">Hoàn thành</SelectItem>
                            <SelectItem value="CANCELLED">Đã hủy</SelectItem>
                        </SelectContent>
                    </Select>

                    <label>Chú thích:</label>
                    <Textarea value={note} onChange={e => setNote(e.target.value)}/>
                </div>
            </DialogContent>
        </Dialog>
    )
}