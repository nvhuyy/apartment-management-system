import { useState } from "react";
import { authService } from "@/services/authService";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";


type Props = {
    isOpen: boolean;
    onClose: () => void;
    goToLogin: () => void;
};

export default function ForgotForm({ isOpen, onClose, goToLogin }: Props) {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [showResetFields, setShowResetFields] = useState(false)
    const [otp, setOtp] = useState("")
    const [newPassword, setNewPassword] = useState("")

    const getOtp = async () => {
        try {
            if (username == "" || email == "") {
                alert("Thiếu thông tin đăng nhập");
                return;
            }
            if (!email.includes("@")) {
                alert("Email không hợp lệ");
                return;
            }
            const data = await authService.getOtpForgotPassword(username, email);
            alert(data.message);
            setShowResetFields(true)
        } catch (err) {
            if (err instanceof Error) {
                alert(err.message);
            }
        }
    }

    const resetPassword = async () => {
        try {
            if (username == "" || email == "" || otp == "" || newPassword == "") {
                alert("Thiếu thông tin để reset mật khẩu");
                return;
            }
            const data = await authService.resetForgotPassword(username, email, otp, newPassword);
            alert(data.message);
        } catch (err) {
            if (err instanceof Error) {
                alert(err.message);
            }
        }
    }

    const setEmptyInputs = () => {
        setUsername("");
        setEmail("");
        setNewPassword("");
        setOtp("");
    }

    return (
        <Dialog open={isOpen} 
            onOpenChange={() => {
                onClose(); 
                setShowResetFields(false);
                setEmptyInputs()
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Quên mật khẩu</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                <div className="space-y-3 text-sm">
                    <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="Tên đăng nhập" />
                    <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email đã đăng ký để nhận OTP" />
                    <Button onClick={getOtp}>Yêu cầu gửi OTP</Button>
                    {showResetFields && (<>
                        <Input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Nhập OTP nhận được từ email trên" />
                        <Input value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Nhập mật khẩu mới" />
                        <Button onClick={resetPassword}>Đặt lại mật khẩu</Button>
                    </>)}
                    <button className="flex justify-self-end text-blue-600 hover:underline"
                        onClick={() => {
                            onClose()
                            setShowResetFields(false);
                            setEmptyInputs();
                            goToLogin()
                        }}
                    >
                        Quay lại đăng nhập
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    )
}