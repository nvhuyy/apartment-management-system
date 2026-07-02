import { ExpandableCard } from "@/components/ExpandableCard";
import { ReqListCard } from "./ReqListCard";
import { ReqDetail } from "./ReqDetail";
import { useState } from "react";
import { Charts } from "./Charts";
import type { RequestInListDto } from "@/services/maintenanceService";
import { Button } from "@/components/ui/button";
import { TechnicianAssignDialog } from "./TechnicianAssignDialog";

export default function ManagerMaintenancePage() {

    const [selectedReq, setSelectedReq] = useState<RequestInListDto | null>(null)
    const [isTechnicianAssignOpen, setIsTechnicianAssignOpen] = useState(false)

    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <ReqListCard setSelectedReq={setSelectedReq} />
            </div>

            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-2">
                <ExpandableCard title="Thống kê">
                    <Charts />
                </ExpandableCard>

                {selectedReq &&
                    <ExpandableCard title="Chi tiết yêu cầu">
                        <ReqDetail key={selectedReq.id} selectedReq={selectedReq} />

                        <Button onClick={() => setIsTechnicianAssignOpen(true)}>Phân công kỹ thuật viên</Button>

                        <Button className="ml-2">Sửa</Button>

                        <TechnicianAssignDialog isOpen={isTechnicianAssignOpen} onClose={() => setIsTechnicianAssignOpen(false)}
                            repairRequest={selectedReq}
                        />
                    </ExpandableCard>
                }
            </div>
        </div>
    )
}
