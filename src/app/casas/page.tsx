
"use client"

import { useState } from "react";
import { bettingHouses } from "@/lib/betting-data";
import { HouseCard } from "@/components/betting/house-card";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CasasPage() {
  const [search, setSearch] = useState("");

  const filteredHouses = bettingHouses.filter(h => 
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight">TODAS AS <span className="text-primary">CASAS</span></h1>
        </div>
      </header>

      <div className="px-4 py-8 md:px-8 space-y-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por nome ou vantagem (ex: Odds, Bônus)..." 
              className="pl-10 h-12 bg-card border-border"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-12 gap-2 border-border bg-card">
            <SlidersHorizontal className="h-4 w-4" />
            Filtros
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredHouses.length > 0 ? (
            filteredHouses.map(house => (
              <HouseCard key={house.id} house={house} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center space-y-4">
              <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <Search className="h-8 w-8" />
              </div>
              <p className="text-muted-foreground">Nenhuma casa encontrada para sua busca.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
