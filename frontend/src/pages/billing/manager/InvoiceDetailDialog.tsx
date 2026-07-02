import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type InvoiceItemDto, type InvoiceDto, billingService } from "@/services/billingService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Args = {
    selectedInvoice: InvoiceDto | null;
    onClose: () => void;
};

export default function InvoiceDetailDialog({ selectedInvoice, onClose }: Args) {

    const [paidAt, setPaidAt] = useState("")
    const [invoiceItems, setInvoiceItems] = useState<InvoiceItemDto[]>([])

    useEffect(() => {
        const fetchInvoiceDetail = async () => {
            try {
                if (selectedInvoice) {
                    const data = await billingService.fetchInvoiceDetail(selectedInvoice.id)
                    setPaidAt(data.paidAt)
                    setInvoiceItems(data.items)
                }
            } catch (err) {
                console.log(err)
            }
        }
        fetchInvoiceDetail()
    }, [selectedInvoice])
    
    const queryClient = useQueryClient()
    const payOfflineMutation = useMutation({
        mutationFn: billingService.payOffline,
        onSuccess: (body) => {
            queryClient.invalidateQueries({queryKey: ["invoices"]})
            toast.success(body.message)
            onClose()
        },
        onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    })

    if (!selectedInvoice) return

    return (
        <Dialog open={Boolean(selectedInvoice)} onOpenChange={onClose}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Chi tiết hóa đơn (ID: {selectedInvoice.id})</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <label>Các khoản phí:</label>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="border border-gray-300">Loại</TableHead>
                            <TableHead className="border border-gray-300">Số lượng</TableHead>
                            <TableHead className="border border-gray-300 cursor-pointer">Số tiền</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoiceItems.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell className="border border-gray-300">{item.typeName}</TableCell>
                                <TableCell className="border border-gray-300">{item.quantity} {item.typeUnitName}</TableCell>
                                <TableCell className="border border-gray-300">{item.moneyAmount.toLocaleString()} đ</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className="grid grid-cols-2 gap-4">
                    <label>Thời điểm thanh toán:</label>
                    <p>{paidAt ? new Date(paidAt).toLocaleString() : "Chưa thanh toán"}</p>

                    <label>QR thanh toán online:</label>
                    <img src={selectedInvoice.qrLink} />
                    {/* <img src="https://qr.sepay.vn/img?bank=BIDV&acc=96247NFD9X&template=&amount=2000&des=INV0001" /> */}

                    <Button onClick={() => payOfflineMutation.mutate(selectedInvoice.id)}>
                        Thanh toán offline
                    </Button>
                </div>

            </DialogContent>
        </Dialog>
    );
}
