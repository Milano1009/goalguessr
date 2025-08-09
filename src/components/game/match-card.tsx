"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Wand2, Loader2, Check, X, Minus } from 'lucide-react';
import type { Match } from '@/lib/data';
import type { Prediction } from '@/lib/actions';
import { fetchPredictionInsights } from '@/lib/actions';
import { Avatar, AvatarImage } from '../ui/avatar';

type MatchCardProps = {
  match: Match;
  onSwipe: (direction: Prediction) => void;
  isTop: boolean;
  result: Prediction | null;
};

const swipeThreshold = 100;

export function MatchCard({ match, onSwipe, isTop, result }: MatchCardProps) {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInsightOpen, setIsInsightOpen] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const upOpacity = useTransform(y, [-200, -100], [0, 1]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isTop || result) return;
    const { offset } = info;
    if (offset.x > swipeThreshold) {
      onSwipe('HOME_WIN');
    } else if (offset.x < -swipeThreshold) {
      onSwipe('AWAY_WIN');
    } else if (offset.y < -swipeThreshold) {
      onSwipe('DRAW');
    }
  };

  const getAInsight = async () => {
    setIsLoadingInsight(true);
    setError(null);
    const res = await fetchPredictionInsights({
      matchId: match.id,
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
    });
    if (res.error) {
      setError(res.error);
    } else if(res.insights) {
      setAiInsight(res.insights);
      setIsInsightOpen(true);
    }
    setIsLoadingInsight(false);
  };
  
  const getResultOverlay = () => {
    if (!result) return null;
    let text = '';
    let icon = null;
    let colorClass = '';

    switch (result) {
        case 'HOME_WIN':
            text = `${match.homeTeam.name} to Win`;
            icon = <Check className="h-16 w-16" />;
            colorClass = 'bg-green-500/90';
            break;
        case 'AWAY_WIN':
            text = `${match.awayTeam.name} to Win`;
            icon = <Check className="h-16 w-16" />;
            colorClass = 'bg-green-500/90';
            break;
        case 'DRAW':
            text = 'Draw';
            icon = <Minus className="h-16 w-16" />;
            colorClass = 'bg-yellow-500/90';
            break;
    }
    
    return (
        <div className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl text-white font-bold text-3xl z-20 ${colorClass}`}>
            {icon}
            <p>{text}</p>
        </div>
    );
  };

  return (
    <>
      <motion.div
        className="absolute w-full h-full"
        style={{
          x,
          y,
          rotate,
          transformOrigin: 'bottom center',
          zIndex: isTop ? 10 : 1,
          pointerEvents: isTop ? 'auto' : 'none',
        }}
        drag={isTop && !result}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        onDragEnd={handleDragEnd}
        animate={isTop ? { y: 0, scale: 1, opacity: 1 } : { y: -30, scale: 0.9, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <Card className="w-full h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden select-none">
          {getResultOverlay()}
          <CardHeader className="relative h-40 bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-0">
             <Image src="https://placehold.co/600x400.png" layout="fill" objectFit="cover" alt="Soccer pitch" data-ai-hint="soccer field" />
             <div className="absolute inset-0 bg-black/30" />
             <Badge className="absolute top-4 right-4" variant="secondary">Today</Badge>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="flex items-center justify-around w-full">
              <div className="flex flex-col items-center space-y-2 w-1/3">
                <Avatar className="w-20 h-20 rounded-full border-4 border-white dark:border-gray-900">
                  <AvatarImage src={match.homeTeam.logo} alt={match.homeTeam.name} data-ai-hint="team logo" />
                </Avatar>
                <h3 className="font-bold text-lg text-center">{match.homeTeam.name}</h3>
              </div>
              <p className="text-4xl font-bold font-headline text-muted-foreground">vs</p>
              <div className="flex flex-col items-center space-y-2 w-1/3">
                <Avatar className="w-20 h-20 rounded-full border-4 border-white dark:border-gray-900">
                  <AvatarImage src={match.awayTeam.logo} alt={match.awayTeam.name} data-ai-hint="team logo" />
                </Avatar>
                <h3 className="font-bold text-lg text-center">{match.awayTeam.name}</h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Premier League</p>
          </CardContent>
          <CardFooter className="p-4 bg-slate-50 dark:bg-slate-800/50">
            <Button variant="outline" className="w-full font-bold" onClick={getAInsight} disabled={isLoadingInsight}>
                {isLoadingInsight ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Wand2 className="mr-2 h-4 w-4 text-primary" />
                )}
                Get AI Insight
            </Button>
          </CardFooter>
          <motion.div style={{ opacity: useTransform(x, [-50, 0, 50], [1, 0, 0])}} className="absolute top-1/2 left-8 -translate-y-1/2 -rotate-12 bg-red-500 text-white font-bold py-2 px-6 rounded-lg border-2 border-white shadow-lg text-2xl font-headline">AWAY</motion.div>
          <motion.div style={{ opacity: useTransform(x, [-50, 0, 50], [0, 0, 1])}} className="absolute top-1/2 right-8 -translate-y-1/2 rotate-12 bg-primary text-white font-bold py-2 px-6 rounded-lg border-2 border-white shadow-lg text-2xl font-headline">HOME</motion.div>
          <motion.div style={{ opacity: useTransform(y, [-50, 0], [1, 0]) }} className="absolute top-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black font-bold py-2 px-6 rounded-lg border-2 border-white shadow-lg text-2xl font-headline">DRAW</motion.div>
        </Card>
      </motion.div>
      <Dialog open={isInsightOpen} onOpenChange={setIsInsightOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline">
              <Wand2 className="h-5 w-5 text-primary" />
              AI-Powered Insight
            </DialogTitle>
            <DialogDescription>
              Here's some analysis to help your prediction for {match.homeTeam.name} vs {match.awayTeam.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {error ? (
                 <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : (
                <p className="text-sm text-foreground">{aiInsight}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
