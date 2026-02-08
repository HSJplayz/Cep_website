"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";

export default function FacultyQuestionsPage() {
    const questions = [
        {
            id: 1,
            title: "Two Sum",
            difficulty: "Easy",
            category: "Arrays",
            submissionCount: 1234,
            acceptanceRate: 49.2,
            lastUpdated: "2024-01-15",
        },
        {
            id: 2,
            title: "Longest Substring Without Repeating Characters",
            difficulty: "Medium",
            category: "Strings",
            submissionCount: 892,
            acceptanceRate: 35.8,
            lastUpdated: "2024-01-10",
        },
        {
            id: 3,
            title: "Merge K Sorted Lists",
            difficulty: "Hard",
            category: "Linked Lists",
            submissionCount: 456,
            acceptanceRate: 28.3,
            lastUpdated: "2024-01-08",
        },
        {
            id: 4,
            title: "Binary Tree Level Order Traversal",
            difficulty: "Medium",
            category: "Trees",
            submissionCount: 678,
            acceptanceRate: 63.5,
            lastUpdated: "2024-01-12",
        },
    ];

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case "Easy":
                return "secondary";
            case "Medium":
                return "default";
            case "Hard":
                return "destructive";
            default:
                return "outline";
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-foreground">Question Bank</h1>
                    <p className="text-muted-foreground text-lg">
                        Manage coding problems and challenges
                    </p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add New Question
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Questions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">156</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Easy
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">62</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Medium
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">71</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Hard
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">23</div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <Card>
                <CardContent className="pt-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search questions by title, category, or difficulty..."
                            className="pl-10"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Questions List */}
            <Card>
                <CardHeader>
                    <CardTitle>All Questions</CardTitle>
                    <CardDescription>Manage and edit existing problems</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {questions.map((question) => (
                            <div
                                key={question.id}
                                className="flex items-center justify-between py-4 border-b last:border-0"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="w-8 text-center text-muted-foreground font-mono">
                                        #{question.id}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium mb-1">{question.title}</p>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Badge variant="outline" className="text-xs">
                                                {question.category}
                                            </Badge>
                                            <span>•</span>
                                            <span>{question.submissionCount} submissions</span>
                                            <span>•</span>
                                            <span className="text-green-600">
                                                {question.acceptanceRate}% accepted
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Badge variant={getDifficultyColor(question.difficulty)}>
                                        {question.difficulty}
                                    </Badge>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon">
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
