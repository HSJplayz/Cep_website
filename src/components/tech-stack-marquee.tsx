"use client";

import Marquee from "react-fast-marquee";
import {
    Code2,
    Database,
    Layout,
    Palette,
    Box,
    Cpu,
    Globe,
    Zap,
    Server,
    Layers
} from "lucide-react";

const techStack = [
    { name: "Next.js 15", icon: Globe },
    { name: "React 19", icon: Code2 },
    { name: "TypeScript", icon: Box },
    { name: "Tailwind CSS", icon: Palette },
    { name: "Drizzle ORM", icon: Database },
    { name: "Framer Motion", icon: Zap },
    { name: "Shadcn UI", icon: Layout },
    { name: "PostgreSQL", icon: Server },
    { name: "Server Actions", icon: Cpu },
    { name: "Lucide Icons", icon: Layers },
];

export function TechStackMarquee() {
    return (
        <div className="py-10 bg-background/50 border-y border-border/50 backdrop-blur-sm overflow-hidden">
            <div className="container mx-auto px-4 mb-6 text-center">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Powered by Modern Tech Stack
                </p>
            </div>
            <Marquee gradient={true} gradientColor="hsl(var(--background))" speed={40} pauseOnHover>
                {techStack.map((tech, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 mx-8 px-6 py-3 rounded-full bg-secondary/30 border border-secondary/50 hover:bg-secondary/50 hover:border-primary/20 transition-all cursor-default group"
                    >
                        <tech.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </Marquee>
        </div>
    );
}
