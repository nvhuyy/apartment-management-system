import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Announcement } from "@/services/announcementService"
import { useState } from "react";

type Args = {
    selectedAnnouncement: Announcement | null,
    onClose: () => void
}

export default function AnnouncementDetailDialog({ selectedAnnouncement, onClose }: Args) {

    const [editedTitle, setEditedTitle] = useState(selectedAnnouncement?.title)
    const [editedContent, setEditedContent] = useState(selectedAnnouncement?.content)

    if (!selectedAnnouncement) return null

    return (
        <Dialog open={!!selectedAnnouncement} onOpenChange={onClose}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Chi tiết thông báo</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <label>Tiêu đề</label>
                <Input value={editedTitle}
                    onChange={e => setEditedTitle(e.target.value)}
                />

                <label>Mô tả:</label>
                <Textarea value={editedContent}
                    onChange={e => setEditedContent(e.target.value)}
                />

                <label>Ảnh:</label>

                <div className="grid grid-cols-2 gap-2">
                    <Button>Lưu</Button>
                    <Button>Gửi thông báo</Button>
                </div>

            </DialogContent>
        </Dialog>
    );
}