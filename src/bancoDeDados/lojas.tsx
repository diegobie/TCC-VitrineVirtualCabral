// bancoDeDados/lojas.tsx

import { supabase } from './supabaseClient';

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


function mapComercio(row: any): comercio {
  return {
    id: row.id,
    name: row.name,
    rating: row.rating,
    maxRating: row.max_rating,
    image: { uri: row.image_url },
    imageUrl: row.image_url,
    address: row.address,
    averageSpend: row.average_spend,
    commentPreviewImageUrl: row.comment_preview_image_url,
    extraPhotosCount: row.extra_photos_count,
  };
}

// Busca todos os comércios 
export async function getComercios(): Promise<comercio[]> {
  const { data, error } = await supabase.from('comercios').select('*');
  if (error) throw error;
  return (data ?? []).map(mapComercio);
}

// Busca um comércio específico pelo ID
export async function getComercioPorId(id: string): Promise<comercio | null> {
  const { data, error } = await supabase
    .from('comercios')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // não encontrado
    throw error;
  }
  return mapComercio(data);
}
