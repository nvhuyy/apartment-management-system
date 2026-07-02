import { CreateRequestCard } from "./CreateRequestCard";
import { ReqListCard } from "./ReqListCard";

export default function ResidentMaintenancePage() {
    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <ReqListCard />
            </div>

            {/* RIGHT */}
            <div className="col-span-2">
                <CreateRequestCard />

            </div>
        </div>
    )
}
