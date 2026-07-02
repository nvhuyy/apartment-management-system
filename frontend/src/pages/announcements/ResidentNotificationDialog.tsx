import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { announcementService } from "@/services/announcementService";
import { useQuery } from "@tanstack/react-query";

type Args = {
    open: boolean,
    onClose: () => void
}

export default function ResidentNotificationDialog({ open, onClose }: Args) {

    const { data: notifications, isLoading, error } = useQuery({
        queryKey: ["announcements"],
        queryFn: () => announcementService.getAnnouncementPage(0, 10)
    })

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thông báo</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>

                {isLoading ? (
                    <p>Đang tải...</p>
                ) : error ? (
                    <p>Lỗi</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="border border-gray-300">Tiêu đề</TableHead>
                                <TableHead className="border border-gray-300">Thời điểm nhận</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {notifications?.content.map((noti, index) => (
                                <TableRow key={index}>
                                    <TableCell className="border border-gray-300">{noti.title}</TableCell>
                                    <TableCell className="border border-gray-300">{new Date(noti.publishedAt).toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </DialogContent>
        </Dialog>
    )
}