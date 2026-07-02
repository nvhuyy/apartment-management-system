import { useState } from "react";

import { Card, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { billingService, type InvoiceDto } from "@/services/billingService";
import { PaginationIndexes } from "@/components/ui/PaginationIndexes";
import { useQuery } from "@tanstack/react-query";
import { INVOICE_STATUS_UI } from "@/constants/invoice_status_ui";
import InvoiceDetailDialog from "./InvoiceDetailDialog";
import { useAuth } from "@/hooks/useAuth";


export default function InvoiceListCard() {

    const {currentUser} = useAuth()
    const [filterPeriod, setFilterPeriod] = useState("")
    // const [filterAptNumber, setFilterAptNumber] = useState("")
    const [filterStatus, setFilterStatus] = useState("ALL")
    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("5")
    const { data: invoicePage, isLoading, error } = useQuery({
        queryKey: ["invoices", currentUser?.username, pageIndex, pageSize],
        queryFn: () => billingService.fetchInvoicePageOfApt(currentUser!.username, pageIndex, Number(pageSize)),
        enabled: !!currentUser
    });
    const [selectedInvoice, setSelectedInvoice] = useState<InvoiceDto | null>(null)

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Danh sách các hóa đơn</CardHeader>

            {/* Filter */}
            <div className="flex flex-row gap-2">
                <Input value={filterPeriod} placeholder="Lọc theo tên đợt..."
                    onChange={(e) => setFilterPeriod(e.target.value)}
                />
                {/* <Input value={filterAptNumber} placeholder="Lọc theo mã căn hộ..."
                    onChange={(e) => setFilterAptNumber(e.target.value)}
                /> */}
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                        <SelectValue placeholder="Lọc theo trạng thái" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                        <SelectItem value="PAID">Đã thanh toán</SelectItem> {/* TODO: DRY */}
                        {/* <SelectItem value="PARTIALLY_PAID">Đã thanh toán một phần</SelectItem> */}
                        <SelectItem value="UNPAID">Chưa thanh toán</SelectItem>
                    </SelectContent>
                </Select>
                {/* <Button onClick={() => { setPageIndex(0); setRunHandlePaginate(true) }}>
                    Lọc
                </Button> */}
            </div>

            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    Có {invoicePage?.totalElements || 0} hóa đơn
                </p>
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
                                <TableHead className="border border-gray-300 w-50"></TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">ID</TableHead>
                                {/* <TableHead className="border border-gray-300 cursor-pointer"
                                >
                                    Mã căn hộ
                                </TableHead> */}
                                <TableHead className="border border-gray-300 cursor-pointer">
                                    Trạng thái
                                </TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Tên đợt</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Số tiền</TableHead>
                                {/* <TableHead className="border border-gray-300 cursor-pointer">Ghi chú</TableHead> */}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoicePage && invoicePage.content.length > 0 &&
                                invoicePage.content.filter(i => (filterStatus == "ALL" || i.status == filterStatus)
                                    && (i.periodTitle.includes(filterPeriod))
                                )
                                    .map((invoice) => (
                                        <TableRow key={invoice.id}>
                                            <TableCell className="border border-gray-300 flex gap-2">
                                                <Button className="cursor-pointer"
                                                    onClick={() => setSelectedInvoice(invoice)}
                                                >
                                                    Chi tiết
                                                </Button>
                                                {/* <Button variant="destructive" className="cursor-pointer">Xóa</Button> */}
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{invoice.id}</TableCell>
                                            {/* <TableCell className="border border-gray-300">{invoice.aptNumber}</TableCell> */}
                                            <TableCell className="border border-gray-300">
                                                <Badge className={INVOICE_STATUS_UI[invoice.status].color}>
                                                    {INVOICE_STATUS_UI[invoice.status].label}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{invoice.periodTitle}</TableCell>
                                            <TableCell className="border border-gray-300">{invoice.totalFee.toLocaleString("vi-VN")} đ</TableCell>
                                            {/* <TableCell className="border border-gray-300">{invoice.note}</TableCell> */}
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
                                <SelectItem value="3">3 hàng</SelectItem>
                                <SelectItem value="5">5 hàng</SelectItem>
                            </SelectContent>
                        </Select>

                        <PaginationIndexes currentPage={pageIndex}
                            totalPages={invoicePage?.totalPages || 1}
                            onPageChange={setPageIndex}
                        />
                    </div>
                </>
            )}

            <InvoiceDetailDialog selectedInvoice={selectedInvoice} onClose={() => setSelectedInvoice(null)}/>
        </Card>
    )
}
