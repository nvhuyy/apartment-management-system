import { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Args {
    title: string,
    children: React.ReactNode;
    // collapseInterrupt: boolean;
}


export function ExpandableCard({ title, children }: Args) {

    const [isExpand, setIsExpand] = useState(true);

    // useEffect(() => {
    //     (() => setIsExpand(!collapseInterrupt))();
    // }, [collapseInterrupt]) // to-do

    return (
        <Card>
            <CardHeader
                className="flex flex-row items-center cursor-pointer"
                onClick={() => setIsExpand(!isExpand)}
            >
                <ChevronRight
                    className={cn(
                        "transition-transform duration-200",
                        isExpand && "rotate-90"
                    )}
                />
                <span className="text-xl font-bold">{title}</span>
            </CardHeader>

            {/* CONTENT */}
            <div
                className={cn(
                    "transition-all duration-300 overflow-hidden",
                    isExpand ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                )}
            >
                {/* {isExpand && // mỗi lần isExpand==true thì children được mount lại*/}
                <CardContent>{children}</CardContent>
            </div>
        </Card>
    );
};
