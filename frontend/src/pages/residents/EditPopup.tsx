import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { type Resident } from "@/services/apartmentService";
import { residentService } from "@/services/residentService";
import { useState } from "react";
import { SearchSelect } from "../../components/ui/SearchSelect";

type Args = {
    editResident: Resident | null,  // chấp nhận thêm kiểu null để phân biệt đóng mở popup
    onClose: () => void, // hàm đóng popup đồg thời reset ds cư dân
    aptNumbers: string[]
}

export function EditPopup({ editResident, onClose, aptNumbers }: Args) {

    const [editedFullname, setEditedFullname] = useState<string | undefined>(editResident?.fullname)    // useState<string | undefined>(undefined)  // state này làm value cho 1 thẻ input nên phải init là string để nhất quán input là controlled component
    const [editedPhone, setEditedPhone] = useState<string | undefined>(editResident?.phone)
    const [editedAptNumber, setEditedAptNumber] = useState<string | undefined>(editResident?.aptNumber)
    const [isSelectingApt, setIsSelectingApt] = useState(false)
    const [noti, setNoti] = useState<string | null>(null);

    // useEffect(() => {
    //     if (isSelectingApt) {
    //         const getAllAptNumber = async () => {
    //             try {
    //                 const list = await apartmentService.getAllAptNumber()
    //                 setAptNumbers(list)
    //             } catch (err) {
    //                 if (err instanceof Error)
    //                     setNoti(err.message)
    //             }
    //         }
    //         getAllAptNumber()
    //     }
    // }, [isSelectingApt])

    if (!editResident) return null;

    const sendEdit = async () => {
        try {
            if (!editedFullname?.trim() || !editedPhone?.trim()) {
                setNoti("Các trường thông tin bị sai định dạng")
                return;
            }
            const finalEditedNumber = editedAptNumber === "N/A" ? undefined : editedAptNumber;
            console.log("send edit:", editResident.id, editedFullname, editedPhone, finalEditedNumber)
            const data = await residentService.sendEditResident(editResident.id, editedFullname, editedPhone, finalEditedNumber)
            console.log(data.message)
            onClose()
        } catch (err) {
            if (err instanceof Error) setNoti(err.message)
        }
    }

    return (
        <Dialog open={!!editResident} onOpenChange={() => { onClose(); setNoti(null) }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Chỉnh sửa thông tin cư dân có mã {editResident.id}</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    {noti && <p style={{ color: "red" }}> {noti} </p>}
                </DialogDescription>

                <div className="space-y-2 grid grid-cols-2 items-center">
                    <label className="text-sm">Họ tên:</label>
                    <Input value={editedFullname}
                        onChange={(e) => setEditedFullname(e.target.value)}
                    />
                    <label className="text-sm">Số điện thoại:</label>
                    <Input value={editedPhone}
                        onChange={(e) => setEditedPhone(e.target.value)}
                    />
                    <label className="text-sm">Mã căn hộ:</label>
                    <SearchSelect isContentOpen={isSelectingApt} setIsContentOpen={setIsSelectingApt}
                        currentValue={editedAptNumber || "N/A"}
                        list={aptNumbers} changeCurrValue={setEditedAptNumber}
                        placeholder="Tìm mã căn hộ"
                    />

                    <Button className='col-span-2' onClick={() => { sendEdit() }}>Sửa</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
