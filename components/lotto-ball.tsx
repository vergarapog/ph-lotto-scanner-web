import { cn } from "@/lib/utils"

interface LottoBallProps {
  number: number
  isMatched?: boolean
  size?: "sm" | "md" | "lg"
}

export function LottoBall({ number, isMatched = false, size = "md" }: LottoBallProps) {
  const sizeClasses = {
    sm: "h-10 w-10 text-sm",
    md: "h-14 w-14 text-lg",
    lg: "h-20 w-20 text-2xl",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-bold shadow-lg",
        sizeClasses[size],
        isMatched ? "bg-accent text-accent-foreground ring-4 ring-accent/30" : "bg-primary text-primary-foreground",
      )}
    >
      {number}
    </div>
  )
}
