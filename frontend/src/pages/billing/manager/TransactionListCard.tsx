import { useState } from "react";

import { Card, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import { billingService, type TransactionDto } from "@/services/billingService";
import { PaginationIndexes } from "@/components/ui/PaginationIndexes";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { PAY_METHOD_UI } from "@/constants/pay_method_ui";
import TransactionDetailDialog from "./TransactionDetailDialog";


export default function TransactionListCard() {

    const [filterInvoiceId, setInvoiceId] = useState("")
    const [filterMethod, setFilterMethod] = useState("")
    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("5")
    const { data: transactionPage, isLoading, error } = useQuery({
        queryKey: ["transactions", pageIndex, pageSize],
        queryFn: () => billingService.fetchTransactionPage(pageIndex, Number(pageSize)),
        staleTime: 1
    });
    const [selectedTransaction, setSelectedTransaction] = useState<TransactionDto | null>(null)

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Thanh toán gần đây</CardHeader>

            {/* Filter */}
            <div className="flex flex-row gap-2">
                <Input value={filterInvoiceId} placeholder="Lọc theo mã hóa đơn..."
                    onChange={(e) => setInvoiceId(e.target.value)}
                />
                <Select value={filterMethod} onValueChange={setFilterMethod}>
                    <SelectTrigger>
                        <SelectValue placeholder="Lọc theo phương thức" />
                    </SelectTrigger>
                    <SelectContent side="bottom" position="popper">
                        <SelectItem value="ALL">Tất cả phương thức</SelectItem>
                        <SelectItem value="CASH">Tiền mặt</SelectItem> {/* đang bị RY */}
                        <SelectItem value="BANKING">Chuyển khoản</SelectItem>
                    </SelectContent>
                </Select>
                {/* <Button onClick={() => { setPageIndex(0); setRunHandlePaginate(true) }}>
                    Lọc
                </Button> */}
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
                                <TableHead className="border border-gray-300 w-10"></TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">ID hóa đơn</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Thời điểm</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Phương thức</TableHead>
                                <TableHead className="border border-gray-300 cursor-pointer">Số tiền</TableHead>
                                {/* <TableHead className="border border-gray-300 cursor-pointer">Nội dung CK</TableHead> */}
                                <TableHead className="border border-gray-300 cursor-pointer">Ghi chú</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactionPage &&
                                transactionPage.content.filter(transaction => (String(transaction.invoiceId).includes(filterInvoiceId))
                                    && (filterMethod == "ALL" || transaction.method.includes(filterMethod))
                                )
                                    .map((transaction) => (
                                        <TableRow key={transaction.id}>
                                            <TableCell className="border border-gray-300 flex gap-2">
                                                <Button className="cursor-pointer"
                                                    onClick={() => setSelectedTransaction(transaction)}
                                                >
                                                    Chi tiết
                                                </Button>
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{transaction.invoiceId}</TableCell>
                                            <TableCell className="border border-gray-300">{new Date(transaction.paidAt).toLocaleString("vi-VN")}</TableCell>
                                            <TableCell className="border border-gray-300">
                                                <Badge className={PAY_METHOD_UI[transaction.method].color}>
                                                    {PAY_METHOD_UI[transaction.method].label}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{transaction.moneyAmount.toLocaleString("vi-VN")}</TableCell>
                                            {/* <TableCell className="border border-gray-300">{transaction.senderContent}</TableCell> */}
                                            <TableCell className="border border-gray-300">{transaction.note}</TableCell>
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
                            totalPages={transactionPage?.totalPages || 1}
                            onPageChange={setPageIndex}
                        />
                    </div>
                </>
            )}

            <TransactionDetailDialog selectedTransaction={selectedTransaction} onClose={() => setSelectedTransaction(null)}/>
        </Card>
    )
}
