
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, ShieldCheck, Globe } from "lucide-react";

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background">
       <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight uppercase">SOBRE O <span className="text-primary">APP</span></h1>
        </div>
      </header>

      <div className="px-4 py-12 md:px-8 max-w-4xl mx-auto space-y-16">
        <section className="text-center space-y-6">
          <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center text-primary-foreground font-black text-4xl mx-auto shadow-2xl shadow-primary/20">
            L
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-black tracking-tighter">LAZER APOSTAS ANGOLA</h2>
            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">As melhores casas em um só lugar</p>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Somos a primeira plataforma agregadora focada exclusivamente no mercado de apostas de Angola. 
            Nossa missão é fornecer segurança, transparência e as melhores oportunidades para o apostador angolano.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Transparência Total</h3>
              <p className="text-sm text-muted-foreground">
                Listamos apenas casas de apostas verificadas e licenciadas, garantindo que seu dinheiro esteja sempre seguro.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Foco no Usuário</h3>
              <p className="text-sm text-muted-foreground">
                Criamos ferramentas como o Summarizador de Bônus IA para facilitar sua vida e aumentar suas chances.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Comunidade Viva</h3>
              <p className="text-sm text-muted-foreground">
                Milhares de angolanos usam nossa plataforma diariamente para encontrar as melhores cotações do mercado.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Kwanza em Primeiro</h3>
              <p className="text-sm text-muted-foreground">
                Priorizamos plataformas que aceitam depósitos via Multicaixa e pagamentos em Kwanza sem taxas ocultas.
              </p>
            </CardContent>
          </Card>
        </div>

        <section className="bg-muted/30 p-8 rounded-2xl border border-border text-center space-y-6">
          <h3 className="text-2xl font-black">NOSSA VISÃO</h3>
          <p className="text-muted-foreground italic text-lg">
            "Ser a porta de entrada definitiva para o entretenimento esportivo em Angola, promovendo o jogo responsável e a diversão inteligente."
          </p>
        </section>
      </div>
    </div>
  );
}
