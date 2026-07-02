import DeleteDialog from "@/components/DeleteDialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PaginationIndexes } from "@/components/ui/PaginationIndexes";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { accountService, type AccountDto } from "@/services/accountService";
import { useQuery } from "@tanstack/react-query";
import { Edit, Trash } from "lucide-react";
import { useState } from "react";
import EditAccountDialog from "./EditAccountDialog";
import { ACC_ROLE_UI } from "@/constants/acc_role_ui";

export default function AccountListCard() {

    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("6")
    const { data: accountPage, isLoading, error } = useQuery({
        queryKey: ["accounts", pageIndex, pageSize],
        queryFn: () => accountService.getAccountPage(pageIndex, Number(pageSize))
    });
    const [filterUsername, setFilterUsername] = useState("")
    const [filterRole, setFilterRole] = useState("ALL")
    const [editAccount, setEditAccount] = useState<AccountDto | null>(null)
    const [deleteAccount, setDeleteAccount] = useState<AccountDto | null>(null)
    const [deleteDetail, setDeleteDetail] = useState("")

    // const queryClient = useQueryClient()
    // const deleteAnnouncementMutation = useMutation({
    //     mutationFn: accountService.deleteAnnouncement,
    //     onSuccess: (body) => {
    //         queryClient.invalidateQueries({ queryKey: ["announcements"] })
    //         toast.success(body?.message);
    //     },
    //     onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    // })

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Danh sách người dùng</CardHeader>

            <div className="flex flex-row gap-2">
                <Input value={filterUsername} placeholder="Lọc theo tên tài khoản..."
                    onChange={(e) => setFilterUsername(e.target.value)}
                />

                <Select value={filterRole} onValueChange={setFilterRole}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Chọn vai trò" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="ALL">Tất cả vai trò</SelectItem>
                        <SelectItem value="MANAGER">Quản lý</SelectItem>
                        <SelectItem value="RESIDENT">Cư dân</SelectItem>
                        <SelectItem value="TECHNICIAN">Bảo trì</SelectItem>
                    </SelectContent>
                </Select>
            </div>


            {/* List */}
            {isLoading ? (
                <p>Đang tải...</p>
            ) : error ? (
                <p>Lỗi</p>
            ) : (
                <>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300 w-30"></TableHead>
                                <TableHead className="border border-gray-300">Tên tài khoản</TableHead>
                                <TableHead className="border border-gray-300">Vai trò</TableHead>
                                <TableHead className="border border-gray-300">Email</TableHead>
                                <TableHead className="border border-gray-300">Thời điểm tạo</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {accountPage && accountPage.content.length > 0 &&
                                accountPage.content.filter(a => a.username.includes(filterUsername)
                                    && (filterRole == "ALL" || filterRole == a.role))
                                    .map((acc) => (
                                        <TableRow key={acc.username}>
                                            <TableCell className="border border-gray-300 flex gap-2">
                                                <Button className="cursor-pointer"
                                                    onClick={() => setEditAccount(acc)}
                                                >
                                                    <Edit/>
                                                </Button>
                                                <Button variant="destructive" className="cursor-pointer"
                                                    onClick={() => {
                                                        setDeleteDetail(`Người dùng "${acc.username}"`)
                                                        setDeleteAccount(acc)
                                                    }}
                                                >
                                                    <Trash />
                                                </Button>
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{acc.username}</TableCell>
                                            <TableCell className="border border-gray-300">{ACC_ROLE_UI[acc.role].label}</TableCell>
                                            {/* <TableCell className="border border-gray-300">{acc.role}</TableCell> */}
                                            <TableCell className="border border-gray-300">{acc.email}</TableCell>
                                            <TableCell className="border border-gray-300">{new Date(acc.createdAt).toLocaleString()}</TableCell>
                                        </TableRow>
                                    ))
                            }
                        </TableBody>
                    </Table>

                    <div className="flex flex-row gap-4 justify-end">
                        <Select value={pageSize} onValueChange={setPageSize}>
                            <SelectTrigger className="w-22">
                                <SelectValue placeholder="Số hàng" />
                            </SelectTrigger>
                            <SelectContent side="bottom" position="popper">
                                <SelectItem value="4">4 hàng</SelectItem>
                                <SelectItem value="6">6 hàng</SelectItem>
                            </SelectContent>
                        </Select>

                        <PaginationIndexes currentPage={pageIndex}
                            totalPages={accountPage?.totalPages || 1}
                            onPageChange={setPageIndex}
                        />
                    </div>
                </>
            )}

            <EditAccountDialog key={editAccount?.username}
                editAccount={editAccount}
                onClose={() => setEditAccount(null)}
            />

            {deleteAccount &&
                <DeleteDialog deleteDetail={deleteDetail}
                    onClose={() => { setDeleteAccount(null); setDeleteDetail("") }}
                    handleDelete={() => null}
                />
            }

        </Card>
    )
}