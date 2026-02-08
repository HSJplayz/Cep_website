"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, FileQuestion, Activity, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockProblems, mockUsers } from "@/lib/mock-data";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

export default function FacultyDashboard() {
    const totalStudents = mockUsers.length + 42; // Adding some fake users for stats
    const totalQuestions = mockProblems.length;
    const activeStudents = Math.floor(totalStudents * 0.8);

    const stats = [
        {
            title: "Total Students",
            value: totalStudents,
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-100",
            trend: "+12% from last month",
        },
        {
            title: "Total Questions",
            value: totalQuestions,
            icon: FileQuestion,
            color: "text-purple-600",
            bg: "bg-purple-100",
            trend: "+3 new this week",
        },
        {
            title: "Active Learners",
            value: activeStudents,
            icon: Activity,
            color: "text-emerald-600",
            bg: "bg-emerald-100",
            trend: "80% engagement rate",
        },
        {
            title: "Avg. Problems Solved",
            value: "18.5",
            icon: TrendingUp,
            color: "text-amber-600",
            bg: "bg-amber-100",
            trend: "+2.4 from last week",
        },
    ];

    const easyProblems = mockProblems.filter(p => p.difficulty === "easy").length;
    const mediumProblems = mockProblems.filter(p => p.difficulty === "medium").length;
    const hardProblems = mockProblems.filter(p => p.difficulty === "hard").length;

    const data = [
        { name: "Easy", value: easyProblems, color: "#10b981" },
        { name: "Medium", value: mediumProblems, color: "#f59e0b" },
        { name: "Hard", value: hardProblems, color: "#ef4444" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted-foreground mt-2">
                        Welcome back, Faculty. Here's what's happening today.
                    </p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <div className={`p-2 rounded-lg ${stat.bg}`}>
                                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {stat.trend}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <motion.div
                    className="col-span-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Problem Difficulty Distribution</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                                    />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    className="col-span-3"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="grid gap-4 h-full grid-rows-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Link href="/faculty/dashboard/questions/add" className="block">
                                    <div className="p-4 border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
                                        <div className="font-semibold flex items-center gap-2">
                                            <FileQuestion className="h-4 w-4 text-purple-600" />
                                            Add New Question
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Create a new coding challenge for students.
                                        </p>
                                    </div>
                                </Link>
                                <Link href="/faculty/dashboard/students" className="block">
                                    <div className="p-4 border rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
                                        <div className="font-semibold flex items-center gap-2">
                                            <Users className="h-4 w-4 text-blue-600" />
                                            View Student Progress
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            Check analytics and performance reports.
                                        </p>
                                    </div>
                                </Link>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Student Activity</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                                            <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center font-medium">
                                                S{i}
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium leading-none">
                                                    Student {i} solved "Two Sum"
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {i * 15} mins ago
                                                </p>
                                            </div>
                                            <div className="ml-auto font-medium text-emerald-600 text-sm">
                                                +100
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
