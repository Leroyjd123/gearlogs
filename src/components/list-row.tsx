import * as React from "react"
import { Small } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface ListRowProps extends React.HTMLAttributes<HTMLDivElement> {
    date?: string
    title: string
    subtitle?: string
    rightElement?: React.ReactNode
    icon?: React.ReactNode
    onClick?: () => void
}

/**
 * A standardized row component for list views.
 * Supports a leading icon/date, title, subtitle, and an optional right-side action/element.
 */
export function ListRow({
    date,
    title,
    subtitle,
    rightElement,
    icon,
    className,
    onClick,
    ...props
}: ListRowProps) {
    return (
        <div
            className={cn(
                "group flex cursor-pointer items-center justify-between border-b border-border/40 py-4 px-2 hover:bg-muted/50 rounded-sm transition-colors duration-200 last:border-0",
                className
            )}
            onClick={onClick}
            {...props}
        >
            <div className="flex items-start gap-4">
                {/* Optional Icon/Date area */}
                {(icon || date) && (
                    <div className="flex w-12 flex-shrink-0 flex-col items-center justify-center pt-1">
                        {icon ? (
                            icon
                        ) : (
                            <Small className="text-center text-xs font-medium leading-tight text-muted-foreground">
                                {date?.split(" ").map((part, i) => (
                                    <span key={i} className="block">
                                        {part}
                                    </span>
                                ))}
                            </Small>
                        )}
                    </div>
                )}

                <div className="flex flex-col space-y-0.5">
                    <span className="text-[16px] font-medium text-foreground transition-colors duration-200 group-hover:text-primary">
                        {title}
                    </span>
                    {subtitle && (
                        <span className="text-[14px] text-muted-foreground">
                            {subtitle}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-4">
                {rightElement && <div className="text-right">{rightElement}</div>}
                <ChevronRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
            </div>
        </div>
    )
}
