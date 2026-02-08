"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format, subDays, isSameDay } from "date-fns"
import { Activity, Flame } from "lucide-react"

// Generate mock activity data
const generateActivityData = () => {
    const data = []
    const today = new Date()

    // Generate data for the last 90 days
    for (let i = 0; i < 90; i++) {
        const date = subDays(today, i)
        const count = Math.random() > 0.4 ? Math.floor(Math.random() * 10) + 1 : 0
        data.push({ date, count })
    }
    return data
}

export function CalendarHeatmap() {
    const [activityData, setActivityData] = React.useState<{ date: Date; count: number }[]>([])
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date())

    React.useEffect(() => {
        setActivityData(generateActivityData())
    }, [])

    const getActivityCount = (date: Date) => {
        return activityData.find(d => isSameDay(d.date, date))?.count || 0
    }

    const getActivityBg = (count: number) => {
        if (count === 0) return "bg-muted/30"
        if (count <= 2) return "bg-emerald-200"
        if (count <= 5) return "bg-emerald-300"
        if (count <= 8) return "bg-emerald-400"
        return "bg-emerald-500"
    }

    const totalSubmissions = activityData.reduce((acc, curr) => acc + curr.count, 0)
    const maxStreak = 15

    // Get the last 12 weeks for the heatmap
    const weeks: Date[][] = []
    const today = new Date()

    for (let weekIdx = 11; weekIdx >= 0; weekIdx--) {
        const week: Date[] = []
        for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
            const daysAgo = weekIdx * 7 + dayIdx
            week.push(subDays(today, daysAgo))
        }
        weeks.push(week)
    }

    const selectedCount = selectedDate ? getActivityCount(selectedDate) : 0

    return (
        <Card className="border-border/50 shadow-sm bg-card">
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            Activity Calendar
                        </CardTitle>
                        <CardDescription>
                            {totalSubmissions} submissions in the last 90 days
                        </CardDescription>
                    </div>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1 rounded-full border border-orange-100">
                            <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
                            <span className="font-semibold">{maxStreak} Day Streak</span>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Calendar Picker */}
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border"
                    />
                </div>

                {/* Selected Date Info */}
                {selectedDate && (
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                            {format(selectedDate, "MMMM d, yyyy")}
                        </p>
                        <p className="text-2xl font-bold mt-1">
                            {selectedCount} {selectedCount === 1 ? 'submission' : 'submissions'}
                        </p>
                    </div>
                )}

                {/* Activity Heatmap Grid */}
                <div>
                    <h3 className="text-sm font-semibold mb-3">90-Day Activity Heatmap</h3>
                    <div className="flex gap-1 overflow-x-auto pb-2">
                        {weeks.map((week, weekIdx) => (
                            <div key={weekIdx} className="flex flex-col gap-1">
                                {week.map((date, dayIdx) => {
                                    const count = getActivityCount(date)
                                    return (
                                        <div
                                            key={dayIdx}
                                            className={cn(
                                                "w-3 h-3 rounded-sm transition-all hover:ring-2 hover:ring-primary cursor-pointer",
                                                getActivityBg(count)
                                            )}
                                            title={`${format(date, "MMM d, yyyy")}: ${count} submissions`}
                                            onClick={() => setSelectedDate(date)}
                                        />
                                    )
                                })}
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground justify-end">
                        <span>Less</span>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-sm bg-muted/30"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-200"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-300"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-400"></div>
                            <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
                        </div>
                        <span>More</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
