import type { RequestInListDto } from "@/services/maintenanceService"
import { useState } from "react"
import { ReqListCard } from "./ReqListCard"
import { ExpandableCard } from "@/components/ExpandableCard"
import { ReqDetail } from "../manager/ReqDetail"
import StatusUpdateDialog from "./StatusUpdateDialog"
import { Button } from "@/components/ui/button"

export default function TechnicianMaintenancePage() {
    const [selectedReq, setSelectedReq] = useState<RequestInListDto | null>(null)
    const [openUpdateDialog, setOpenUpdateDialog] = useState(false)

    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <ReqListCard setSelectedReq={setSelectedReq} />
            </div>

            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-2">

                {selectedReq &&
                    <ExpandableCard title="Chi tiết yêu cầu">
                        <ReqDetail selectedReq={selectedReq} />

                        <Button onClick={() => setOpenUpdateDialog(true)}>Cập nhật</Button>
                        <StatusUpdateDialog isOpen={openUpdateDialog} onClose={() => setOpenUpdateDialog(false)}
                            selectedReq={selectedReq}
                        />
                    </ExpandableCard>
                }
            </div>

        </div>
    )
}