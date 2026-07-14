// bancoDeDados/anuncios.ts

export interface Announcement {
  id: string;          // ID PK (Chave Primária do Anúncio)
  dataInicio: string;  // Data de início da veiculação
  dataFim: string;     // Data de término
  comercioId: string;  // Comércio FK (ID correspondente à sua lista de lojas)
  precoPromo: number;  // Preço anunciado do produto/serviço
  precoAntigo: number; //Preço antigo do produto
  titulo: string;      // Título chamativo do anúncio
  descricao: string;   // Detalhes da oferta
  imagem: string;      // URL da foto do anúncio/oferta
}

export const ANUNCIOS: Announcement[] = [
  // ----------------------------------------------------
  // PRODUTOS
  // ----------------------------------------------------
  {
    id: "101",
    titulo: "Bolo de Cenoura com Vulcão de Chocolate",
    descricao: "O clássico da Vovó com uma cobertura quentinha irresistível. Perfeito para o café da tarde!",
    precoPromo: 32.00,
    precoAntigo: 45.90,
    dataInicio: "2026-07-10",
    dataFim: "2026-07-25",
    comercioId: "1", // FK -> Bolos da Vovó
    imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80",
  },
  {
    id: "102",
    titulo: "Almoço Executivo + Bebida Grátis",
    descricao: "Peça nosso famoso Comercial de Alcatra Acebolada e ganhe um suco natural de laranja.",
    precoPromo: 38.90,
    precoAntigo: 49.90,
    dataInicio: "2026-07-01",
    dataFim: "2026-07-31",
    comercioId: "2", // FK -> Restaurante Sabor Caseiro
    imagem: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: "103",
    titulo: "Cimento CP-II Itaú (Saco 50kg)",
    descricao: "Promoção imbatível para a sua reforma. Cimento de alta resistência com o menor preço da região.",
    precoPromo: 29.90,
    precoAntigo: 35.50,
    dataInicio: "2026-07-12",
    dataFim: "2026-07-18",
    comercioId: "3", // FK -> Depósito ConstruLar
    imagem: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80",
  },
  {
    id: "104",
    titulo: "Fone Headphone Bluetooth ANC",
    descricao: "Cancelamento ativo de ruído, bateria de 40 horas e som premium extremamente limpo. 15% OFF!",
    precoPromo: 249.90,
    precoAntigo: 299.90,
    dataInicio: "2026-07-13",
    dataFim: "2026-07-20",
    comercioId: "4", // FK -> Tech Store
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  },

  // ----------------------------------------------------
  // SERVIÇOS
  // ----------------------------------------------------
  {
    id: "105",
    titulo: "Pacote Mensal: Aula de Ritmos",
    descricao: "Perca calorias se divertindo! Aulas de segunda e quarta com ritmos latinos, pop e axé.",
    precoPromo: 110.00,
    precoAntigo: 175.90,
    dataInicio: "2026-07-01",
    dataFim: "2026-08-01",
    comercioId: "5", // FK -> Dance Studio
    imagem: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=600&q=80",
  },
  {
    id: "106",
    titulo: "Curso Intensivo de Conversação",
    descricao: "Fale inglês sem medo. Aulas dinâmicas focadas no mercado de trabalho e viagens. Matrícula Grátis!",
    precoPromo: 199.00,
    precoAntigo: 220.90,
    dataInicio: "2026-07-10",
    dataFim: "2026-07-31",
    comercioId: "6", // FK -> English Plus
    imagem: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
  },
  {
    id: "107",
    titulo: "Plano Trimestral com Consultoria",
    descricao: "Acesso livre à musculação + avaliação física + treino personalizado montado por nossos profissionais.",
    precoPromo: 99.90,
    precoAntigo: 120.90,
    dataInicio: "2026-07-01",
    dataFim: "2026-08-15",
    comercioId: "9", // FK -> Academia Fitness
    imagem: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
  },
  {
    id: "108",
    titulo: "Banho & Tosa Especial + Hidratação",
    descricao: "Seu pet cheiroso e relaxado. Usamos produtos hipoalergênicos de alta qualidade. Agende um horário!",
    precoPromo: 75.00,
    precoAntigo: 90.00,
    dataInicio: "2026-07-13",
    dataFim: "2026-07-27",
    comercioId: "10", // FK -> Pet Shop Amigo Fiel
    imagem: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&q=80",
  }
];