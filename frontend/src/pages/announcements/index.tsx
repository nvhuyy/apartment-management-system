import AnnouncementListCard from "./AnnouncementListCard";
import CreateAnnouncementCard from "./CreateAnnouncementCard";

export default function AnnouncementsPage() {

    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <AnnouncementListCard/>
            </div>


            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-y-3">
                <CreateAnnouncementCard/>
            </div>
        </div>
    )
}
