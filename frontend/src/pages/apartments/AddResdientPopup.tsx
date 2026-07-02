import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apartmentService } from "@/services/apartmentService";
import { residentService } from "@/services/residentService";
import { useState } from "react";
import { Plus } from "lucide-react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type Args = {
    isOpen: boolean,
    onClose: () => void,
    aptNumber: string,
    tempUpdateResOfApt: () => void  // TODO: dùg tanstack
}

export function AddResidentPopup({ isOpen, onClose, aptNumber, tempUpdateResOfApt }: Args) {

    const [filterFullname, setFilterFullname] = useState("");
    const [filterResId, setFilterResId] = useState<string>("")
    const { data: residents } = useQuery({
        queryKey: ["residents"],
        queryFn: residentService.getAllResident
    })

    const queryClient = useQueryClient()
    const addResidentIntoAptMutation = useMutation({
        mutationFn: apartmentService.addResidentIntoApt,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["residents"] })
            queryClient.invalidateQueries({ queryKey: ["apt-groups"] })
            toast.success(body?.message);
            tempUpdateResOfApt()
        },
        onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    })

    if (!isOpen) return null;


    return (
        <Dialog open={!!isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thêm cư dân vào căn hộ {aptNumber}</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>

                <div className="flex flex-row gap-2">
                    <Input value={filterFullname} placeholder="Lọc theo họ tên"
                        onChange={(e) => setFilterFullname(e.target.value)}
                    />
                    <Input value={filterResId} placeholder="Lọc theo mã cư dân"
                        onChange={(e) => setFilterResId(e.target.value)}
                    />
                </div>

                <div className="border max-h-[300px] overflow-y-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300"></TableHead>
                                <TableHead className="border border-gray-300">ID</TableHead>
                                <TableHead className="border border-gray-300">Họ tên</TableHead>
                                <TableHead className="border border-gray-300">SĐT</TableHead>
                                <TableHead className="border border-gray-300">Mã căn hộ</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {residents && residents.filter(r => r.fullname.toLowerCase().includes(filterFullname.toLowerCase())
                                && String(r.id).includes(filterResId)
                            )
                                .map((resident) => (
                                    <TableRow key={resident.id}>
                                        <TableCell className="border border-gray-300">
                                            {resident.aptNumber !== aptNumber &&
                                                <Button className="cursor-pointer"
                                                    onClick={() => addResidentIntoAptMutation.mutate({
                                                        aptNumber,
                                                        residentId: resident.id
                                                    })}
                                                >
                                                    <Plus />
                                                </Button>
                                            }
                                        </TableCell>
                                        <TableCell className="border border-gray-300">{resident.id}</TableCell>
                                        <TableCell className="border border-gray-300">{resident.fullname}</TableCell>
                                        <TableCell className="border border-gray-300">{resident.phone}</TableCell>
                                        <TableCell className="border border-gray-300">{resident.aptNumber}</TableCell>
                                    </TableRow>
                                ))
                            }
                        </TableBody>
                    </Table>
                </div>
            </DialogContent>
        </Dialog>
    )
}
