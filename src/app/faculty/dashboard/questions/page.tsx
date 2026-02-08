"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Filter, X, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockProblems, topicLabels, companyLabels } from "@/lib/mock-data";
import { Difficulty, Topic, Company } from "@/lib/types";

const difficultyOptions: Difficulty[] = ["easy", "medium", "hard"];
const topicOptions = Object.keys(topicLabels) as Topic[];
const companyOptions = Object.keys(companyLabels) as Company[];

export default function QuestionsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | "all">("all");
    const [selectedTopics, setSelectedTopics] = useState<Topic[]>([]);
    const [selectedCompanies, setSelectedCompanies] = useState<Company[]>([]);
    const [sortBy, setSortBy] = useState<"id" | "title" | "difficulty" | "acceptance">("id");

    const filteredProblems = useMemo(() => {
        let result = [...mockProblems];

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (p) =>
                    p.title.toLowerCase().includes(query) ||
                    p.id.includes(query)
            );
        }

        if (selectedDifficulty !== "all") {
            result = result.filter((p) => p.difficulty === selectedDifficulty);
        }

        if (selectedTopics.length > 0) {
            result = result.filter((p) =>
                selectedTopics.some((t) => p.topics.includes(t))
            );
        }

        if (selectedCompanies.length > 0) {
            result = result.filter((p) =>
                selectedCompanies.some((c) => p.companies.includes(c))
            );
        }

        result.sort((a, b) => {
            switch (sortBy) {
                case "title":
                    return a.title.localeCompare(b.title);
                case "difficulty":
                    const diffOrder = { easy: 0, medium: 1, hard: 2 };
                    return diffOrder[a.difficulty] - diffOrder[b.difficulty];
                case "acceptance":
                    return b.acceptance - a.acceptance;
                default:
                    return parseInt(a.id) - parseInt(b.id);
            }
        });

        return result;
    }, [searchQuery, selectedDifficulty, selectedTopics, selectedCompanies, sortBy]);

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedDifficulty("all");
        setSelectedTopics([]);
        setSelectedCompanies([]);
    };

    const hasActiveFilters =
        searchQuery ||
        selectedDifficulty !== "all" ||
        selectedTopics.length > 0 ||
        selectedCompanies.length > 0;

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Question Bank</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage coding challenges and assignments.
                    </p>
                </div>
                <Link href="/faculty/dashboard/questions/add">
                    <Button className="bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:shadow-xl transition-all">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Question
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Filter & Search</CardTitle>
                    <CardDescription>
                        Use the filters below to find specific questions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by title or ID..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select
                                value={selectedDifficulty}
                                onValueChange={(value) => setSelectedDifficulty(value as Difficulty | "all")}
                            >
                                <SelectTrigger className="w-full sm:w-[150px]">
                                    <SelectValue placeholder="Difficulty" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Levels</SelectItem>
                                    <SelectItem value="easy">Easy</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="hard">Hard</SelectItem>
                                </SelectContent>
                            </Select>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="gap-2 w-full sm:w-auto justify-between">
                                        <div className="flex items-center gap-2">
                                            <Filter className="h-4 w-4" />
                                            Topics
                                        </div>
                                        {selectedTopics.length > 0 && (
                                            <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                                                {selectedTopics.length}
                                            </Badge>
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 max-h-80 overflow-auto">
                                    {topicOptions.map((topic) => (
                                        <DropdownMenuCheckboxItem
                                            key={topic}
                                            checked={selectedTopics.includes(topic)}
                                            onCheckedChange={(checked) => {
                                                if (checked) {
                                                    setSelectedTopics([...selectedTopics, topic]);
                                                } else {
                                                    setSelectedTopics(selectedTopics.filter((t) => t !== topic));
                                                }
                                            }}
                                        >
                                            {topicLabels[topic]}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="gap-2 w-full sm:w-auto justify-between">
                                        <div className="flex items-center gap-2">
                                            Companies
                                        </div>
                                        {selectedCompanies.length > 0 && (
                                            <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                                                {selectedCompanies.length}
                                            </Badge>
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-48 max-h-80 overflow-auto">
                                    {companyOptions.map((company) => (
                                        <DropdownMenuCheckboxItem
                                            key={company}
                                            checked={selectedCompanies.includes(company)}
                                            onCheckedChange={(checked) => {
                                                if (checked) {
                                                    setSelectedCompanies([...selectedCompanies, company]);
                                                } else {
                                                    setSelectedCompanies(selectedCompanies.filter((c) => c !== company));
                                                }
                                            }}
                                        >
                                            {companyLabels[company]}
                                        </DropdownMenuCheckboxItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                        {hasActiveFilters && (
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm text-muted-foreground">Active filters:</span>
                                {selectedDifficulty !== "all" && (
                                    <Badge variant="secondary" className="gap-1">
                                        {selectedDifficulty}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => setSelectedDifficulty("all")}
                                        />
                                    </Badge>
                                )}
                                {selectedTopics.map((topic) => (
                                    <Badge key={topic} variant="secondary" className="gap-1">
                                        {topicLabels[topic]}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => setSelectedTopics(selectedTopics.filter((t) => t !== topic))}
                                        />
                                    </Badge>
                                ))}
                                {selectedCompanies.map((company) => (
                                    <Badge key={company} variant="secondary" className="gap-1">
                                        {companyLabels[company]}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => setSelectedCompanies(selectedCompanies.filter((c) => c !== company))}
                                        />
                                    </Badge>
                                ))}
                                <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 text-xs">
                                    <RotateCcw className="h-3 w-3" />
                                    Clear all
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Difficulty</TableHead>
                                <TableHead>Topics</TableHead>
                                <TableHead>Companies</TableHead>
                                <TableHead className="text-right">Acceptance</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProblems.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                                        No questions found matching your criteria.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredProblems.map((problem) => (
                                    <TableRow key={problem.id}>
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            #{problem.id}
                                        </TableCell>
                                        <TableCell className="font-medium hover:text-primary cursor-pointer transition-colors">
                                            <Link href={`/problems/${problem.slug}`}>{problem.title}</Link>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="secondary"
                                                className={
                                                    problem.difficulty === "easy"
                                                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                                                        : problem.difficulty === "medium"
                                                            ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                                }
                                            >
                                                {problem.difficulty}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {problem.topics.slice(0, 2).map((topic) => (
                                                    <Badge key={topic} variant="outline" className="text-[10px] px-1 py-0 h-5">
                                                        {topicLabels[topic]}
                                                    </Badge>
                                                ))}
                                                {problem.topics.length > 2 && (
                                                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-5">
                                                        +{problem.topics.length - 2}
                                                    </Badge>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {problem.companies.slice(0, 1).map((company) => (
                                                    <Badge key={company} variant="outline" className="text-[10px] px-1 py-0 h-5 border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-300">
                                                        {companyLabels[company]}
                                                    </Badge>
                                                ))}
                                                {problem.companies.length > 1 && (
                                                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-5 border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-300">
                                                        +{problem.companies.length - 1}
                                                    </Badge>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">{problem.acceptance.toFixed(1)}%</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
