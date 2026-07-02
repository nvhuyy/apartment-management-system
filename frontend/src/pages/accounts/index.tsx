import AccountListCard from "./AccountListCard";
import CreateAccountCard from "./CreateAccountCard";

export default function AccountsPage() {
    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <AccountListCard />
            </div>


            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-y-3">
                <CreateAccountCard />
            </div>
        </div>
    )
}