
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-6">
          <SidebarTrigger className="mr-4 lg:hidden" />
          <h1 className="text-lg font-black tracking-tight uppercase">POLÍTICA DE <span className="text-primary">PRIVACIDADE</span></h1>
        </div>
      </header>

      <div className="px-4 py-12 md:px-8 max-w-3xl mx-auto">
        <div className="prose prose-invert prose-gold max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Introdução</h2>
            <p className="text-muted-foreground">
              A Lazer Apostas Angola valoriza sua privacidade. Esta política descreve como coletamos e usamos informações quando você utiliza nosso aplicativo agregador de casas de apostas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Coleta de Informações</h2>
            <p className="text-muted-foreground">
              Não exigimos cadastro obrigatório para navegar. No entanto, coletamos dados técnicos básicos (modelo do dispositivo, versão do SO) para melhorar o desempenho e exibir anúncios relevantes via Google AdMob.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Links de Terceiros</h2>
            <p className="text-muted-foreground">
              Nosso aplicativo contém links para sites externos através de WebView. Ao acessar esses sites, você está sujeito às políticas de privacidade deles. Não controlamos e não somos responsáveis pelas práticas de terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Monetização e Cookies</h2>
            <p className="text-muted-foreground">
              Utilizamos o Google AdMob para exibir publicidade. O Google pode usar identificadores de publicidade para veicular anúncios personalizados. Você pode gerenciar essas preferências nas configurações do seu dispositivo Android.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Jogo Responsável</h2>
            <p className="text-muted-foreground">
              A Lazer Apostas Angola apoia o jogo responsável. Lembre-se que as apostas devem ser uma forma de entretenimento. Nunca aposte mais do que pode perder. Em Angola, o jogo é permitido apenas para maiores de 18 anos.
            </p>
          </section>

          <section className="pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground italic text-center">
              Última atualização: Outubro de 2023. Para dúvidas, entre em contato via nosso canal de suporte.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
