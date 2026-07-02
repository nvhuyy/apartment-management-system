import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { AccountDto } from "@/services/accountService"
import { useState } from "react"

type Args = {
    editAccount: AccountDto | null,
    onClose: () => void
}

export default function EditAccountDialog({ editAccount, onClose }: Args) {

    const [editUsername, setEditUsername] = useState(editAccount?.username)
    const [editRole, setEditRole] = useState(String(editAccount?.role))
    const [editEmail, setEditEmail] = useState(editAccount?.email)


    if (!editAccount) return null

    return (
        <Dialog open={!!editAccount} onOpenChange={onClose}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Chỉnh sửa thông tin tài khoản</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <label>Tên người dùng</label>
                <Input value={editUsername}
                    onChange={e => setEditUsername(e.target.value)}
                />

                <label>Vai trò:</label>
                <Select value={editRole} onValueChange={setEditRole}>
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
                <Input value={editEmail}
                    onChange={e => setEditEmail(e.target.value)}
                />

                <Button>Lưu</Button>
            </DialogContent>
        </Dialog>
    );
}