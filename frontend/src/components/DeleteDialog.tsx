import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

type Args = {
    deleteDetail: string,
    handleDelete: () => void,
    onClose: () => void
}

export default function DeleteDialog({ deleteDetail, handleDelete, onClose }: Args) {

    return (
        <Dialog open={!!deleteDetail} onOpenChange={onClose}>
            <DialogContent className="p-6">
                <DialogHeader>
                    <DialogTitle>Xác nhận xóa</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>

                <div className="space-y-2">
                    <p>Bạn có chắc chắn muốn xóa:</p>
                    <p><strong>{deleteDetail}</strong></p>

                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => onClose()}>Hủy</Button>
                        <Button variant="destructive"
                            onClick={() => { handleDelete(); onClose() }}
                        >
                            Xóa
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
