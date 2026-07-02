import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Resident } from "@/services/apartmentService";
import { residentService } from "@/services/residentService";
import { useState } from "react";

type Args = {
    isOpen: boolean,
    onClose: () => void,
    resident: Resident
}

export function AddDocPopup({ isOpen, onClose, resident }: Args) {
    const [noti, setNoti] = useState<string | null>(null)
    const [docType, setDocType] = useState("")
    const [file, setFile] = useState<File | null>(null)

    const sendAdd = async () => {
        if (!docType) {
            setNoti("Chưa chọn loại giấy tờ")
            return
        }
        if (!file) {
            setNoti("Chưa chọn file")
            return
        }
        try {
            const formData = new FormData()
            formData.append("file", file)
            formData.append("type", docType)
            formData.append("residentId", String(resident.id))  // form-data có các value phải là blob hoặc string
            const data = await residentService.uploadDoc(formData)
            console.log(data.message)
            onClose()
        } catch (err) {
            if (err instanceof Error)
                setNoti(err.message)
        }
    }

    return (
        <Dialog open={!!isOpen} onOpenChange={() => { onClose(); setNoti(null) }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thêm giấy tờ cho cư dân mã {resident.id}</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    {noti && <p style={{ color: "red" }}> {noti} </p>}
                </DialogDescription>

                <div className="space-y-2 grid grid-cols-3 items-center">
                    <label className="text-sm">Loại:</label>
                    <Select value={docType} onValueChange={setDocType}>
                        <SelectTrigger className="w-full col-span-2">
                            <SelectValue placeholder="Chọn loại giấy tờ" />
                        </SelectTrigger>
                        <SelectContent side="bottom" position="popper">
                            <SelectItem value="CCCD">CCCD/CMND</SelectItem>
                            <SelectItem value="TEMP_RESIDENCE">Giấy tạm trú</SelectItem>
                        </SelectContent>
                    </Select>

                    <label className="text-sm">File:</label>
                    <Input type="file" className="text-sm col-span-2"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setFile(e.target.files[0])
                            }
                        }}
                    />

                    <Button className='col-span-3' onClick={() => sendAdd()}>Thêm</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
