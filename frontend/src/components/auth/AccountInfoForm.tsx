import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { authService } from "@/services/authService";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";


type Args = {
    isOpen: boolean;
    onClose: () => void
}

const mapRole = {
    "MANAGER": "Quản lý",
    "RECEPTIONIST": "Lễ tân",
    "RESIDENT": "Cư dân",
    "TECHNICIAN": "Nhân viên bảo trì",
    "ACCOUNTANT": "Kế toán"
}

export default function AccountInfoForm({ isOpen, onClose }: Args) {
    const { currentUser } = useAuth();
    const [showChangePasswFields, setShowChangePasswFields] = useState(false);
    const [currentPassw, setCurrentPassw] = useState("");
    const [newPassw, setNewPassw] = useState("");

    const handleChangePassw = async () => {
        try {
            if(currentUser) {
                const data = await authService.changePassword(currentUser.username, currentPassw, newPassw);
                alert(data.message)
            }
        } catch (err) {
            if (err instanceof Error) {
                alert(err.message);
            }
        }
    }

    const setEmptyInputs = () => {
        setCurrentPassw("");
        setNewPassw("");
    }

    return (
        <Dialog open={isOpen} 
            onOpenChange={() => {
                onClose();
                setEmptyInputs();
                setShowChangePasswFields(false);
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thông tin tài khoản</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                {currentUser && (   // đảm bảo currentUser khác null để các prop chắc chắn khác undefined (khớp với map)
                    <div className="space-y-3 text-sm">
                        <label className='text-muted-foreground'>Tên đăng nhập:</label>
                        <div>{currentUser.username}</div>
                        <label className='text-muted-foreground'>Vai trò:</label>
                        <div>{mapRole[currentUser.role]}</div>
                        {/* <div className="grid grid-cols-2 space-y-2">
                            <label className='text-muted-foreground'>Họ tên đầy đủ:</label>
                            <div>{currentUser?.fullname}</div>
                            <label className='text-muted-foreground'>Số điện thoại:</label>
                            <div>{currentUser?.phone}</div>
                            <label className='text-muted-foreground'>Email:</label>
                            <div>{currentUser?.email}</div>
                            <label className='text-muted-foreground'>Thời điểm tạo:</label>
                            <div>{new Date(currentUser?.created_at).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' })}</div>
                        </div> */}
                        <Button onClick={() => setShowChangePasswFields(true)}>Đổi mật khẩu</Button>
                        {showChangePasswFields && (<>
                            <Input value={currentPassw} onChange={e => setCurrentPassw(e.target.value)} placeholder="Nhập mật khẩu hiện tại" />
                            <Input value={newPassw} onChange={e => setNewPassw(e.target.value)} placeholder="Nhập mật khẩu mới" />
                            {/* <Input value={currentPassw} onChange={e => setCurrentPassw(e.target.value)} placeholder="Nhập lại mật khẩu mới" /> */}
                            <Button onClick={handleChangePassw}>Xác nhận đổi</Button>
                        </>)}
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}