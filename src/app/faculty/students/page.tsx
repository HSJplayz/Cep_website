"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Download, UserPlus, TrendingUp, Award } from "lucide-react";

export default function FacultyStudentsPage() {
    const students = [
        {
            id: 1,
            name: "Alice Johnson",
            email: "alice@student.com",
            problemsSolved: 127,
            streak: 15,
            avgScore: 85,
            level: "Advanced",
        },
        {
            id: 2,
            name: "Bob Smith",
            email: "bob@student.com",
            problemsSolved: 89,
            streak: 8,
            avgScore: 72,
            level: "Intermediate",
        },
        {
            id: 3,
            name: "Carol Williams",
            email: "carol@student.com",
            problemsSolved: 156,
            streak: 30,
            avgScore: 92,
            level: "Expert",
        },
        {
            id: 4,
            name: "David Brown",
            email: "david@student.com",
            problemsSolved: 45,
            streak: 3,
            avgScore: 68,
            level: "Beginner",
        },
    ];

    const getLevelColor = (level: string) => {
        switch (level) {
            case "Expert":
                return "default";
            case "Advanced":
                return "secondary";
            case "Intermediate":
                return "outline";
            default:
                return "outline";
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-foreground">Student Management</h1>
                    <p className="text-muted-foreground text-lg">
                        Monitor and manage student progress
                    </p>
                </div>
                <Button className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Add Student
                </Button>
            </div>

            {/* Search and Filters */}
            <Card>
                <CardContent className="pt-6">
                    <div className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search students by name or email..."
                                className="pl-10"
                            />
                        </div>
                        <Button variant="outline" className="gap-2">
                            <Filter className="h-4 w-4" />
                            Filter
                        </Button>
                        <Button variant="outline" className="gap-2">
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Students Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Students</CardTitle>
                    <CardDescription>Overview of student performance</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {students.map((student) => (
                            <div
                                key={student.id}
                                className="flex items-center justify-between py-4 border-b last:border-0"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                        {student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium">{student.name}</p>
                                        <p className="text-sm text-muted-foreground">{student.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-center">
                                        <p className="text-sm text-muted-foreground">Problems</p>
                                        <p className="font-bold">{student.problemsSolved}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-muted-foreground">Streak</p>
                                        <p className="font-bold flex items-center gap-1">
                                            {student.streak}
                                            <Award className="h-3 w-3 text-orange-500" />
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-muted-foreground">Avg Score</p>
                                        <p className="font-bold">{student.avgScore}%</p>
                                    </div>
                                    <Badge variant={getLevelColor(student.level)}>
                                        {student.level}
                                    </Badge>
                                    <Button variant="outline" size="sm">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
