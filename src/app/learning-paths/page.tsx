"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, CheckCircle2, Clock, Target } from "lucide-react";

export default function LearningPathsPage() {
    const learningPaths = [
        {
            id: 1,
            title: "Master Data Structures",
            description: "Learn essential data structures from arrays to graphs",
            progress: 65,
            totalLessons: 24,
            completedLessons: 16,
            difficulty: "Beginner",
            estimatedTime: "8 weeks",
        },
        {
            id: 2,
            title: "Advanced Algorithms",
            description: "Deep dive into complex algorithms and optimization techniques",
            progress: 40,
            totalLessons: 32,
            completedLessons: 13,
            difficulty: "Advanced",
            estimatedTime: "10 weeks",
        },
        {
            id: 3,
            title: "System Design Fundamentals",
            description: "Build scalable systems and understand design patterns",
            progress: 20,
            totalLessons: 18,
            completedLessons: 4,
            difficulty: "Intermediate",
            estimatedTime: "6 weeks",
        },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold mb-2 text-foreground">Learning Paths</h1>
                <p className="text-muted-foreground text-lg">
                    Structured courses to master technical interview skills
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Active Paths
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground mt-1">In progress</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Completed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground mt-1">Finished paths</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Lessons Done
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">33</div>
                        <p className="text-xs text-muted-foreground mt-1">Total lessons</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Study Streak
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">7 days</div>
                        <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Your Learning Paths</h2>
                <div className="grid gap-6">
                    {learningPaths.map((path) => (
                        <Card key={path.id} className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <CardTitle className="text-xl">{path.title}</CardTitle>
                                            <Badge variant="outline">{path.difficulty}</Badge>
                                        </div>
                                        <CardDescription>{path.description}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <div className="flex items-center justify-between text-sm mb-2">
                                        <span className="text-muted-foreground">Progress</span>
                                        <span className="font-medium">
                                            {path.completedLessons} of {path.totalLessons} lessons
                                        </span>
                                    </div>
                                    <Progress value={path.progress} className="h-2" />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {path.estimatedTime}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Target className="w-4 h-4" />
                                            {path.progress}% complete
                                        </div>
                                    </div>
                                    <Button>
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Continue Learning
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
