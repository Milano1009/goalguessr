import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function SoccerBallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("lucide lucide-futbol", props.className)}
    >
      <path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Z" />
      <path d="m15.6 6.3-3.2 2.7-3.3-2.7" />
      <path d="M12 12.2 8.9 9.3l.2-3.8 6.2 0 .2 3.8-3.2 2.9z" />
      <path d="M17.9 13.1 15 11l2.5-2.2" />
      <path d="M21.2 13.1h-3.9l-2-2.3h4.6c.3 0 .6.3.5.6Z" />
      <path d="M6.1 13.1 9 11 6.5 8.8" />
      <path d="M2.8 13.1h3.9l2-2.3H4.1c-.3 0-.6.3-.5.6Z" />
      <path d="M12 22a10 10 0 0 0 5-1.7l-2.4-4-2.6 3-2.6-3-2.4 4a10 10 0 0 0 5 1.7Z" />
    </svg>
  );
}
