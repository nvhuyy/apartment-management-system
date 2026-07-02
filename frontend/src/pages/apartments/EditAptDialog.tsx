import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { APT_STATUS_UI } from "@/constants/apt_status_ui";
import { apartmentService } from "@/services/apartmentService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

type Args = {
    aptNumber: string,
    open: boolean,
    onClose: () => void
}

export default function EditAptDialog({ aptNumber, open, onClose }: Args) { // TODO: aptNumber bị deep prop drilling

    const { data: chosenApt } = useQuery({
        queryKey: ["chosen-apt-detail", aptNumber],
        queryFn: () => apartmentService.getAptDetail(aptNumber),
        enabled: !!aptNumber  // ko chạy queryFn khi number=""
    })
    // const floorNumbers = useFloorNumbers();
    // const [editAptNumber, setEditAptNumber] = useState("")  //useState<string | null>(null)
    const [editFloor, setEditFloor] = useState("") //String(chosenApt?.floor)) // TODO: ko nên dùg placeholder để hiện gtri cũ
    const [editStatus, setEditStatus] = useState("") //String(chosenApt?.status)) 
    const [editArea, setEditArea] = useState("") //String(chosenApt?.area))  // tránh nếu kiểu state là number thì khi user xóa hết ở ô input sẽ thành 0

    const queryClient = useQueryClient()
    const editAptMutation = useMutation({
        mutationFn: apartmentService.editAptInfo,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["chosen-apt-detail", aptNumber] })
            queryClient.invalidateQueries({ queryKey: ["apt-groups"] })
            toast.success(body.message)
        },
        onError: (body) => toast.error(body.message)
    })

    if (!chosenApt) return

    const clearAllInput = () => {
        // setEditAptNumber("")
        setEditFloor("")//String(chosenApt.floor))
        setEditStatus("")//chosenApt.status)
        setEditArea("")
    }

    const handleEdit = () => {
        if (!editArea && !editFloor && !editStatus) {
            toast.error("Không có thông tin gì cần chỉnh sửa")
            return
        }
        if (Number(editArea) <= 0) {
            toast.error("Trường dữ liệu sai định dạng")
            return
        }
        // chú ý: Number("") là 0
        editAptMutation.mutate({ number: aptNumber, editArea: Number(editArea), editFloor: Number(editFloor), editStatus })
    }

    return (
        <Dialog open={open} onOpenChange={() => { onClose(); clearAllInput() }}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Sửa thông tin căn hộ {aptNumber}</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="grid grid-cols-2 gap-y-3">
                    {/* <label>Mã căn hộ:</label>
                    <Input value={editAptNumber} placeholder={chosenApt.number} onChange={e => setEditAptNumber(e.target.value)} /> */}

                    {/* <label>Tầng:</label>
                    <Select value={editFloor} onValueChange={setEditFloor}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder={`Tầng ${String(chosenApt.floor)}`} />
                        </SelectTrigger>
                        <SelectContent side="bottom" position="popper">
                            {floorNumbers //.filter((floor) => floor !== chosenApt.floor)
                                .map((floor) => (
                                    <SelectItem key={floor} value={String(floor)}>
                                        Tầng {floor}
                                    </SelectItem>
                                ))
                            }
                        </SelectContent>
                    </Select> */}

                    <label>Trạng thái:</label>
                    <Select value={editStatus} onValueChange={setEditStatus} >
                        <SelectTrigger className='w-full'>
                            <SelectValue placeholder={APT_STATUS_UI[chosenApt.status].label} />
                        </SelectTrigger>
                        <SelectContent side="bottom" position="popper">
                            <SelectItem value="VACANT">Trống</SelectItem>
                            <SelectItem value="RENTED">Đang thuê</SelectItem>
                            <SelectItem value="SOLD">Đã bán</SelectItem>
                            <SelectItem value="MAINTENANCE">Đang bảo trì</SelectItem>
                        </SelectContent>
                    </Select>

                    <label>Diện tích (m²):</label>
                    <Input type="number"
                        value={editArea} placeholder={String(chosenApt.area)}
                        onChange={e => setEditArea(e.target.value)}  // lỗi uncontrolled <-> controlled
                    />
                    {/* <Input value={editArea ?? chosenApt?.area} onChange={e => setEditArea(e.target.value)} /> */}
                </div>

                <Button onClick={() => { handleEdit(); onClose() }}>
                    Lưu
                </Button>

            </DialogContent>
        </Dialog>
    )
}
