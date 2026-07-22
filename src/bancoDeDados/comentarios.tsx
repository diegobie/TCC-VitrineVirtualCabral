// bancoDeDados/comentarios.ts

// 1. Definição da Interface do Comentário
export interface comentario {
  id: string;          // ID PK (Chave Primária da Avaliação)
  comercioId: string;  // Comércio FK (ID correspondente ao comércio avaliado)
  autor: string;       // Nome do cliente que comentou
  //fotoAutor: string;   // Foto de perfil do cliente
  rating: number;      // Nota dada de 1 a 5 estrelas
  data: string;        // Data em que o comentário foi feito
  texto: string;       // Texto da avaliação
}

// 2. Simulação dos Comentários dos Clientes
export const COMENTARIOS: comentario[] = [
  // ----------------------------------------------------
  // COMENTÁRIOS: Bolos da Vovó (ID: '1' - Nota Geral: 5)
  // ----------------------------------------------------
  {
    id: "201",
    comercioId: "1",
    autor: "Mariana Souza",
    //fotoAutor: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    data: "12/07/2026",
    texto: "O bolo de cenoura com calda quente é simplesmente divino! Lembra muito a minha infância. Atendimento impecável."
  },
  {
    id: "202",
    comercioId: "1",
    autor: "Carlos Eduardo",
    //fotoAutor: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    rating: 5,
    data: "05/07/2026",
    texto: "Ambiente super aconchegante e o bolo de coco gelado estava extremamente molhadinho. Recomendo muito!"
  },

  // ----------------------------------------------------
  // COMENTÁRIOS: Restaurante Sabor Caseiro (ID: '2' - Nota Geral: 4)
  // ----------------------------------------------------
  {
    id: "203",
    comercioId: "2",
    autor: "Beatriz Ramos",
    //fotoAutor: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 4,
    data: "14/07/2026",
    texto: "Comida muito saborosa e bem temperada, com aquele gostinho de casa mesmo. Só achei que o atendimento demorou um pouquinho por estar cheio."
  },
  {
    id: "204",
    comercioId: "2",
    autor: "Fernando Lima",
    //fotoAutor: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    rating: 4,
    data: "28/06/2026",
    texto: "Ótimo custo-benefício! O prato comercial serve muito bem e os ingredientes são super frescos."
  },

  // ----------------------------------------------------
  // COMENTÁRIOS: Tech Store (ID: '4' - Nota Geral: 5)
  // ----------------------------------------------------
  {
    id: "205",
    comercioId: "4",
    autor: "Roberto Antunes",
    //fotoAutor: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    data: "10/07/2026",
    texto: "Melhor loja de tecnologia da região. Os vendedores realmente entendem do assunto e me ajudaram a escolher o melhor fone de ouvido."
  },
  {
    id: "206",
    comercioId: "4",
    autor: "Amanda Rocha",
    //fotoAutor: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    rating: 5,
    data: "01/07/2026",
    texto: "Comprei pelo site para retirar na loja e o processo levou menos de 10 minutos. Muito ágil e seguro."
  },

  // ----------------------------------------------------
  // COMENTÁRIOS: Café Central (ID: '7' - Nota Geral: 1)
  // ----------------------------------------------------
  {
    id: "207",
    comercioId: "7",
    autor: "Juliana Mendes",
    //fotoAutor: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    rating: 1,
    data: "13/07/2026",
    texto: "Infelizmente a experiência foi péssima. O café expresso veio morno e o pão de queijo estava duro, parecendo que era do dia anterior."
  },
  {
    id: "208",
    comercioId: "7",
    autor: "Lucas Pires",
    //fotoAutor: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
    rating: 1,
    data: "09/07/2026",
    texto: "Atendimento muito confuso e demorado. Fiquei esperando quase 20 minutos por um simples pingado."
  },

  // ----------------------------------------------------
  // COMENTÁRIOS: Pet Shop Amigo Fiel (ID: '10' - Nota Geral: 5)
  // ----------------------------------------------------
  {
    id: "209",
    comercioId: "10",
    autor: "Patrícia Costa",
    //fotoAutor: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    rating: 5,
    data: "11/07/2026",
    texto: "Eles tratam os bichinhos com tanto amor e carinho! Meu cachorrinho costumava ficar muito estressado em banho e tosa, mas aqui ele adora."
  },
  {
    id: "210",
    comercioId: "10",
    autor: "Gustavo Nogueira",
    //fotoAutor: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    rating: 5,
    data: "04/07/2026",
    texto: "Serviço fantástico. A tosa higiênica ficou perfeita e o perfume que usam dura dias no pelo."
  }
];