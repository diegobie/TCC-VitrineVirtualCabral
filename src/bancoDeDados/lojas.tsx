  export interface comercio {
    id: string;
    name: string;
    rating: number;
    maxRating?: number;
    image: { uri: string } | number;
    imageUrl?: string;
    address?: string;
    averageSpend?: number;
    commentPreviewImageUrl?: string;
    extraPhotosCount?: number;
  }

  export const COMERCIOS: comercio[] = [
    {
      id: '1',
      name: 'Bolos da Vovó',
      rating: 5,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
      address: 'Rua das Palmeiras, 120 - Centro',
      averageSpend: 28.5,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80',
      extraPhotosCount: 3,
    },
    {
      id: '2',
      name: 'Restaurante Sabor Caseiro',
      rating: 4,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
      address: 'Av. Brasil, 456 - Jardim das Flores',
      averageSpend: 42.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&q=80',
      extraPhotosCount: 5,
    },
    {
      id: '3',
      name: 'Depósito ConstruLar',
      rating: 3,
      maxRating: 5,
      image: {
        uri: 'https://salto.sp.gov.br/wp-content/uploads/2018/12/Amplia%C3%A7%C3%A3o-da-Lojas-Cem.jpg',
      },
      imageUrl:
        'https://salto.sp.gov.br/wp-content/uploads/2018/12/Amplia%C3%A7%C3%A3o-da-Lojas-Cem.jpg',
      address: 'Rua dos Materiais, 789 - Vila Industrial',
      averageSpend: 150.0,
      extraPhotosCount: 1,
    },
    {
      id: '4',
      name: 'Tech Store',
      rating: 5,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
      address: 'Shopping Center Norte, Loja 45',
      averageSpend: 320.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&q=80',
      extraPhotosCount: 8,
    },
    {
      id: '5',
      name: 'Dance Studio',
      rating: 2,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80',
      address: 'Rua da Dança, 33 - Bela Vista',
      averageSpend: 90.0,
    },
    {
      id: '6',
      name: 'English Plus',
      rating: 5,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      address: 'Av. Educação, 210 - Centro',
      averageSpend: 180.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&q=80',
      extraPhotosCount: 2,
    },
    {
      id: '7',
      name: 'Café Central',
      rating: 1,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
      address: 'Praça Central, 5 - Centro',
      averageSpend: 15.0,
    },
    {
      id: '8',
      name: 'Farmácia Vida',
      rating: 4,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80',
      address: 'Rua da Saúde, 88 - Jardim América',
      averageSpend: 55.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80',
      extraPhotosCount: 4,
    },
    {
      id: '9',
      name: 'Academia Fitness',
      rating: 5,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
      address: 'Av. Musculação, 500 - Vila Esporte',
      averageSpend: 120.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=80',
      extraPhotosCount: 6,
    },
    {
      id: '10',
      name: 'Pet Shop Amigo Fiel',
      rating: 5,
      maxRating: 5,
      image: {
        uri: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&q=80',
      },
      imageUrl:
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=800&q=80',
      address: 'Rua dos Bichinhos, 15 - Jardim Zoológico',
      averageSpend: 65.0,
      commentPreviewImageUrl:
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=200&q=80',
      extraPhotosCount: 2,
    },
  ];