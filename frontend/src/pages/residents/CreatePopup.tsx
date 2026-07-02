import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SearchSelect } from "../../components/ui/SearchSelect";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { residentService } from "@/services/residentService";

type Args = {
    isOpen: boolean,
    onClose: () => void,
    aptNumbers: string[]
}

export function CreatePopup({ isOpen, onClose, aptNumbers }: Args) {
    const [noti, setNoti] = useState<string | null>(null)
    const [fullname, setFullname] = useState("")
    const [phone, setPhone] = useState("")
    const [aptNumber, setAptNumber] = useState<string>("N/A")
    const [isSelectingApt, setIsSelectingApt] = useState(false)

    const sendCreate = async () => {
        try {
            if(!fullname.trim() || !phone.trim()) {
                setNoti("Các trường thông tin bị sai định dạng")
                return;
            }
            const data = await residentService.sendCreateResident(fullname, phone, aptNumber)
            console.log(data.message)
            onClose()
        } catch(err) {
            if(err instanceof Error)
                setNoti(err.message)
        }
    }

    return (
        <Dialog open={!!isOpen} onOpenChange={() => { onClose(); setNoti(null) }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Tạo mới cư dân</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    {noti && <p style={{ color: "red" }}> {noti} </p>}
                </DialogDescription>

                <div className="space-y-2 grid grid-cols-2 items-center">
                    <label className="text-sm">Họ tên:</label>
                    <Input value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                    />
                    <label className="text-sm">Số điện thoại:</label>
                    <Input value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <label className="text-sm">Mã căn hộ:</label>
                    <SearchSelect isContentOpen={isSelectingApt} setIsContentOpen={setIsSelectingApt}
                        currentValue={aptNumber}
                        list={aptNumbers} changeCurrValue={setAptNumber}
                        placeholder="Chọn mã căn hộ"
                    />

                    <Button className='col-span-2' onClick={() => sendCreate()}>Tạo</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}