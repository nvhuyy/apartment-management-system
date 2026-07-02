import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { billingService, type BillingPeriodDto } from "@/services/billingService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

type Args = {
    editPeriod: BillingPeriodDto | null,
    onClose: () => void
}

export default function PeriodEditDialog({ editPeriod, onClose }: Args) {

    const [editedTitle, setEditedTitle] = useState(editPeriod?.title)
    const [editedDeadline, setEditedDeadline] = useState(editPeriod?.deadline)
    const queryClient = useQueryClient()
    const editPeriodMutation = useMutation({
        mutationFn: billingService.editPeriod,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["billing-periods"] })
            toast.success(body?.message);
            onClose()
        },
        onError: (err) => {
            toast.error("Đã có lỗi xảy ra. " + err);
        }
    })
    const generateInvoicesMutation = useMutation({
        mutationFn: billingService.generateInvoices,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["billing-periods"] })
            queryClient.invalidateQueries({ queryKey: ["invoices"] })
            toast.success(body?.message);
        },
        onError: (err) => {
            toast.error("Đã có lỗi xảy ra. " + err);
        }
    })

    if (!editPeriod) return null;

    const extractFileName = (fileKey: string) => fileKey.split("/").pop() ?? "";

    return (
        <Dialog open={!!editPeriod} onOpenChange={onClose}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Chi tiết đợt thu phí</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 items-center">
                    <label>ID:</label>
                    <p>{editPeriod.id}</p>

                    <label>Tên đợt:</label>
                    <Input value={editedTitle} onChange={e => setEditedTitle(e.target.value)} />

                    <label>Hạn thanh toán:</label>
                    <Input value={editedDeadline?.slice(0, 16)} type="datetime-local" onChange={e => setEditedDeadline(e.target.value)} />
                    {/* Spring Boot có thể tự ngầm parse datetime-local thành LocalDateTime, phần giây mặc định là 0 */}

                    <label>Số lần thông báo:</label>
                    <p>{editPeriod.notifyCount}</p>

                    <label>Dữ liệu thu phí:</label>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300">Loại phí</TableHead>
                                <TableHead className="border border-gray-300">File</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {editPeriod.feeExcels && editPeriod.feeExcels.map((excel) => (
                                <TableRow key={excel.fileKey}>
                                    <TableCell className="border border-gray-300">{excel.feeType}</TableCell>
                                    <TableCell className="border border-gray-300">
                                        {extractFileName(excel.fileKey)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Button onClick={() => editPeriodMutation.mutate({
                        id: editPeriod.id,
                        title: editedTitle,
                        deadline: editedDeadline
                    })}>
                        Lưu
                    </Button>

                    <Button onClick={() => generateInvoicesMutation.mutate(editPeriod.id)}>
                        Sinh hóa đơn
                    </Button>

                    <Button>Gửi thông báo</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
