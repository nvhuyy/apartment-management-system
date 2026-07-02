import { ExpandableCard } from "@/components/ExpandableCard";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { SearchSelect } from "@/components/ui/SearchSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAptNumbers } from "@/hooks/useAptNumbers";
import { useAuth } from "@/hooks/useAuth";
import { useFloorNumbers } from "@/hooks/useFloorNumbers";
import { maintenanceService, type RepairType } from "@/services/maintenanceService";
import { useState } from "react";
import { toast } from "sonner";

export function CreateRequestCard() {
    const { currentUser } = useAuth();
    const [type, setType] = useState<RepairType | undefined>(undefined);
    const [description, setDescription] = useState("");
    const floorNumbers = useFloorNumbers();
    const aptNumbers = useAptNumbers();
    const [selectedFloors, setSelectedFloors] = useState<string[]>([]);
    const [isSelectingApt, setIsSelectingApt] = useState(false);
    const [selectedAptNumber, setSelectedAptNumber] = useState<string | undefined>(undefined);
    const [positionDetail, setPositionDetail] = useState("");

    const sendCreateRequest = async () => {
        if (!currentUser || !type || !description) {
            toast.error("Thiếu thông tin cần thiết về sự cố.");
            return;
        }

        toast.promise(
            maintenanceService.createRequest({
                username: currentUser.username,
                type,
                description,
                selectedFloors: selectedFloors.map((s) => Number(s)),
                aptNumber: selectedAptNumber,
                positionDetail,
            }),
            {
                loading: "Đang gửi yêu cầu...",
                success: (body) => body.message ?? "Gửi yêu cầu thành công!",
                error: (err) =>
                    err?.message ?? "Không thể gửi yêu cầu. Vui lòng thử lại.",
            },
        );
    };

    return (
        <ExpandableCard title={"Tạo yêu cầu mới"}>
            <div className="flex flex-col gap-2 text-sm">
                <div className="grid grid-cols-4 gap-2 items-center">
                    <label className="font-bold">
                        Loại sự cố <span className="text-red-500">*</span>:
                    </label>
                    <Select value={type} onValueChange={(v: RepairType) => setType(v)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Chọn loại sự cố" />
                        </SelectTrigger>
                        <SelectContent side="bottom" position="popper">
                            <SelectItem value="ELECTRICAL">Điện</SelectItem>
                            <SelectItem value="WATER">Nước</SelectItem>
                            <SelectItem value="ELEVATOR">Thang máy</SelectItem>
                            <SelectItem value="INTERNET">Internet</SelectItem>
                            <SelectItem value="OTHER">Khác</SelectItem>
                        </SelectContent>
                    </Select>

                    <label className="font-bold">Mã căn hộ:</label>
                    <SearchSelect
                        isContentOpen={isSelectingApt}
                        setIsContentOpen={setIsSelectingApt}
                        currentValue={selectedAptNumber || "N/A"}
                        list={aptNumbers}
                        changeCurrValue={setSelectedAptNumber}
                        placeholder="Tìm mã căn hộ"
                    />
                </div>

                <label className="font-bold">Tầng xảy ra sự cố:</label>
                <MultiSelect
                    options={floorNumbers.map((n) => ({
                        label: `Tầng ${n}`,
                        value: `${n}`,
                    }))}
                    selected={selectedFloors}
                    onChange={setSelectedFloors}
                    placeholder="Chọn tầng"
                />

                <label className="font-bold">Vị trí chi tiết:</label>
                <Input
                    value={positionDetail}
                    onChange={(e) => setPositionDetail(e.target.value)}
                />

                <label className="font-bold">
                    Mô tả <span className="text-red-500">*</span>:
                </label>
                <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <Button onClick={() => sendCreateRequest()}>Tạo</Button>
            </div>
        </ExpandableCard>
    );
}
