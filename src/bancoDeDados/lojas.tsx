// bancoDeDados/lojas.tsx
import * as FileSystem from 'expo-file-system/legacy';
import { supabase } from './supabaseClient';
import { decode } from 'base64-arraybuffer';
import { Platform } from 'react-native';

export interface categoria {
  id: number;
  nome: string;
  categoriaPaiId: number | null;
  descricao?: string;
}
export interface fotoComercio {
  id: number;
  comercioId: number;
  url: string;
}

function mapFoto(row: any): fotoComercio {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    url: row.url,
  };
}

export async function getFotosComercio(comercioId: string | number): Promise<fotoComercio[]> {
  const { data, error } = await supabase
    .from('fotos_comercio')
    .select('*')
    .eq('comercio_id', comercioId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data ?? []).map(mapFoto);
}

export async function adicionarFotoComercio(comercioId: string | number, url: string): Promise<void> {
  const { error } = await supabase
    .from('fotos_comercio')
    .insert({ comercio_id: comercioId, url });

  if (error) throw error;
}

export async function removerFotoComercio(fotoId: number): Promise<void> {
  const { error } = await supabase
    .from('fotos_comercio')
    .delete()
    .eq('id', fotoId);

  if (error) throw error;
}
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
  categoriaId?: number;
  // Nome da categoria principal (nível de cima na tabela "categorias")
  category?: string;
  // Nome da subcategoria, se o comércio estiver ligado direto numa subcategoria
  subcategory?: string;
}

function mapCategoria(row: any): categoria {
  return {
    id: row.id,
    nome: row.nome,
    categoriaPaiId: row.categoriaPaiID,
    descricao: row.descricao,
  };
}

// Busca todas as categorias/subcategorias (é a mesma tabela, auto-referenciada
// por categoriaPaiID: null = categoria principal, preenchido = subcategoria).
export async function getCategorias(): Promise<categoria[]> {
  const { data, error } = await supabase.from('categorias').select('*');
  if (error) {
    console.error('[getCategorias] erro do Supabase:', error);
    throw error;
  }
  console.log('[getCategorias] linhas recebidas:', data?.length ?? 0, data);
  return (data ?? []).map(mapCategoria);
}

function mapComercio(row: any, categoriasPorId: Map<number, categoria>): comercio {
  const categoriaId: number | undefined = row.categoria ?? undefined;
  const categoriaLigada = categoriaId != null ? categoriasPorId.get(categoriaId) : undefined;

  let nomeCategoria: string | undefined;
  let nomeSubcategoria: string | undefined;

  if (categoriaLigada) {
    if (categoriaLigada.categoriaPaiId != null) {
      // comércio está ligado direto numa subcategoria -> busca o nome da categoria pai
      nomeSubcategoria = categoriaLigada.nome;
      nomeCategoria = categoriasPorId.get(categoriaLigada.categoriaPaiId)?.nome;
    } else {
      // comércio está ligado direto numa categoria principal (sem subcategoria)
      nomeCategoria = categoriaLigada.nome;
    }
  }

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
    categoriaId,
    category: nomeCategoria,
    subcategory: nomeSubcategoria,
  };
}
async function getMediasAvaliacoesPorComercio(): Promise<Record<number, number>> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('comercio_id, rating');

  if (error) throw error;

  const soma: Record<number, number> = {};
  const quantidade: Record<number, number> = {};

  (data ?? []).forEach((avaliacao: any) => {
    const comercioId = avaliacao.comercio_id;
    const rating = Number(avaliacao.rating);

    if (!soma[comercioId]) {
      soma[comercioId] = 0;
      quantidade[comercioId] = 0;
    }

    soma[comercioId] += rating;
    quantidade[comercioId]++;
  });

  const medias: Record<number, number> = {};

  Object.keys(soma).forEach((id) => {
    const comercioId = Number(id);

    medias[comercioId] =
      soma[comercioId] / quantidade[comercioId];
  });

  return medias;
}
// Busca todos os comércios, já com os nomes de categoria/subcategoria resolvidos
export async function getComercios(): Promise<comercio[]> {
  const [
    { data: comerciosData, error: comerciosError },
    categorias,
    mediasAvaliacoes,
    mediasGasto,
  ] = await Promise.all([
    supabase.from('comercios').select('*'),
    getCategorias(),
    getMediasAvaliacoesPorComercio(),
    getMediasGastoPorComercio(),
  ]);

  if (comerciosError) throw comerciosError;

  const categoriasPorId = new Map(categorias.map((c) => [c.id, c]));

  return (comerciosData ?? []).map((row) => {
    const comercio = mapComercio(row, categoriasPorId);
    const media = mediasAvaliacoes[Number(row.id)];
    const mediaGasto = mediasGasto[Number(row.id)];

    return {
      ...comercio,
      rating: media !== undefined ? media : 0,
      maxRating: 5,
      averageSpend: mediaGasto !== undefined ? mediaGasto : undefined,
    };
  });
}

export async function getComercioPorId(id: string): Promise<comercio | null> {
  const [
    { data, error },
    categorias,
    mediasAvaliacoes,
    mediasGasto,
  ] = await Promise.all([
    supabase.from('comercios').select('*').eq('id', id).single(),
    getCategorias(),
    getMediasAvaliacoesPorComercio(),
    getMediasGastoPorComercio(),
  ]);

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }

  const categoriasPorId = new Map(categorias.map((c) => [c.id, c]));
  const comercio = mapComercio(data, categoriasPorId);
  const media = mediasAvaliacoes[Number(id)];
  const mediaGasto = mediasGasto[Number(id)];

  return {
    ...comercio,
    rating: media !== undefined ? media : 0,
    maxRating: 5,
    averageSpend: mediaGasto !== undefined ? mediaGasto : undefined,
  };
}

async function getMediasGastoPorComercio(): Promise<Record<number, number>> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('comercio_id, gasto')
    .not('gasto', 'is', null); // ignora quem não preencheu o campo

  if (error) throw error;

  const soma: Record<number, number> = {};
  const quantidade: Record<number, number> = {};

  (data ?? []).forEach((avaliacao: any) => {
    const comercioId = avaliacao.comercio_id;
    const gasto = Number(avaliacao.gasto);

    if (!soma[comercioId]) {
      soma[comercioId] = 0;
      quantidade[comercioId] = 0;
    }

    soma[comercioId] += gasto;
    quantidade[comercioId]++;
  });

  const medias: Record<number, number> = {};
  Object.keys(soma).forEach((id) => {
    const comercioId = Number(id);
    medias[comercioId] = soma[comercioId] / quantidade[comercioId];
  });

  return medias;
}
export function getCategoriasUnicas(comercios: comercio[]): string[] {
  const categorias = comercios
    .map((c) => c.category)
    .filter((categoria): categoria is string => !!categoria);
  return Array.from(new Set(categorias));
}
export interface AtualizacaoComercio {
  name?: string;
  address?: string;
  averageSpend?: number;
  imageUrl?: string;
  categoriaId?: number;
}

export async function atualizarComercio(id: string, dados: AtualizacaoComercio): Promise<comercio> {
  const payload: Record<string, any> = {};

  if (dados.name !== undefined) payload.name = dados.name;
  if (dados.address !== undefined) payload.address = dados.address;
  if (dados.averageSpend !== undefined) payload.average_spend = dados.averageSpend;
  if (dados.imageUrl !== undefined) payload.image_url = dados.imageUrl;
  if (dados.categoriaId !== undefined) payload.categoria = dados.categoriaId;

  const { data, error } = await supabase
    .from('comercios')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  const categorias = await getCategorias();
  const categoriasPorId = new Map(categorias.map((c) => [c.id, c]));
  return mapComercio(data, categoriasPorId);
}

export interface NovoComercio {
  name: string;
  address?: string;
  averageSpend?: number;
  imageUrl?: string;
  categoriaId?: number;
}

export async function criarComercio(dados: NovoComercio): Promise<comercio> {
  const payload = {
    name: dados.name,
    address: dados.address,
    average_spend: dados.averageSpend,
    image_url: dados.imageUrl,
    categoria: dados.categoriaId,
    rating: 0,
    max_rating: 5,
  };

  const { data, error } = await supabase
    .from('comercios')
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  const categorias = await getCategorias();
  const categoriasPorId = new Map(categorias.map((c) => [c.id, c]));
  return mapComercio(data, categoriasPorId);
}

export async function uploadImagemComercio(uri: string): Promise<string> {
  const nomeArquivo = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}.jpg`;

  let fileBody: ArrayBuffer | Blob;

  if (Platform.OS === 'web') {
    // No ambiente Web (PC), o fetch nativo funciona perfeitamente com Blob
    const resposta = await fetch(uri);
    fileBody = await resposta.blob();
  } else {
    // No Telemóvel (Android / iOS), lê o ficheiro local como Base64
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    // Converte de Base64 para ArrayBuffer binário
    fileBody = decode(base64);
  }

  // Faz o upload do buffer diretamente pelo SDK oficial do Supabase
  const { error } = await supabase.storage
    .from('ImagemComercios')
    .upload(nomeArquivo, fileBody, {
      contentType: 'image/jpeg',
      upsert: false,
    });

  if (error) {
    console.error('[uploadImagemComercio] Erro no upload:', error);
    throw error;
  }

  // Obtém a URL pública do ficheiro gerado
  const { data } = supabase.storage
    .from('ImagemComercios')
    .getPublicUrl(nomeArquivo);

  return data.publicUrl;
}

