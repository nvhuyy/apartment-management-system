import { ExpandableCard } from "@/components/ExpandableCard"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Resident } from "@/services/apartmentService"
import { AddDocPopup } from "./AddDocPopup"
import { useEffect, useState } from "react"
import { residentService, type DocumentDto } from "@/services/residentService"
import { Trash, FileSearch } from "lucide-react"
import { ViewDocDialog } from "@/components/ViewDocDialog"

type Args = {
    resident: Resident
}

export function DocsCard({ resident }: Args) {
    const [isAddDocOpen, setIsAddDocOpen] = useState(false)
    const [docs, setDocs] = useState<DocumentDto[]>([])
    const [fileBlobToView, setFileBlobToView] = useState<Blob | null>(null)
    const [isViewDocOpen, setIsViewDocOpen] = useState(false)

    useEffect(() => {
        if (resident && !isAddDocOpen) {
            const fetchDocs = async () => {
                try {
                    const list = await residentService.getDocs(resident.id)
                    console.log(list)
                    setDocs(list)
                } catch (err) {
                    if (err instanceof Error)
                        console.log(err.message)
                }
            }
            fetchDocs()
        }
    }, [resident, isAddDocOpen])

    const viewDoc = async (id: number) => {
        try {
            const blob = await residentService.viewDoc(id)
            console.log("axios: ", blob.type)
            setFileBlobToView(blob)
            setIsViewDocOpen(true)
        } catch (err) {
            if (err instanceof Error)
                console.log(err.message)
        }
    }

    return (
        <>
            <ExpandableCard title={`Giấy tờ của ${resident.fullname} (mã cư dân: ${resident.id})`}>
                <Button onClick={() => setIsAddDocOpen(true)}
                    className="cursor-pointer mb-3"
                >
                    Thêm giấy tờ
                </Button>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="border border-gray-300 w-30"></TableHead>
                            <TableHead className="border border-gray-300">Tên file</TableHead>
                            <TableHead className="border border-gray-300">Loại</TableHead>
                            {/* <TableHead className="border border-gray-300">Duyệt?</TableHead> */}
                            <TableHead className="border border-gray-300">Thời điểm tải lên</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {docs.length > 0 && docs.map((doc) => (
                            <TableRow key={doc.id}>
                                <TableCell className="border border-gray-300 flex gap-2">
                                    {/* <Button variant="outline">
                                        <Check/>
                                    </Button> */}
                                    <Button variant="outline" className="cursor-pointer"
                                        onClick={() => viewDoc(doc.id)}
                                    >
                                        <FileSearch />
                                    </Button>
                                    <Button variant="destructive" className="cursor-pointer">
                                        <Trash />
                                    </Button>
                                </TableCell>
                                <TableCell className="border border-gray-300">{doc.fileName}</TableCell>
                                <TableCell className="border border-gray-300">{doc.type}</TableCell>
                                {/* <TableCell className="border border-gray-300">{doc.verified ? "Đã duyệt" : "Chưa duyệt"}</TableCell> */}
                                <TableCell className="border border-gray-300">{new Date(doc.uploadedAt).toLocaleString('vi-VN')}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ExpandableCard>

            <AddDocPopup isOpen={isAddDocOpen} onClose={() => setIsAddDocOpen(false)} resident={resident} />

            {fileBlobToView &&
                <ViewDocDialog isOpen={isViewDocOpen} fileBlob={fileBlobToView}
                    onClose={() => {setIsViewDocOpen(false); setFileBlobToView(null)}}
                />
            }
        </>
    )
}
