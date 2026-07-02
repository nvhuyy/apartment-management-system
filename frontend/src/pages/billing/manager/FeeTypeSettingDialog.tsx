import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { billingService, type FeeType } from "@/services/billingService";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

type Args = {
    open: boolean;
    onClose: () => void;
};

const meteredFeeTypes = ["WATER", "ELECTRICITY"]

export default function FeeTypeSettingsDialog({ open, onClose }: Args) {

    const { data: feeTypes } = useQuery({
        queryKey: ["feeTypes"],
        queryFn: billingService.fetchFeeTypes
    })
    const [selectedType, setSelectedType] = useState<FeeType | null>(null)

    // const updateField = (
    //     index: number,
    //     field: keyof FeeType,
    //     value: string
    // ) => {
    //     const clone = [...fees];
    //     clone[index] = {
    //         ...clone[index],
    //         [field]: value
    //     };
    //     setFees(clone);
    // };

    // const handleSave = () => {
    //     console.log(fees);
    //     // gọi API lưu
    //     onClose();
    // };

    const clearAllInput = () => {
        setSelectedType(null)
    }

    return (
        <Dialog open={open} onOpenChange={() => { onClose(); clearAllInput() }}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Cài đặt các loại phí</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="flex gap-2 overflow-x-auto">
                    {feeTypes?.map(type => (
                        <Button key={type.id}
                            variant={selectedType?.id === type.id
                                ? "default"
                                : "outline"
                            }
                            onClick={() => setSelectedType(type)}
                        >
                            {type.displayName}
                        </Button>
                    ))}
                </div>

                {selectedType &&
                    <Card>
                        <CardContent className="px-4 grid grid-cols-2 gap-y-3 items-center">
                            <label>Tên hiển thị:</label>
                            <Input placeholder={selectedType.displayName} />

                            <label>Ngày cập nhật:</label>
                            <p>{new Date(selectedType?.updatedAt).toLocaleString("vi-VN")}</p>

                            <label>Đơn vị:</label>
                            <p>{selectedType.unitName}</p>

                            {!meteredFeeTypes.includes(selectedType.code)
                                ? <>
                                    <label>Đơn giá:</label>
                                    {/* <Input placeholder={selectedType.unitPrice} /> */}
                                </>
                                : <div className="col-span-2">
                                    <label>Bảng giá:</label>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="border border-gray-300"></TableHead>
                                            </TableRow>
                                        </TableHeader>
                                    </Table>
                                </div>

                            }

                            <Button>
                                Lưu thay đổi
                            </Button>
                        </CardContent>
                    </Card>
                }
            </DialogContent>
        </Dialog>
    );
}
