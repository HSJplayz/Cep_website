"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, TrendingUp, Award, AlertCircle, CheckCircle2 } from "lucide-react";

export default function FacultyOverviewPage() {
    const stats = [
        { label: "Total Students", value: "1,234", icon: Users, change: "+12%" },
        { label: "Active Problems", value: "156", icon: BookOpen, change: "+8" },
        { label: "Avg. Completion", value: "68%", icon: TrendingUp, change: "+5%" },
        { label: "Top Performers", value: "45", icon: Award, change: "+3" },
    ];

    const recentActivity = [
        { student: "Alice Johnson", action: "Completed 5 problems", time: "2 hours ago", status: "success" },
        { student: "Bob Smith", action: "Started new learning path", time: "4 hours ago", status: "info" },
        { student: "Carol Williams", action: "Achieved 30-day streak", time: "6 hours ago", status: "success" },
        { student: "David Brown", action: "Needs help with DP", time: "1 day ago", status: "warning" },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold mb-2 text-foreground">Faculty Dashboard</h1>
                <p className="text-muted-foreground text-lg">
                    Overview of student performance and platform analytics
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Card key={idx}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.label}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                <span className="text-green-600">{stat.change}</span> from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Recent Activity */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Student Activity</CardTitle>
                    <CardDescription>Latest actions from your students</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentActivity.map((activity, idx) => (
                            <div key={idx} className="flex items-center justify-between py-3 border-b last:border-0">
                                <div className="flex items-center gap-4">
                                    {activity.status === "success" ? (
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                    ) : activity.status === "warning" ? (
                                        <AlertCircle className="h-5 w-5 text-orange-500" />
                                    ) : (
                                        <TrendingUp className="h-5 w-5 text-blue-500" />
                                    )}
                                    <div>
                                        <p className="font-medium">{activity.student}</p>
                                        <p className="text-sm text-muted-foreground">{activity.action}</p>
                                    </div>
                                </div>
                                <span className="text-sm text-muted-foreground">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Manage Students
                        </CardTitle>
                        <CardDescription>View and manage all enrolled students</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full">Go to Students</Button>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5" />
                            Question Bank
                        </CardTitle>
                        <CardDescription>Add, edit, or review problems</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full">Manage Questions</Button>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Analytics
                        </CardTitle>
                        <CardDescription>Detailed performance insights</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button className="w-full">View Analytics</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
