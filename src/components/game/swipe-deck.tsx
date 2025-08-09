"use client";

import { useState, useMemo } from 'react';
import type { Match } from '@/lib/data';
import { MatchCard } from './match-card';
import { recordPrediction, type Prediction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

type SwipeDeckProps = {
  matches: Match[];
};

export function SwipeDeck({ matches: initialMatches }: SwipeDeckProps) {
  const [matches, setMatches] = useState(initialMatches);
  const [swiped, setSwiped] = useState<Match[]>([]);
  const [showResults, setShowResults] = useState<{[key: string]: Prediction | null}>({});

  const handleSwipe = (match: Match, direction: Prediction) => {
    recordPrediction(match.id, direction);
    setShowResults(prev => ({...prev, [match.id]: direction}));

    setTimeout(() => {
        setMatches((prev) => prev.filter((m) => m.id !== match.id));
        setSwiped((prev) => [match, ...prev]);
        setShowResults(prev => ({...prev, [match.id]: null}));
    }, 1000); // Allow time for result to be shown
  };
  
  const resetDeck = () => {
    setMatches(initialMatches);
    setSwiped([]);
  }

  const activeMatches = useMemo(() => matches.slice(0, 2).reverse(), [matches]);

  if (matches.length === 0) {
    return (
        <Card className="w-full max-w-sm h-[500px] flex flex-col items-center justify-center text-center p-8 shadow-2xl rounded-2xl">
            <CardContent className='flex flex-col items-center justify-center text-center p-0'>
                <h2 className="text-2xl font-bold font-headline mb-4">All Matches Predicted!</h2>
                <p className="text-muted-foreground mb-6">You're on the ball! Come back tomorrow for a new set of fixtures.</p>
                <Button onClick={resetDeck} >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Play Again
                </Button>
            </CardContent>
        </Card>
    )
  }

  return (
    <div className="relative w-full max-w-sm h-[500px] flex items-center justify-center">
      {activeMatches.map((match, index) => (
        <MatchCard
          key={match.id}
          match={match}
          onSwipe={(direction) => handleSwipe(match, direction)}
          isTop={index === activeMatches.length - 1}
          result={showResults[match.id] ?? null}
        />
      ))}
    </div>
  );
}
