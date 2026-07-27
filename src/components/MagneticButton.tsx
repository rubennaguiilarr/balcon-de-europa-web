import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = "primary",
  size = "md",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });
  const tx = useTransform(sx, (v) => v);
  const ty = useTransform(sy, (v) => v);

  const handleMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.3);
    y.set(relY * 0.3);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "relative inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-colors duration-300 select-none whitespace-nowrap";
  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-[15px]",
  };
  const variants = {
    primary:
      "bg-[color:var(--sea)] text-white hover:bg-[color:var(--sand)] hover:text-[color:var(--ink)]",
    outline:
      "border border-white/50 text-white hover:bg-white hover:text-[color:var(--ink)]",
    ghost:
      "text-[color:var(--ink)] hover:text-[color:var(--sea)]",
  };

  const content = (
    <motion.span style={{ x: tx, y: ty }} className="inline-flex items-center gap-2">
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as never}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(base, sizes[size], variants[variant], className)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as never}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      {content}
    </motion.button>
  );
}
