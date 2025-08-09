import { GoogleLoginButton } from '@/components/auth/google-login-button';
import { SoccerBallIcon } from '@/components/icons/soccer-ball-icon';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-background to-blue-200/50 dark:to-blue-900/20 p-4">
      <div className="text-center space-y-6">
        <div className="inline-block p-4 bg-white/20 dark:bg-black/20 rounded-full shadow-lg backdrop-blur-sm">
          <SoccerBallIcon className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-foreground">
          GoalGetter
        </h1>
        <p className="max-w-md text-lg text-muted-foreground font-medium">
          The ultimate soccer prediction game. Swipe right for a home win, left for away, or up for a draw.
        </p>
        <div className="flex justify-center pt-4">
          <GoogleLoginButton />
        </div>
        <p className="text-xs text-muted-foreground/80 pt-8">
          Climb the leaderboards and become a prediction legend.
        </p>
      </div>
    </main>
  );
}
