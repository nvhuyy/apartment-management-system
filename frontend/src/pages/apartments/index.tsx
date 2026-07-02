import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { apartmentService } from "@/services/apartmentService";
import { StatisticCard } from "./StatisticCard";
import { Card, CardHeader } from "@/components/ui/card";
import { ChosenAptCard } from "./ChosenAptCard";
import { Charts } from "./Charts";
import { useFloorNumbers } from "@/hooks/useFloorNumbers";
import { APT_STATUS_UI } from "@/constants/apt_status_ui";
import { useQuery } from "@tanstack/react-query";


export default function ApartmentsPage() {
    // const [aptGroups, setAptGroups] = useState<GroupByFloor[]>([]);
    const { data: aptGroups } = useQuery({
        queryKey: ["apt-groups"],
        queryFn: apartmentService.getGroupsByFloor
    })
    const [filterStatus, setFilterStatus] = useState("");
    const [filterFloor, setFilterFloor] = useState("");
    const floorNumbers = useFloorNumbers();
    const [chosenAptNumber, setChosenAptNumber] = useState<string>("")
    const [collapseStatInterrupt, setCollapseStatInterrupt] = useState(false)

    // useEffect(() => {
    //     const fetchFloors = async () => {
    //         const data = await apartmentService.getGroupsByFloor();
    //         console.log("Ds apt groups", data)
    //         setAptGroups(data)
    //     }
    //     fetchFloors()
    // }, [])


    return (
        <div className="p-4 grid grid-cols-5 gap-3">
            {/* LEFT */}
            <div className="col-span-3">
                <Card className="px-6">
                    <CardHeader className="px-0 text-2xl font-bold">Danh sách các căn hộ</CardHeader>

                    {/* Filter */}
                    <div className="flex flex-row gap-2">
                        <Select value={filterFloor} onValueChange={setFilterFloor}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Chọn tầng" />
                            </SelectTrigger>
                            <SelectContent side="bottom" position="popper">
                                <SelectItem value="ALL">Tất cả tầng</SelectItem>

                                {floorNumbers.map((floor) => (
                                    // value của SelectItem phải là string
                                    <SelectItem key={floor} value={String(floor)}>
                                        Tầng {floor}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={filterStatus} onValueChange={setFilterStatus} >
                            <SelectTrigger className='w-full'>
                                <SelectValue placeholder="Chọn trạng thái" />
                            </SelectTrigger>
                            <SelectContent side="bottom" position="popper">
                                <SelectItem value="ALL">Tất cả trạng thái</SelectItem>
                                <SelectItem value="VACANT">Trống</SelectItem>
                                <SelectItem value="RENTED">Đang thuê</SelectItem>
                                <SelectItem value="SOLD">Đã bán</SelectItem>
                                <SelectItem value="MAINTENANCE">Đang bảo trì</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Legend */}
                    <div className="flex flex-wrap gap-4 items-center justify-end text-sm">
                        {Object.entries(APT_STATUS_UI).map(([status, ui]) => (
                            <div key={status} className="flex items-center gap-1">
                                <div className={`w-3 h-3 rounded ${ui.color}`} />
                                <span>{ui.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Các section */}
                    <div className="flex flex-col gap-y-6">
                        {aptGroups && aptGroups.filter((group) => filterFloor == "ALL" ? true : String(group.floor).includes(filterFloor))
                            .map((group) => (
                                <div key={group.floor}>
                                    <hr />
                                    <h3 className="mb-2 text-base">Tầng {group.floor}</h3>
                                    <div className="grid grid-cols-5 gap-4">
                                        {group.apartments.filter(apt => filterStatus == "ALL" ? true : apt.status.includes(filterStatus))
                                            .map((apt) => (
                                                <Card key={apt.number}
                                                    className={`cursor-pointer py-1 px-0 flex flex-col gap-y-1 items-center border ${APT_STATUS_UI[apt.status].color || ""}`}
                                                    onClick={() => {
                                                        setCollapseStatInterrupt(true)
                                                        setChosenAptNumber(apt.number)
                                                    }}
                                                >
                                                    <div className="text-base font-semibold">{apt.number}</div>
                                                    <div className="text-muted-foreground">({apt.residentCount} người)</div>
                                                </Card>
                                            ))}
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </Card>
            </div>


            {/* RIGHT */}
            <div className="col-span-2 flex flex-col gap-y-3">

                <StatisticCard collapseInterrupt={collapseStatInterrupt}>
                    {aptGroups &&
                        <Charts aptGroups={aptGroups} />
                    }
                </StatisticCard>

                <ChosenAptCard key={chosenAptNumber} number={chosenAptNumber} /> {/* TODO: sao lại ko cần key */}

            </div>
        </div>
    )
}
