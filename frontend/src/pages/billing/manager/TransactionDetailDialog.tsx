import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { TransactionDto } from "@/services/billingService";
import { useState } from "react";

type Args = {
    onClose: () => void,
    selectedTransaction: TransactionDto | null
}

export default function TransactionDetailDialog({selectedTransaction, onClose}: Args) {

    const [newNote, setNewNote] = useState("")

    if(!selectedTransaction) return

    return (
        <Dialog open={Boolean(selectedTransaction)} onOpenChange={onClose}>
            <DialogContent className="p-6 max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Chi tiết giao dịch</DialogTitle>
                </DialogHeader>
                <DialogDescription />

                <div className="grid grid-cols-2 gap-4 items-center">
                    <label>ID giao dịch:</label>
                    <p>{selectedTransaction.id}</p>

                    <label>Chú thích:</label>
                    <Input value={newNote} onChange={e => setNewNote(e.target.value)} 
                        placeholder={selectedTransaction.note}
                    />
                </div>
            </DialogContent>
        </Dialog>
    )
}