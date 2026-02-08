import { cn } from "@/lib/utils";

export function PlacementLogo({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("w-10 h-10", className)}
        >
            {/* Person Body */}
            <path
                d="M65 105 C 55 105, 45 115, 35 125 C 25 135, 30 150, 45 145 C 50 143, 60 135, 65 130 L 75 160 C 78 170, 90 170, 95 160 L 100 130 L 105 160 C 108 170, 120 170, 125 160 L 135 130 C 140 135, 150 143, 155 145 C 170 150, 175 135, 165 125 C 155 115, 145 105, 135 105 L 100 130 L 65 105 Z"
                fill="currentColor"
                className="text-primary"
            />
            {/* Simplified Person Abstract Representation */}
            <path
                d="M100 85 C 110 85, 115 75, 100 75 C 85 75, 90 85, 100 85"
                fill="currentColor"
                className="text-primary"
            />

            {/* Abstract Person Holding Trophy Construction */}
            <circle cx="100" cy="80" r="15" fill="currentColor" className="text-primary" />
            <path
                d="M75 110 Q 60 130 50 150 Q 70 140 85 115 Z"
                fill="currentColor"
                className="text-primary"
            />
            <path
                d="M125 110 Q 140 130 150 150 Q 130 140 115 115 Z"
                fill="currentColor"
                className="text-primary"
            />
            <path
                d="M85 115 L 80 170 Q 90 180 100 160 Q 110 180 120 170 L 115 115 Z"
                fill="currentColor"
                className="text-primary"
            />

            {/* Trophy */}
            <path d="M80 40 L 120 40 L 110 65 L 90 65 Z" fill="currentColor" className="text-amber-500" />
            <path d="M90 65 L 90 75 L 110 75 L 110 65 Z" fill="currentColor" className="text-amber-500" />

            {/* Stars */}
            <path d="M70 50 L 72 45 L 77 45 L 73 42 L 75 37 L 70 40 L 65 37 L 67 42 L 63 45 L 68 45 Z" fill="currentColor" className="text-amber-400" />
            <path d="M130 50 L 132 45 L 137 45 L 133 42 L 135 37 L 130 40 L 125 37 L 127 42 L 123 45 L 128 45 Z" fill="currentColor" className="text-amber-400" />
            <path d="M100 30 L 102 25 L 107 25 L 103 22 L 105 17 L 100 20 L 95 17 L 97 22 L 93 25 L 98 25 Z" fill="currentColor" className="text-amber-400" />

        </svg>
    );
}
