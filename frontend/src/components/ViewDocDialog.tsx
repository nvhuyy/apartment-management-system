import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"
import { Loader2 } from "lucide-react"
import { Card } from "./ui/card"

type Args = {
    isOpen: boolean
    fileBlob: Blob,
    onClose: () => void
}

export function ViewDocDialog({ isOpen, fileBlob, onClose }: Args) {
    const [loading, setLoading] = useState(false)
    const [fileUrl, setFileUrl] = useState<string | null>(null)
    const [fileType, setFileType] = useState<"image" | "pdf" | "unknown">("unknown")

    useEffect(() => {
        try {
            const url = URL.createObjectURL(fileBlob)   // tạo đường dẫn đến file đang lưu ở ram của browser
            setFileUrl(url)
            const contentType = fileBlob.type
            if (contentType.startsWith("image/")) {
                setFileType("image")
            } else if (contentType === "application/pdf") {
                setFileType("pdf")
            } else {  // "excel",...
                setFileType("unknown")
            }
            return () => {
                if (url) URL.revokeObjectURL(url)   // tránh leak memory
            }
        } catch (err) {
            console.error("Lỗi hiển thị file.", err)
        } finally {
            setLoading(false)
        }
    }, [fileBlob])

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-screen-2xl">
                <DialogHeader>
                    <DialogTitle>Xem tài liệu</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>

                <Card className="p-4 flex items-center justify-center">
                    {loading && (
                        <Loader2 className="animate-spin w-6 h-6" />
                    )}

                    {!loading && fileUrl && fileType === "image" && (
                        <img
                            src={fileUrl}
                            className="h-[550px] object-contain rounded-lg"
                        />
                    )}

                    {!loading && fileUrl && fileType === "pdf" && (
                        <iframe
                            src={fileUrl}
                            className="w-full h-[550px] rounded-lg"
                        />
                    )}

                    {!loading && fileType === "unknown" && (
                        <a
                            href={fileUrl ?? "#"}
                            download
                            className="text-blue-500 underline"
                        >
                            Tải file
                        </a>
                    )}
                </Card>
            </DialogContent>
        </Dialog>
    )
}