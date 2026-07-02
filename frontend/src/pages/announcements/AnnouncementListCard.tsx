import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PaginationIndexes } from "@/components/ui/PaginationIndexes";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { announcementService, type Announcement } from "@/services/announcementService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash } from "lucide-react";
import { useState } from "react";
import AnnouncementDetailDialog from "./AnnouncementDetailDialog";
import DeleteDialog from "@/components/DeleteDialog";
import { toast } from "sonner";

export default function AnnouncementListCard() {

    const [pageIndex, setPageIndex] = useState(0)
    const [pageSize, setPageSize] = useState("6")
    const { data: announcementPage, isLoading, error } = useQuery({
        queryKey: ["announcements", pageIndex, pageSize],
        queryFn: () => announcementService.getAnnouncementPage(pageIndex, Number(pageSize))
    });
    const [filterTitle, setFilterTitle] = useState("")
    const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)
    const [deleteAnnouncement, setDeleteAnnouncement] = useState<Announcement | null>(null)
    const [deleteDetail, setDeleteDetail] = useState("")

    const queryClient = useQueryClient()
    const deleteAnnouncementMutation = useMutation({
        mutationFn: announcementService.deleteAnnouncement,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["announcements"] })
            toast.success(body?.message);
        },
        onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    })

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Danh sách các thông báo</CardHeader>

            <div className="flex flex-row gap-2">
                <Input value={filterTitle} placeholder="Lọc theo tiêu đề..."
                    onChange={(e) => setFilterTitle(e.target.value)}
                />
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
                                <TableHead className="border border-gray-300 w-30"></TableHead>
                                <TableHead className="border border-gray-300">Tiêu đề</TableHead>
                                <TableHead className="border border-gray-300">Thời điểm tạo</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {announcementPage && announcementPage.content.length > 0 &&
                                announcementPage.content.filter(a => a.title.includes(filterTitle))
                                    .map((announcement) => (
                                        <TableRow key={announcement.id}>
                                            <TableCell className="border border-gray-300 flex gap-2">
                                                <Button className="cursor-pointer"
                                                    onClick={() => setSelectedAnnouncement(announcement)}
                                                >
                                                    Chi tiết
                                                </Button>
                                                <Button variant="destructive" className="cursor-pointer"
                                                    onClick={() => {
                                                        setDeleteDetail(`Thông báo "${announcement.title}"`)
                                                        setDeleteAnnouncement(announcement)
                                                    }}
                                                >
                                                    <Trash />
                                                </Button>
                                            </TableCell>
                                            <TableCell className="border border-gray-300">{announcement.title}</TableCell>
                                            <TableCell className="border border-gray-300">{new Date(announcement.publishedAt).toLocaleString()}</TableCell>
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
                                <SelectItem value="4">4 hàng</SelectItem>
                                <SelectItem value="6">6 hàng</SelectItem>
                            </SelectContent>
                        </Select>

                        <PaginationIndexes currentPage={pageIndex}
                            totalPages={announcementPage?.totalPages || 1}
                            onPageChange={setPageIndex}
                        />
                    </div>
                </>
            )}

            <AnnouncementDetailDialog key={selectedAnnouncement?.id}
                selectedAnnouncement={selectedAnnouncement}
                onClose={() => setSelectedAnnouncement(null)}
            />

            {deleteAnnouncement &&
                <DeleteDialog deleteDetail={deleteDetail}
                    onClose={() => { setDeleteAnnouncement(null); setDeleteDetail("") }}
                    handleDelete={() => deleteAnnouncementMutation.mutate(deleteAnnouncement.id)}
                />
            }

        </Card>
    )
}
