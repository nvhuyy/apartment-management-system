import { apartmentService, type Resident } from "@/services/apartmentService";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronRight, Trash } from "lucide-react"
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AddResidentPopup } from "./AddResdientPopup";
import EditAptDialog from "./EditAptDialog";
import { useQuery, useQueryClient } from "@tanstack/react-query";

interface Args {
    number: string;
}

const mapVieStatus: Record<string, string> = {
    VACANT: "Trống",
    RENTED: "Đang thuê",
    SOLD: "Đã bán",
    MAINTENANCE: "Đang bảo trì",
};

export const ChosenAptCard = ({ number }: Args) => {

    const [isExpand, setIsExpand] = useState(true);
    const [deleteResident, setDeleteResident] = useState<Resident | null>(null)
    const [isAddResidentPopupOpen, setIsAddResidentPopupOpen] = useState(false)
    const [openEditDialog, setOpenEditDialog] = useState(false)
    const queryClient = useQueryClient()
    const { data: chosenApt } = useQuery({
        queryKey: ["chosen-apt-detail", number],
        queryFn: () => apartmentService.getAptDetail(number),
        enabled: !!number  // ko chạy queryFn khi number=""
    })
    // const [deleteDetail, setDeleteDetail] = useState("")
    // const deleteAptMutation = useMutation({
    //     mutationFn: apartmentService.deleteApt,
    //     onSuccess: (body) => {
    //         queryClient.invalidateQueries({ queryKey: ["apt-groups"] })
    //         queryClient.invalidateQueries({ queryKey: ["chosen-apt-detail"] })
    //         toast.success(body.message)
    //     },
    //     onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    // })

    if (!number || !chosenApt) return null;

    const confirmRemoveResident = async () => {
        if (!deleteResident) return;
        const data = await apartmentService.removeResidentFromApt(number, deleteResident.id)
        console.log(data.message)
        setDeleteResident(null)

        queryClient.invalidateQueries({ queryKey: ["chosen-apt-detail"] })
        queryClient.invalidateQueries({ queryKey: ["apt-groups"] })
        queryClient.invalidateQueries({ queryKey: ["residents"] })
    }

    return (
        <>
            <Card>
                <CardHeader
                    className="flex flex-row items-center cursor-pointer"
                    onClick={() => setIsExpand(!isExpand)}
                >
                    <ChevronRight
                        className={cn(
                            "transition-transform duration-200",
                            isExpand && "rotate-90"
                        )}
                    />
                    <span className="text-xl font-bold">Thông tin chi tiết căn hộ {number}</span>
                </CardHeader>

                {chosenApt && isExpand && (
                    <div className="mx-6 flex flex-col gap-y-2">
                        <div className="grid grid-cols-2 items-center text-base">
                            <label>Tầng:</label>
                            {/* <div>{aptDetail.floor}</div> */}
                            <div>{chosenApt.floor}</div>
                            <label>Diện tích:</label>
                            <div>{chosenApt.area} m²</div>
                            <label>Trạng thái:</label>
                            <div>{mapVieStatus[chosenApt.status]}</div>
                            <label>Số người:</label>
                            <div>{chosenApt.residents.length}</div>
                        </div>

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="border border-gray-300">Mã cư dân</TableHead>
                                    <TableHead className="border border-gray-300">Họ tên</TableHead>
                                    <TableHead className="border border-gray-300">SĐT</TableHead>
                                    <TableHead className="border border-gray-300"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {chosenApt.residents
                                    .map((resident) => (
                                        <TableRow key={resident.id}>
                                            <TableCell className="border border-gray-300">{resident.id}</TableCell>
                                            <TableCell className="border border-gray-300">{resident.fullname}</TableCell>
                                            <TableCell className="border border-gray-300">{resident.phone}</TableCell>
                                            <TableCell className="border border-gray-300">
                                                <Button variant="destructive" className="cursor-pointer"
                                                    onClick={() => setDeleteResident(resident)}
                                                >
                                                    <Trash />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                }
                            </TableBody>
                        </Table>

                        <div className="grid grid-cols-2 gap-4">
                            <Button className="cursor-pointer" onClick={() => setIsAddResidentPopupOpen(true)}>
                                Gán cư dân mới
                            </Button>

                            <Button onClick={() => setOpenEditDialog(true)}>
                                Sửa thông tin căn hộ
                            </Button>

                            {/* <Button variant="destructive"
                                onClick={() => setDeleteDetail(`Căn hộ ${number}`)}
                            >
                                Xóa căn hộ
                            </Button> */}
                        </div>
                    </div>
                )}
            </Card>

            {/* Pop up xóa dân khỏi căn hộ */}
            <Dialog open={!!deleteResident} onOpenChange={() => setDeleteResident(null)}>
                <DialogContent className="p-6">
                    <DialogHeader>
                        <DialogTitle>Xác nhận xóa</DialogTitle>
                    </DialogHeader>
                    <DialogDescription></DialogDescription>
                    {deleteResident &&
                        <div className="space-y-2">
                            <p>Bạn có chắc muốn xóa cư dân sau khỏi căn hộ {number}?</p>
                            <p>• <strong>{deleteResident.fullname}</strong> - {deleteResident.id}</p>

                            <div className="flex gap-2">
                                <Button variant="outline" onClick={() => setDeleteResident(null)}>Hủy</Button>
                                <Button variant="destructive" onClick={() => confirmRemoveResident()}>Xóa</Button>
                            </div>
                        </div>
                    }
                </DialogContent>
            </Dialog>

            <AddResidentPopup isOpen={isAddResidentPopupOpen} onClose={() => setIsAddResidentPopupOpen(false)}
                aptNumber={number}
                tempUpdateResOfApt={() => {
                    queryClient.invalidateQueries({ queryKey: ["chosen-apt-detail"] })
                }}
            />

            <EditAptDialog key={`${chosenApt?.floor}-${chosenApt?.area}-${chosenApt?.status}`}
                aptNumber={number}
                open={openEditDialog}
                onClose={() => setOpenEditDialog(false)}
            />

            {/* <DeleteDialog deleteDetail={deleteDetail}
                handleDelete={() => deleteAptMutation.mutate(number)}
                onClose={() => setDeleteDetail("")}
            /> */}
        </>
    );
};
