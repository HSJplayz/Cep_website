"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, Award, Calendar as CalendarIcon, PlayCircle } from "lucide-react";

export default function MockInterviewsPage() {
    const mockInterviews = [
        {
            id: 1,
            title: "System Design - E-commerce Platform",
            difficulty: "Hard",
            duration: "45 min",
            topics: ["System Design", "Scalability", "Databases"],
            participants: 156,
        },
        {
            id: 2,
            title: "Data Structures & Algorithms",
            difficulty: "Medium",
            duration: "60 min",
            topics: ["Arrays", "Trees", "Dynamic Programming"],
            participants: 342,
        },
        {
            id: 3,
            title: "Frontend Development - React",
            difficulty: "Medium",
            duration: "30 min",
            topics: ["React", "JavaScript", "Component Design"],
            participants: 218,
        },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold mb-2 text-foreground">Mock Interviews</h1>
                <p className="text-muted-foreground text-lg">
                    Practice technical interviews with AI-powered feedback
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Completed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground mt-1">Total interviews</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Average Score
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">78%</div>
                        <p className="text-xs text-muted-foreground mt-1">Performance rating</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Next Interview
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">Tomorrow</div>
                        <p className="text-xs text-muted-foreground mt-1">Scheduled session</p>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Available Mock Interviews</h2>
                <div className="grid gap-4">
                    {mockInterviews.map((interview) => (
                        <Card key={interview.id} className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <CardTitle className="text-xl">{interview.title}</CardTitle>
                                        <CardDescription className="mt-2">
                                            {interview.topics.join(" • ")}
                                        </CardDescription>
                                    </div>
                                    <Badge
                                        variant={
                                            interview.difficulty === "Hard"
                                                ? "destructive"
                                                : interview.difficulty === "Medium"
                                                    ? "default"
                                                    : "secondary"
                                        }
                                    >
                                        {interview.difficulty}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {interview.duration}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            {interview.participants} completed
                                        </div>
                                    </div>
                                    <Button className="gap-2">
                                        <PlayCircle className="w-4 h-4" />
                                        Start Interview
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
