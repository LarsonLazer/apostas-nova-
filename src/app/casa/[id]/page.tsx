
"use client"

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { bettingHouses } from "@/lib/betting-data";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  RefreshCcw, 
  ShieldCheck, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Home
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function HouseWebView() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  
  const house = bettingHouses.find(h => h.id === id);

  useEffect(() => {
    if (loading) {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setLoading(false);
            return 100;
          }
          return prev + 5;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [loading]);

  if (!house) return <div>House not found</div>;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0a0a0c]">
      {/* WebView Toolbar */}
      <header className="flex h-14 items-center justify-between px-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.back()}
            className="h-9 w-9"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex flex-col">
            <span className="text-sm font-bold truncate max-w-[120px]">{house.name}</span>
            <div className="flex items-center gap-1">
              <ShieldCheck className="h-2 w-2 text-green-500" />
              <span className="text-[10px] text-muted-foreground">Conexão Segura</span>
            </div>
          </div>
        </div>

        <div className="flex items-center bg-muted/50 border border-border px-3 py-1.5 rounded-full max-w-[300px] flex-1 mx-4 hidden sm:flex">
          <RefreshCcw className={`h-3 w-3 mr-2 text-muted-foreground ${loading ? 'animate-spin' : ''}`} />
          <span className="text-[10px] truncate text-muted-foreground">{house.url}</span>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <ChevronLeft className="h-5 w-5 opacity-50" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <ChevronRight className="h-5 w-5 opacity-50" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => router.push('/')}>
            <Home className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Loading Progress Bar */}
      {loading && (
        <Progress value={progress} className="h-1 rounded-none bg-transparent" />
      )}

      {/* Simulated WebView Content */}
      <div className="flex-1 relative bg-white">
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background text-foreground">
            <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4" />
            <p className="text-sm font-bold tracking-widest text-primary">LAZER APOSTAS</p>
            <p className="text-xs text-muted-foreground mt-2">Acessando {house.name}...</p>
          </div>
        )}
        
        <iframe 
          src={house.url} 
          className="w-full h-full border-none"
          title={`${house.name} Betting Site`}
          onLoad={() => setLoading(false)}
        />
        
        {/* Floating Overlay Info (Optional UX touch) */}
        {!loading && (
          <div className="absolute bottom-4 right-4 z-20">
             <Button className="rounded-full shadow-lg bg-primary text-primary-foreground font-bold hover:scale-105 transition-transform">
               <ExternalLink className="h-4 w-4 mr-2" />
               Site Oficial
             </Button>
          </div>
        )}
      </div>
    </div>
  );
}
