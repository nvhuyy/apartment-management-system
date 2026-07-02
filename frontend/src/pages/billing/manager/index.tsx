// import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ExpandableCard } from "@/components/ExpandableCard";

import InvoiceListCard from "./InvoiceListCard";
import TransactionListCard from "./TransactionListCard";
import PeriodListCard from "./PeriodListCard";
// import FeeTypeSettingsDialog from "./FeeTypeSettingDialog";

import BillingCharts from "./BillingCharts";

export default function ManagerBillingPage() {

    // const [openFeeSettingDialog, setOpenFeeSettingDialog] = useState(false);

    // const handleExportTemplate = async (type: "ELECTRICITY" | "WATER") => { // TODO: chỉ template
    //     try {
    //         const blob = await billingService.exportMetersTemplate(type);

    //         const url = URL.createObjectURL(blob);

    //         const link = document.createElement("a");
    //         link.href = url;
    //         link.download =
    //             type === "ELECTRICITY"
    //                 ? "mau-cong-to-dien.xlsx"
    //                 : "mau-cong-to-nuoc.xlsx";

    //         document.body.appendChild(link);
    //         link.click();
    //         link.remove();

    //         URL.revokeObjectURL(url);
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3 flex flex-col gap-4">
                <InvoiceListCard />
                <TransactionListCard />
            </div>

            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-4">
                <ExpandableCard title="Thống kê">
                    <BillingCharts />
                </ExpandableCard>

                <ExpandableCard title="Thao tác">
                    <div className="grid grid-cols-2 gap-4">
                        {/* <Button className="cursor-pointer" onClick={() => setOpenFeeSettingDialog(true)}>
                            Cài đặt các loại phí
                        </Button>
                        <FeeTypeSettingsDialog open={openFeeSettingDialog} onClose={() => setOpenFeeSettingDialog(false)} /> */}

                        <Button className="cursor-pointer">
                            Xuất mẫu Excel để ghi lượng tiêu thụ
                        </Button>
                        {/* <DropdownMenu> 
                            <DropdownMenuTrigger asChild>
                                <Button className="cursor-pointer">
                                    Xuất mẫu Excel để ghi lượng tiêu thụ
                                </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="start">
                                {feeTypes?.map(type =>
                                    <DropdownMenuItem
                                        className="cursor-pointer"
                                        onClick={() =>
                                            handleExportTemplate("ELECTRICITY")
                                        }
                                    >
                                        {type.displayName}
                                    </DropdownMenuItem>
                                )}

                            </DropdownMenuContent>
                        </DropdownMenu> */}
                    </div>
                </ExpandableCard>

                <PeriodListCard />
            </div>
        </div>
    )
}
