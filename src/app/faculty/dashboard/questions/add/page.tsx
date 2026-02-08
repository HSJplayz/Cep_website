"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import Link from "next/link";

export default function AddQuestionPage() {
    const router = useRouter();
    const [hints, setHints] = useState<string[]>([""]);
    const [testCases, setTestCases] = useState([{ input: "", output: "" }]);

    const addHint = () => setHints([...hints, ""]);
    const removeHint = (index: number) => setHints(hints.filter((_, i) => i !== index));
    const updateHint = (index: number, value: string) => {
        const newHints = [...hints];
        newHints[index] = value;
        setHints(newHints);
    };

    const addTestCase = () => setTestCases([...testCases, { input: "", output: "" }]);
    const removeTestCase = (index: number) => setTestCases(testCases.filter((_, i) => i !== index));
    const updateTestCase = (index: number, field: "input" | "output", value: string) => {
        const newTestCases = [...testCases];
        newTestCases[index][field] = value;
        setTestCases(newTestCases);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        toast.success("Question created successfully");
        setTimeout(() => {
            router.push("/faculty/dashboard/questions");
        }, 1000);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/faculty/dashboard/questions">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Add New Question</h1>
                    <p className="text-muted-foreground mt-2">
                        Create a new coding challenge for students.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Problem Title</Label>
                            <Input id="title" placeholder="e.g. Reverse Linked List" required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="difficulty">Difficulty</Label>
                                <Select required>
                                    <SelectTrigger id="difficulty">
                                        <SelectValue placeholder="Select difficulty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="easy">Easy</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="hard">Hard</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="topic">Primary Topic</Label>
                                <Select required>
                                    <SelectTrigger id="topic">
                                        <SelectValue placeholder="Select topic" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="arrays">Arrays</SelectItem>
                                        <SelectItem value="strings">Strings</SelectItem>
                                        <SelectItem value="dp">Dynamic Programming</SelectItem>
                                        <SelectItem value="graphs">Graphs</SelectItem>
                                        <SelectItem value="trees">Trees</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                placeholder="Describe the problem statement..."
                                className="min-h-[150px]"
                                required
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Hints</CardTitle>
                            <Button type="button" variant="outline" size="sm" onClick={addHint}>
                                <Plus className="h-4 w-4 mr-2" />
                                Add Hint
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {hints.map((hint, index) => (
                            <div key={index} className="flex gap-2">
                                <Input
                                    placeholder={`Hint ${index + 1}`}
                                    value={hint}
                                    onChange={(e) => updateHint(index, e.target.value)}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeHint(index)}
                                    disabled={hints.length === 1}
                                >
                                    <Trash className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Test Cases</CardTitle>
                            <Button type="button" variant="outline" size="sm" onClick={addTestCase}>
                                <Plus className="h-4 w-4 mr-2" />
                                Add Test Case
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {testCases.map((testCase, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-4 rounded-lg relative">
                                <div className="absolute top-2 right-2">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6"
                                        onClick={() => removeTestCase(index)}
                                        disabled={testCases.length === 1}
                                    >
                                        <Trash className="h-3 w-3 text-muted-foreground hover:text-destructive" />
                                    </Button>
                                </div>
                                <div className="space-y-2">
                                    <Label>Input</Label>
                                    <Textarea
                                        placeholder="e.g. nums = [2,7,11,15], target = 9"
                                        value={testCase.input}
                                        onChange={(e) => updateTestCase(index, "input", e.target.value)}
                                        className="min-h-[80px]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Expected Output</Label>
                                    <Textarea
                                        placeholder="e.g. [0,1]"
                                        value={testCase.output}
                                        onChange={(e) => updateTestCase(index, "output", e.target.value)}
                                        className="min-h-[80px]"
                                    />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Link href="/faculty/dashboard/questions">
                        <Button type="button" variant="outline">Cancel</Button>
                    </Link>
                    <Button type="submit">Create Question</Button>
                </div>
            </form>
        </div>
    );
}
