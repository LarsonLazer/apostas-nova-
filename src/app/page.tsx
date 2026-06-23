
import { bettingHouses } from "@/lib/betting-data";
import { HouseCard } from "@/components/betting/house-card";
import { AdBanner } from "@/components/shared/ad-banner";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Gift, Zap, TrendingUp } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-banner')?.imageUrl || "";

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <div className="flex-1">
            <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
              <span className="text-primary">LAZER</span>
              <span className="hidden sm:inline">APOSTAS ANGOLA</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end">
               <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">Status</span>
               <span className="text-[10px] text-green-500 font-bold animate-pulse">LIVE FEED</span>
             </div>
          </div>
        </div>
      </header>

      <section className="relative w-full h-[240px] md:h-[320px] overflow-hidden">
        <Image 
          src={heroImage} 
          alt="Lazer Apostas Hero" 
          fill 
          className="object-cover brightness-50"
          data-ai-hint="betting sports"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 max-w-4xl">
          <Badge className="w-fit mb-4 bg-primary text-primary-foreground font-bold px-3 py-1">#1 EM ANGOLA</Badge>
          <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight tracking-tighter">
            AS MELHORES CASAS DE <br/>
            <span className="text-primary underline decoration-2 underline-offset-8">APOSTAS DE ANGOLA</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-lg font-medium">
            Sua central de confiança para encontrar bônus exclusivos, odds reais e segurança total nas suas apostas em Kwanza.
          </p>
        </div>
      </section>

      <div className="px-4 py-8 md:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Atualizações em Tempo Real</p>
              <p className="text-xs text-muted-foreground">Odds e promoções atualizadas</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Gift className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Bônus Exclusivos</p>
              <p className="text-xs text-muted-foreground">Promoções VIP para usuários Lazer</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-sm">Odds Verificadas</p>
              <p className="text-xs text-muted-foreground">As melhores cotações do mercado</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black tracking-tight border-l-4 border-primary pl-4">CASAS EM DESTAQUE</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bettingHouses.map(house => (
              <HouseCard key={house.id} house={house} />
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 w-full left-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border lg:pl-64">
        <AdBanner />
      </div>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${className}`}>
      {children}
    </div>
  );
}
