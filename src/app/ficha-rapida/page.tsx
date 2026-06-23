"use client"

import { useMemo, useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { bettingHouses } from "@/lib/betting-data";
import { PlusCircle, Trash2, Wallet } from "lucide-react";

type QuickBet = {
  house: string;
  event: string;
  market: string;
  odd: number;
  stake: number;
};

export default function FichaRapidaPage() {
  const [house, setHouse] = useState(bettingHouses[0]?.name || "");
  const [event, setEvent] = useState("");
  const [market, setMarket] = useState("");
  const [odd, setOdd] = useState("");
  const [stake, setStake] = useState("");
  const [bets, setBets] = useState<QuickBet[]>([]);

  const estimatedReturn = useMemo(() => {
    const oddValue = Number(odd);
    const stakeValue = Number(stake);
    if (!Number.isFinite(oddValue) || !Number.isFinite(stakeValue)) return 0;
    return oddValue * stakeValue;
  }, [odd, stake]);

  const totalPotential = useMemo(
    () => bets.reduce((sum, bet) => sum + bet.odd * bet.stake, 0),
    [bets]
  );

  const addBet = () => {
    const oddValue = Number(odd);
    const stakeValue = Number(stake);

    if (!house || !event || !market || Number.isNaN(oddValue) || Number.isNaN(stakeValue) || oddValue <= 0 || stakeValue <= 0) {
      return;
    }

    setBets((current) => [
      ...current,
      {
        house,
        event,
        market,
        odd: oddValue,
        stake: stakeValue,
      },
    ]);

    setEvent("");
    setMarket("");
    setOdd("");
    setStake("");
  };

  const removeBet = (index: number) => {
    setBets((current) => current.filter((_, idx) => idx !== index));
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight">FICHA <span className="text-primary">RÁPIDA</span></h1>
        </div>
      </header>

      <div className="px-4 py-8 md:px-8 space-y-6 max-w-7xl mx-auto">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Criar aposta rápida</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Casa</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={house}
                    onChange={(e) => setHouse(e.target.value)}
                  >
                    {bettingHouses.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Evento</label>
                  <Input
                    placeholder="Ex: Angola x Moçambique"
                    value={event}
                    onChange={(e) => setEvent(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mercado</label>
                  <Input
                    placeholder="Ex: 1X / Over 2.5 / Ambas Marcam"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Odd</label>
                  <Input
                    type="number"
                    step="0.01"
                    min="1"
                    placeholder="1.80"
                    value={odd}
                    onChange={(e) => setOdd(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Valor da aposta</label>
                <Input
                  type="number"
                  min="1"
                  placeholder="500"
                  value={stake}
                  onChange={(e) => setStake(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-3 rounded-xl bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Retorno estimado</p>
                  <p className="text-2xl font-black">{estimatedReturn.toFixed(2)} KZ</p>
                </div>
                <Button onClick={addBet} className="gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Adicionar à ficha
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Resumo da ficha</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 rounded-xl bg-primary/10 p-4">
                <Wallet className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Total potencial</p>
                  <p className="text-2xl font-black">{totalPotential.toFixed(2)} KZ</p>
                </div>
              </div>
              <div className="space-y-3">
                {bets.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nenhuma seleção adicionada ainda.</p>
                ) : (
                  bets.map((bet, index) => (
                    <div key={`${bet.house}-${bet.event}-${index}`} className="rounded-xl border border-border p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold">{bet.event}</p>
                          <p className="text-xs text-muted-foreground">{bet.market}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeBet(index)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <Badge variant="secondary">{bet.house}</Badge>
                        <span className="text-sm font-bold">{bet.odd.toFixed(2)} odds</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}