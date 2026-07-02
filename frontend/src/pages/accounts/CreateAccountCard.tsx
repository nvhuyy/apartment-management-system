import { Button } from "@/components/ui/button"
import { Card, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

export default function CreateAccountCard() {

    const [newUsername, setNewUsername] = useState("")
    const [newPassw, setNewPassw] = useState("")
    const [newRole, setNewRole] = useState("")
    const [newEmail, setNewEmail] = useState("")
    // const queryClient = useQueryClient()
    // const createAnnouncementMutation = useMutation({
    //     mutationFn: accountService.createAccount,
    //     onSuccess: (body) => {
    //         queryClient.invalidateQueries({ queryKey: ["accounts"] })
    //         clearAllInput()
    //         toast.success(body?.message);
    //     },
    //     onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    // })

    // const clearAllInput = () => {
    //     setNewUsername("")
    //     setNewRole("")
    //     setNewEmail("")
    // }

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Tạo tài khoản mới</CardHeader>

            <div className="flex flex-col gap-2">
                <label>Tên tài khoản:</label>
                <Input value={newUsername} onChange={e => setNewUsername(e.target.value)} />

                <label>Mật khẩu:</label>
                <div className="flex gap-2 items-center">
                    <Input value={newPassw} onChange={e => setNewPassw(e.target.value)} />
                    <Button onClick={() => setNewPassw(crypto.randomUUID().replace(/-/g, "").slice(0, 10))}>
                        Random
                    </Button>
                </div>


                <label>Vai trò:</label>
                <Select value={newRole} onValueChange={setNewRole}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Chọn vai trò" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="MANAGER">Quản lý</SelectItem>
                        <SelectItem value="RESIDENT">Cư dân</SelectItem>
                        <SelectItem value="TECHNICIAN">Bảo trì</SelectItem>
                    </SelectContent>
                </Select>

                <label>Email:</label>
                <Input value={newEmail} onChange={e => setNewEmail(e.target.value)} />

                <Button className="cursor-pointer"
                >
                    Tạo
                </Button>
            </div>
        </Card>
    )
}
