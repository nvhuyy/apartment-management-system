import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import { MultiSelect } from "@/components/ui/MultiSelect";
import { billingService } from "@/services/billingService";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

type Args = {
    isOpen: boolean,
    onClose: () => void
}

export default function CreatePeriodDialog({ isOpen, onClose }: Args) {

    const { data: feeTypes } = useQuery({
        queryKey: ["feeTypes"],
        queryFn: billingService.fetchFeeTypes
    })
    const [title, setTitle] = useState("")
    const [deadline, setDeadline] = useState("")
    const [selectedFeeTypes, setSelectedFeeTypes] = useState<string[]>([])
    // const [electricExcel, setEletricExcel] = useState<File | null>(null)
    // const [waterExcel, setWaterExcel] = useState<File | null>(null)
    const [files, setFiles] = useState<File[]>([])
    const queryClient = useQueryClient();
    const createPeriodMutation = useMutation({
        mutationFn: billingService.createNewPeriod,
        onSuccess: (body) => {
            queryClient.invalidateQueries({
                queryKey: ["billing-periods"]
            });
            toast.success(body.message)
            clearAllInput();
            onClose();
        },
        onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    });

    const clearAllInput = () => {
        setTitle("")
        setDeadline("")
        setSelectedFeeTypes([])
        setFiles([])
        // setEletricExcel(null)
        // setWaterExcel(null)
    }

    const handleCreatePeriod = () => {
        if(!title || !deadline) {
            toast.error("Thiếu thông tin cần thiết")
            return
        }

        createPeriodMutation.mutate({
            title,
            deadline,
            // feeTypes: selectedFeeTypes,
            files: files
            // electricExcel: electricExcel,
            // waterExcel
        });
    };

    const getDisplayNameFromCode = (code: string) =>
        feeTypes?.filter(type => type.code == code)
            .at(0)?.displayName

    const getUnitNameFromCode = (code: string) =>
        feeTypes?.filter(type => type.code == code)
            .at(0)?.unitName

    return (
        <Dialog open={!!isOpen} onOpenChange={() => { onClose(); clearAllInput() }}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Tạo đợt thu phí mới</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="grid grid-cols-2 gap-y-3 items-center">
                    <label className="text-muted-foreground">Tên đợt:</label>
                    <Input value={title} onChange={e => setTitle(e.target.value)} />

                    <label className="text-muted-foreground">Hạn thanh toán:</label>
                    <Input value={deadline} type="datetime-local" onChange={e => setDeadline(e.target.value)} />
                </div>

                <label className="text-muted-foreground">Các loại phí:</label>
                {feeTypes &&
                    <MultiSelect selected={selectedFeeTypes} onChange={setSelectedFeeTypes}
                        options={feeTypes.map(t => ({ label: t.displayName, value: t.code }))}
                    />
                }

                {selectedFeeTypes.map(selectedFeeType =>
                    <div className="flex flex-col" key={selectedFeeType}>
                        <label className="text-muted-foreground">
                            DS số {getUnitNameFromCode(selectedFeeType)} ({`Tên file phải là "${getDisplayNameFromCode(selectedFeeType)}.xlsx"`}):
                        </label>

                        <Input type="file" accept=".xlsx"
                            onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    const newFile = e.target.files[0];
                                    if (newFile.name === `${getDisplayNameFromCode(selectedFeeType)}.xlsx`)
                                        setFiles(prev => {
                                            // Kiểm tra xem trong mảng đã có file nào trùng tên chưa
                                            const isExisted = prev.some(file => file.name === newFile.name);
                                            if (isExisted) {
                                                toast.error("File này đã được chọn rồi!");
                                                return prev; // Trả về mảng cũ, không thêm mới
                                            }
                                            return [...prev, newFile];
                                        });
                                    else {
                                        toast.error("Tên file không phù hợp")
                                        e.target.value = ""; // Reset input
                                    }
                                }
                            }}
                        />
                    </div>
                )}


                {/* {selectedFeeTypes.includes("WATER") &&
                        <>
                            <label>DS số nước</label>
                            <Input type="file"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setWaterExcel(e.target.files[0])
                                    }
                                }}
                            />
                        </>
                    } */}
                <Button onClick={handleCreatePeriod}>Tạo</Button>
            </DialogContent>
        </Dialog>
    )
}
