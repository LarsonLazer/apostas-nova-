
"use client"

import { useState } from "react";
import { smartPromotionSummarizer, SmartPromotionSummarizerOutput } from "@/ai/flows/smart-promotion-summarizer-flow";
import { mockPromos } from "@/lib/betting-data";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, Gift, CheckCircle2, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PromocoesPage() {
  const [summaries, setSummaries] = useState<Record<string, SmartPromotionSummarizerOutput>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const handleSummarize = async (house: string, text: string) => {
    setLoading(prev => ({ ...prev, [house]: true }));
    try {
      const result = await smartPromotionSummarizer({
        bettingHouseName: house,
        promotionText: text
      });
      setSummaries(prev => ({ ...prev, [house]: result }));
    } catch (error) {
      console.error("Failed to summarize:", error);
    } finally {
      setLoading(prev => ({ ...prev, [house]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight">PROMOÇÕES <span className="text-primary">VIP</span></h1>
        </div>
      </header>

      <div className="px-4 py-8 md:px-8 max-w-5xl mx-auto space-y-10">
        <section className="text-center space-y-4">
          <Badge className="bg-primary/20 text-primary border-primary/30">GEN AI POWERED</Badge>
          <h2 className="text-4xl font-black tracking-tighter">DESCOMPLIQUE OS <br/><span className="text-primary">BÔNUS DE APOSTAS</span></h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Nossa inteligência artificial analisa os termos e condições gigantescos e te entrega apenas o que importa: como ganhar e quanto apostar.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8">
          {mockPromos.map((promo) => (
            <Card key={promo.house} className="border-border bg-card overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between bg-muted/30 border-b border-border">
                <div>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Gift className="h-5 w-5 text-primary" />
                    {promo.house}
                  </CardTitle>
                  <CardDescription>Bônus de Boas-vindas</CardDescription>
                </div>
                {!summaries[promo.house] && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={loading[promo.house]}
                    onClick={() => handleSummarize(promo.house, promo.text)}
                    className="border-primary text-primary hover:bg-primary/10 gap-2"
                  >
                    {loading[promo.house] ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    EXPLICAR BÔNUS
                  </Button>
                )}
              </CardHeader>
              <CardContent className="p-6">
                {!summaries[promo.house] ? (
                  <div className="space-y-4">
                    <p className="text-sm italic text-muted-foreground line-clamp-2">
                      "{promo.text}"
                    </p>
                    <div className="p-4 rounded-lg bg-muted/20 border border-dashed border-border flex items-center justify-center">
                      <p className="text-xs text-muted-foreground">Clique em "Explicar Bônus" para uma análise detalhada.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary">RESUMO DA IA</h4>
                      <p className="text-sm leading-relaxed text-foreground/90 font-medium">
                        {summaries[promo.house].summary}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary">TERMOS CHAVE</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {summaries[promo.house].keyTerms.map((term, i) => (
                          <div key={i} className="flex items-start gap-2 bg-muted/40 p-3 rounded-lg border border-border">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-xs">{term}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full bg-primary text-primary-foreground font-bold group">
                      REIVINDICAR AGORA
                      <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
