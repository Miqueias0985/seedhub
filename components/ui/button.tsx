import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "ghost" | "outline" };
export const Button = forwardRef<HTMLButtonElement, Props>(({ className, variant = "default", ...props }, ref) => <button ref={ref} className={cn("inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", variant === "default" && "bg-primary text-primary-foreground hover:opacity-90", variant === "ghost" && "hover:bg-muted", variant === "outline" && "border bg-background hover:bg-muted", className)} {...props} />);
Button.displayName = "Button";
