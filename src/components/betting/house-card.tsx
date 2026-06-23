
"use client"

import { BettingHouse } from "@/lib/betting-data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HouseCardProps {
  house: BettingHouse;
}

export function HouseCard({ house }: HouseCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 p-2 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-500">
            <Image 
              src={house.logo} 
              alt={house.name} 
              width={64} 
              height={64} 
              className="object-contain"
              data-ai-hint="logo icon"
            />
          </div>
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/20">
            <Star className="h-3 w-3 fill-primary" />
            <span className="text-xs font-bold">{house.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{house.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {house.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {house.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="bg-muted text-[10px] font-medium border-transparent">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="p-0 border-t border-border">
        <Link 
          href={`/casa/${house.id}`} 
          className="w-full"
        >
          <Button 
            className="w-full h-14 rounded-none bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm tracking-wide gap-2 group/btn"
          >
            ACESSAR SITE
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
