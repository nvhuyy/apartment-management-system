import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { announcementService } from "@/services/announcementService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

export default function CreateAnnouncementCard() {

    const [newTitle, setNewTitle] = useState("")
    const [newContent, setNewContent] = useState("")
    const [newImgs, setNewImgs] = useState<File[]>([])
    const queryClient = useQueryClient()
    const createAnnouncementMutation = useMutation({
        mutationFn: announcementService.createAnnouncement,
        onSuccess: (body) => {
            queryClient.invalidateQueries({ queryKey: ["announcements"] })
            clearAllInput()
            toast.success(body?.message);
        },
        onError: (err) => toast.error("Đã có lỗi xảy ra. " + err)
    })

    const clearAllInput = () => {
        setNewTitle("")
        setNewContent("")
        setNewImgs([])
    }

    return (
        <Card className="px-6">
            <CardHeader className="px-0 text-2xl font-bold">Tạo thông báo mới</CardHeader>

            <div className="flex flex-col gap-2">
                <label>Tiêu đề:</label>
                <Input value={newTitle} onChange={e => setNewTitle(e.target.value)} />

                <label>Mô tả:</label>
                <Textarea value={newContent} onChange={e => setNewContent(e.target.value)} />

                <label>Ảnh (có thể chọn nhiều):</label>
                <Input type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => {
                        if (e.target.files) {
                            setNewImgs(Array.from(e.target.files)); // Chuyển FileList thành Array
                        }
                    }}
                />

                <div className="grid grid-cols-3 gap-4">
                    {newImgs.map((img, index) => (
                        <div key={index} className="relative">
                            <img
                                src={URL.createObjectURL(img)}
                                alt=""
                                className="h-24 w-full object-cover rounded"
                            />
                            <p className="text-xs">{img.name}</p>
                        </div>
                    ))}
                </div>

                <Button className="cursor-pointer"
                    onClick={() => newTitle != ""
                        ? createAnnouncementMutation.mutate({
                            title: newTitle, content: newContent, imgs: newImgs
                        })
                        : toast.error("Thiếu thông tin cần thiết")
                    }
                >
                    Tạo
                </Button>
            </div>
        </Card>
    )
}
