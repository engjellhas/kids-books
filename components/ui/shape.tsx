import { cn } from "@/lib/utils";

interface ShapeProps {
    className?: string;
    variant?: "circle" | "blob" | "pill";
    color?: "primary" | "secondary" | "accent" | "chart-1" | "chart-2" | "chart-3" | "chart-4" | "chart-5";
    size?: "sm" | "md" | "lg" | "xl";
    blur?: boolean;
}

export function Shape({ className, variant = "circle", color = "primary", size = "md", blur = false }: ShapeProps) {
    const sizeClasses = {
        sm: "w-16 h-16",
        md: "w-32 h-32",
        lg: "w-64 h-64",
        xl: "w-96 h-96",
    };

    const colorClasses = {
        primary: "bg-primary",
        secondary: "bg-secondary",
        accent: "bg-accent",
        "chart-1": "bg-chart-1",
        "chart-2": "bg-chart-2",
        "chart-3": "bg-chart-3",
        "chart-4": "bg-chart-4",
        "chart-5": "bg-chart-5",
    };

    const variantClasses = {
        circle: "rounded-full",
        pill: "rounded-full aspect-[2/1]",
        blob: "rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%]",
    };

    return (
        <div
            className={cn(
                "absolute -z-10 opacity-20",
                sizeClasses[size],
                colorClasses[color],
                variantClasses[variant],
                blur && "blur-3xl",
                className
            )}
        />
    );
}
