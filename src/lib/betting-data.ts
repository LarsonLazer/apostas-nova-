
import { PlaceHolderImages } from "./placeholder-images";

export interface BettingHouse {
  id: string;
  name: string;
  logo: string;
  description: string;
  url: string;
  rating: number;
  tags: string[];
}

export const bettingHouses: BettingHouse[] = [
  {
    id: "betano",
    name: "Betano",
    logo: PlaceHolderImages.find(img => img.id === 'betano-logo')?.imageUrl || "",
    description: "Uma das maiores casas de apostas do mundo, agora em Angola com as melhores odds.",
    url: "https://www.betano.co.ao",
    rating: 4.9,
    tags: ["Odds Altas", "Live Stream"]
  },
  {
    id: "888bet",
    name: "888bet",
    logo: PlaceHolderImages.find(img => img.id === '888bet-logo')?.imageUrl || "",
    description: "Líder em inovação e experiência de usuário, focada totalmente no mercado angolano.",
    url: "https://www.888bet.co.ao",
    rating: 4.8,
    tags: ["Mobile First", "Cashout"]
  },
  {
    id: "1xbet",
    name: "1xBet",
    logo: PlaceHolderImages.find(img => img.id === '1xbet-logo')?.imageUrl || "",
    description: "Variedade infinita de mercados e eventos esportivos para todos os gostos.",
    url: "https://1xbet.com.ao",
    rating: 4.7,
    tags: ["Mercados", "Bonus VIP"]
  },
  {
    id: "betway",
    name: "Betway",
    logo: PlaceHolderImages.find(img => img.id === 'betway-logo')?.imageUrl || "",
    description: "Segurança e rapidez nos pagamentos em Kwanza. Aposte com confiança.",
    url: "https://www.betway.co.ao",
    rating: 4.8,
    tags: ["Seguro", "Suporte 24/7"]
  },
  {
    id: "elephantbet",
    name: "Elephant Bet",
    logo: "https://picsum.photos/seed/elephantbet/200/200",
    description: "Casa moderna com foco em apostas esportivas e mercados populares em Angola.",
    url: "https://elephantbetzone.com/",
    rating: 4.6,
    tags: ["Apostas ao Vivo", "Futebol"]
  },
  {
    id: "premierbet",
    name: "Premier Bet",
    logo: "https://picsum.photos/seed/premierbet/200/200",
    description: "Marca conhecida por forte presença em Angola e promoções constantes.",
    url: "https://premierbetzone.co.ao/",
    rating: 4.7,
    tags: ["Promoções", "Popular"]
  }
];

export const mockPromos = [
  {
    house: "Betano",
    text: "Receba 100% de bônus no seu primeiro depósito até 50.000 KZ. Requisito de aposta de 5x em odds mínimas de 1.65. Válido por 30 dias após o cadastro."
  },
  {
    house: "888bet",
    text: "Aposta Grátis de Boas-vindas! Deposite 5.000 KZ e ganhe 10.000 KZ em free bets para usar em qualquer mercado de futebol angolano ou internacional."
  },
  {
    house: "1xBet",
    text: "Bônus de Sexta-feira Afortunada: 100% de bônus em depósitos feitos às sextas. Rollover de 3x em apostas acumuladoras com pelo menos 3 seleções."
  }
];
