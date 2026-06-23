"use client";

import { useEffect, useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, BarChart3, Gift, Users } from "lucide-react";

const defaultStats = [
  {
    label: "Usuários ativos",
    value: "1,248",
    change: "+12.4%",
    icon: Users,
  },
  {
    label: "Promoções em destaque",
    value: "18",
    change: "+3 novas",
    icon: Gift,
  },
  {
    label: "Receita estimada",
    value: "KZ 84.5k",
    change: "+8.1%",
    icon: BarChart3,
  },
];

const defaultRecentPromoItems = [
  { house: "Betano", text: "Bônus de boas-vindas com 50% no primeiro depósito." },
  { house: "Elephant Bet", text: "Promoção de odds especiais para jogos ao vivo." },
  { house: "Premier Bet", text: "Campanha de cashback para usuários novos." },
];

export default function AdminPage() {
  const [stats, setStats] = useState(defaultStats);
  const [recentPromoItems, setRecentPromoItems] = useState(defaultRecentPromoItems);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await fetch("/api/admin/site-data");
        if (!res.ok) {
          return;
        }

        const data = await res.json();
        setStats(data.stats || defaultStats);
        setRecentPromoItems(data.recentPromoItems || defaultRecentPromoItems);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight">PAINEL <span className="text-primary">ADMIN</span></h1>
        </div>
      </header>

      <div className="px-4 py-8 md:px-8 space-y-6 max-w-7xl mx-auto">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((item) => (
            <Card key={item.label} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <h2 className="mt-2 text-3xl font-black">{item.value}</h2>
                  </div>
                  <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-500">
                  <ArrowUpRight className="h-4 w-4" />
                  <span>{item.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Promoções recentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <p className="text-sm text-muted-foreground">Carregando dados do painel...</p>
              ) : (
                recentPromoItems.map((item) => (
                  <div key={item.house} className="rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.house}</p>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                      </div>
                      <Badge variant="secondary">Ativa</Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Ações rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-between">
                Nova promoção
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                Editar casas
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                Exportar relatório
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}