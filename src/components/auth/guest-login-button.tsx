"use client";

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { User } from 'lucide-react';

export function GuestLoginButton() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/play');
  };

  return (
    <Button 
      onClick={handleLogin} 
      size="lg" 
      className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      <User className="mr-3" />
      <span className="font-bold">Play as Guest</span>
    </Button>
  );
}
