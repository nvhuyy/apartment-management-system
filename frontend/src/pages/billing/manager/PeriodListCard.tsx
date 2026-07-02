import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Eye, Trash } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import CreatePeriodDialog from "./CreatePeriodDialog";
import PeriodEditDialog from "./PeriodEditDialog";
import DeleteDialog from "@/components/DeleteDialog";

import { billingService, type BillingPeriodDto } from "@/services/billingService";
import { toast } from "sonner";

export default function PeriodListCard() {

    const { data: periods, isLoading, error } = useQuery({
        queryKey: ["billing-periods"],
        queryFn: billingService.fetchPeriods
    });
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
    const [editPeriod, setEditPeriod] = useState<BillingPeriodDto | null>(null)
    const [deletePeriod, setDeletePeriod] = useState<BillingPeriodDto | null>(null)
    const [deleteDetail, setDeleteDetail] = useState("")

    const queryClient = useQueryClient()
    const deletePeriodMutation = useMutation({
        mutationFn: billingService.deletePeriod,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["billing-periods"] })
            queryClient.invalidateQueries({ queryKey: ["invoices"] })
            toast.success(body?.message);
        },
        onError: (err) => {
            toast.error("Đã có lỗi xảy ra. " + err);
        }
    })

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Các đợt thu phí</CardHeader>

            {/* List */}
            {isLoading ? (
                <p>Đang tải...</p>
            ) : error ? (
                <p>Lỗi =((((</p>
            ) : (
                <>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300 w-50"></TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">ID</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer"
                                // onClick={() => handleSort("id")}
                                >
                                    Tên đợt {/*sortField === "id" && (sortOrder === "asc" ? "↑" : "↓")*/}
                                </TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Số hóa đơn</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Hạn thanh toán</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Thời điểm tạo</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {periods &&
                                periods.map((period) => (
                                    <TableRow key={period.id}>
                                        <TableCell className="border border-gray-300 flex gap-2">
                                            <Button onClick={() => setEditPeriod(period)}
                                                className="cursor-pointer"
                                            >
                                                <Eye />
                                            </Button>
                                            <Button variant="destructive" className="cursor-pointer"
                                                onClick={() => {
                                                    setDeletePeriod(period)
                                                    setDeleteDetail(`Đợt thu phí "${period.title}"`)
                                                }}
                                            >
                                                <Trash />
                                            </Button>
                                        </TableCell>
                                        <TableCell className="border border-gray-300">{period.id}</TableCell>
                                        <TableCell className="border border-gray-300">{period.title}</TableCell>
                                        <TableCell className="border border-gray-300">{period.invoiceCount}</TableCell>
                                        <TableCell className="border border-gray-300">{new Date(period.deadline).toLocaleString('vi-VN')}</TableCell>
                                        <TableCell className="border border-gray-300">{new Date(period.createdAt).toLocaleString('vi-VN')}</TableCell>
                                    </TableRow>
                                ))
                            }
                        </TableBody>
                    </Table>
                </>
            )}

            <Button onClick={() => setIsCreateDialogOpen(true)}>Tạo đợt mới</Button>

            <CreatePeriodDialog isOpen={isCreateDialogOpen} onClose={() => setIsCreateDialogOpen(false)} />

            <PeriodEditDialog key={editPeriod?.id} editPeriod={editPeriod} onClose={() => setEditPeriod(null)} />

            {deletePeriod &&
                <DeleteDialog deleteDetail={deleteDetail}
                    onClose={() => { setDeleteDetail(""); setDeletePeriod(null) }}
                    handleDelete={() => deletePeriodMutation.mutate(deletePeriod.id)}
                />
            }
        </Card>
    )
}
