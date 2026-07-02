import { useState } from "react";
import { authService } from "@/services/authService";
import { useAuth } from "@/hooks/useAuth";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner"


type Props = {
    isOpen: boolean;
    onClose: () => void;
    goToForgot: () => void;
};

export default function LoginForm({ isOpen, onClose, goToForgot }: Props) {

    const { contextLogin } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;   // ko được đặt state ở trong hoặc dưới điều kiện

    const handleLogin = async () => {
        if (username === "" || password === "") {
            toast.error("Thiếu thông tin đăng nhập");
            return;
        }

        toast.promise(
            authService.login(username, password),
            {
                loading: 'Đang đăng nhập...',
                success: (body) => {
                    contextLogin(  // TODO: có vẻ đang hơi chưa SRP
                        {  
                            username: body.data.username,
                            role: body.data.role,
                            avatar: "",
                        },
                        body.data.accessToken
                    );
                    setEmptyInputs();
                    onClose();
                    return body.message;
                },
                error: (err) => err?.message ?? 'Đăng nhập thất bại. Vui lòng thử lại.',
            }
        );
    };

    const setEmptyInputs = () => {
        setUsername("");
        setPassword("");
        // setError(null);
    }

    return (
        <Dialog open={isOpen} onOpenChange={() => { onClose(); setEmptyInputs() }}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Đăng nhập</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                <div className="space-y-3 text-sm">
                    <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="Tên đăng nhập" />
                    <Input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Mật khẩu" />
                    <div className="grid grid-cols-2">
                        <button className="flex justify-self-start text-blue-600 hover:underline"
                            onClick={() => {
                                onClose();  // đóng cái htai rồi mới mở cái tiếp
                                goToForgot();
                            }}
                        >
                            Quên mật khẩu?
                        </button>
                        {/* {error && <p style={{ color: "red" }}> {error} </p>} */}
                    </div>
                    <Button onClick={() => handleLogin()} className="w-full">
                        Đăng nhập
                    </Button>
                    <p>Chưa có tài khoản? <a href='/' className="text-blue-600 hover:underline">Liên hệ với quản lý chung cư</a></p>
                </div>
            </DialogContent>
        </Dialog>
    )
}
