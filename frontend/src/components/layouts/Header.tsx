import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { routes } from "@/routes";
import LoginForm from "@/components/auth/LoginForm";
import ForgotForm from "@/components/auth/ForgotForm";
import AccountInfoForm from "@/components/auth/AccountInfoForm";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { Bell, Menu } from "lucide-react";
import ResidentNotificationDialog from "@/pages/announcements/ResidentNotificationDialog";
import { authService } from "@/services/authService";

// function isTokenValid(token) {
//     if (!token) return false;
//     try {
//         const payload = JSON.parse(atob(token.split('.')[1])); // decode phần payload
//         const exp = payload.exp; // thời gian hết hạn (tính bằng giây)
//         const now = Math.floor(Date.now() / 1000); // thời gian hiện tại (giây)
//         return exp > now;
//     } catch (e) {
//         return false;
//     }
// }

const buildingName = "Green Home"

export default function Header() {
    const { currentUser, contextLogout } = useAuth();
    const [mode, setMode] = useState<"login" | "forgot" | null>(null);
    const [openSheet, setOpenSheet] = useState(false);
    const [isAccInfoFormOpen, setIsAccInfoFormOpen] = useState(false)
    const navigate = useNavigate();
    const [openNotiDialog, setOpenNotiDialog] = useState(false)

    // useEffect(() => {
    //     const token = localStorage.getItem("token"); // chưa safe vì localStorage có thể bị chỉnh sửa
    //     const user = localStorage.getItem("user");
    //     if (token && user) {
    //         setCurrentUser(JSON.parse(user));
    //     }
    //     // else {
    //     //     alert('Phiên đăng nhập đã hết hạn!')
    //     //     navigate('/')
    //     // }
    // }, []);

    // const pages = currentUser
    //     ? publicRoutes.filter((item) => item.roles.includes(currentUser.role))
    //     : [];

    const handleLogout = async () => {
        try {
            await authService.logout();  // yc server xóa refresh cookie
        } finally {
            contextLogout();
            navigate("/");
        }
    };

    return (
        <header className="bg-amber-950 text-white px-4 py-2 flex pages-center justify-between">
            {currentUser && (
                <Sheet open={openSheet} onOpenChange={setOpenSheet}>
                    <SheetTrigger asChild>
                        <Button className="bg-white text-black hover:bg-gray-300 cursor-pointer">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent
                        side="left"
                        className="w-fit bg-amber-950 text-white border-r border-gray-700"
                    >
                        <SheetTitle></SheetTitle>
                        <SheetDescription></SheetDescription>
                        <nav className="flex flex-col space-y-2 mt-7">
                            {routes.map((route) => {
                                if (!route.roles || route.roles.includes(currentUser.role))
                                    return (
                                        <Link key={route.path}
                                            to={route.path}
                                            className="px-3 py-2 rounded-md hover:bg-amber-900 text-xl"
                                            onClick={() => setOpenSheet(false)}
                                        >
                                            {route.name}
                                        </Link>
                                    )
                            })}
                        </nav>
                    </SheetContent>
                </Sheet>
            )}

            <div className="text-2xl font-bold">{buildingName}</div>


            <div className="flex pages-center space-x-4 items-center">
                {!currentUser ? (
                    <Button onClick={() => setMode("login")}
                        className="bg-white text-black hover:bg-gray-300"
                    >
                        Đăng nhập
                    </Button>
                ) : (<>

                    <Bell onClick={() => setOpenNotiDialog(true)} />

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar className="cursor-pointer">
                                <AvatarImage src={currentUser?.avatar} alt="avatar" />
                                <AvatarFallback className="bg-gray-700 text-white">
                                    {currentUser?.username?.slice(0, 2) || '???'}
                                </AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuLabel>{currentUser.username}</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => {
                                // setIsShowChangePassFields(false)
                                setIsAccInfoFormOpen(true)
                            }}>
                                Thông tin tài khoản
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={handleLogout}>
                                Đăng xuất
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </>)}
            </div>

            <LoginForm isOpen={mode === "login"} onClose={() => setMode(null)}
                goToForgot={() => setMode("forgot")}
            />

            <ForgotForm isOpen={mode === "forgot"} onClose={() => setMode(null)}
                goToLogin={() => setMode("login")}
            />

            <AccountInfoForm isOpen={isAccInfoFormOpen} onClose={() => setIsAccInfoFormOpen(false)} />

            <ResidentNotificationDialog open={openNotiDialog} onClose={() => setOpenNotiDialog(false)} />
        </header >
    );
}
