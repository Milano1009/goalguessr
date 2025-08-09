import { SwipeDeck } from "@/components/game/swipe-deck";
import { matches } from "@/lib/data";
import { SoccerBallIcon } from "@/components/icons/soccer-ball-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";

export default function PlayPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background dark:bg-gray-950/50">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center gap-2">
            <SoccerBallIcon className="w-6 h-6 text-primary" />
            <span className="font-bold font-headline text-lg">GoalGetter</span>
          </div>
          <Avatar>
            <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="user avatar" />
            <AvatarFallback>
                <User />
            </AvatarFallback>
          </Avatar>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <SwipeDeck matches={matches} />
      </main>
    </div>
  );
}
