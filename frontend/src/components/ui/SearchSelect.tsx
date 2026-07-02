import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type Args = {
    isContentOpen: boolean,
    setIsContentOpen: (open: boolean) => void,
    currentValue: string,
    list: string[],
    changeCurrValue: (value: string) => void,
    placeholder: string
}

export function SearchSelect({ isContentOpen, setIsContentOpen, currentValue, list, changeCurrValue, placeholder }: Args) {
    return (
        <Popover open={!!isContentOpen} onOpenChange={setIsContentOpen}>
            <PopoverTrigger role="combobox" aria-expanded={isContentOpen}
                className="flex h-8 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
            >
                {/* <Button // asChild truyền các prop của PopoverTrigger xuống Button, tránh button trong button 
                    variant="outline" role="combobox" aria-expanded={isContentOpen}
                > */}
                <span>{currentValue}</span>
                <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <Command>
                    <CommandInput placeholder={placeholder} /> {/* thuật toán lọc dựa trên cmdk */}
                    <CommandList>
                        <CommandEmpty>Không tìm thấy kết quả.</CommandEmpty>
                        <CommandGroup>
                            {list.map((v) => (
                                <CommandItem key={v}
                                    value={v}
                                    onSelect={(selectedVal) => {
                                        // Nếu chọn cái đang chọn thì xóa trắng, nếu không thì lấy giá trị mới
                                        changeCurrValue(selectedVal === currentValue ? "N/A" : selectedVal)
                                        setIsContentOpen(false)
                                    }}
                                    className="flex"
                                >
                                    <span>{v}</span>
                                    <Check
                                        className={cn("mr-2 h-4 w-4",
                                            currentValue === v ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    )
}
