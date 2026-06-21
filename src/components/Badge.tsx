import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
};

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-white/76">
      {children}
    </span>
  );
}
