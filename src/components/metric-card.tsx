import { Card, CardContent } from "@/components/ui/card"
import { H1, Micro, Small } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface MetricCardProps {
    label: string
    value: string | number
    trend?: string
    trendDirection?: "up" | "down" | "neutral"
    icon?: LucideIcon
    className?: string
}

/**
 * Displays a single metric with a label, value, and optional trend indicator.
 */
export function MetricCard({
    label,
    value,
    trend,
    trendDirection = "neutral",
    icon: Icon,
    className,
}: MetricCardProps) {
    return (
        <Card
            className={cn(
                "border-border shadow-none transition-colors duration-300 hover:border-muted-foreground/30",
                className
            )}
        >
            <CardContent className="flex h-full flex-col justify-between space-y-4 p-5">
                <div className="flex items-center justify-between w-full">
                    <Micro className="font-semibold tracking-wider text-muted-foreground">
                        {label}
                    </Micro>
                    {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                </div>

                <div className="space-y-1">
                    <H1 className="text-[32px] font-light leading-none tracking-[-0.5px] text-foreground">
                        {value}
                    </H1>
                    {trend && (
                        <Small
                            className={cn(
                                "block pt-1",
                                trendDirection === "up" && "text-green-600",
                                trendDirection === "down" && "text-red-600",
                                trendDirection === "neutral" && "text-muted-foreground"
                            )}
                        >
                            {trend}
                        </Small>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
