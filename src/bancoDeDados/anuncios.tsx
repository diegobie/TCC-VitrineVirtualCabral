// bancoDeDados/anuncios.tsx

import { supabase } from './supabaseClient';

export interface anuncio {
  id: string;
  dataInicio: string;
  dataFim: string;
  comercioId: string;
  precoPromo: number;
  precoAntigo: number;
  titulo: string;
  descricao: string;
  imagem: string;
}

function mapAnuncio(row: any): anuncio {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    titulo: row.titulo,
    descricao: row.descricao,
    precoPromo: row.preco_promo,
    precoAntigo: row.preco_antigo,
    dataInicio: row.data_inicio,
    dataFim: row.data_fim,
    imagem: row.imagem,
  };
}

// Busca todos os anúncios (substitui o antigo array ANUNCIOS)
export async function getAnuncios(): Promise<anuncio[]> {
  const { data, error } = await supabase.from('anuncios').select('*');
  if (error) throw error;
  return (data ?? []).map(mapAnuncio);
}

// Busca os anúncios de um comércio específico
export async function getAnunciosPorComercio(comercioId: string): Promise<anuncio[]> {
  const { data, error } = await supabase
    .from('anuncios')
    .select('*')
    .eq('comercio_id', comercioId);

  if (error) throw error;
  return (data ?? []).map(mapAnuncio);
}
// Cole no final de src/bancoDeDados/anuncios.tsx
// (usa o mesmo `supabase` que esse arquivo já importa)

export interface NovoAnuncio {
  comercioId: string;
  titulo: string;
  descricao?: string;
  preco_promo: number;
  preco_antigo: number;
  data_inicio: string; // "AAAA-MM-DD"
  data_fim: string;    // "AAAA-MM-DD"
  imagem: string;     // URL pública da foto
}

export async function criarAnuncio(dados: NovoAnuncio): Promise<void> {
  const comercioIdNumero = Number(dados.comercioId);
  if (Number.isNaN(comercioIdNumero)) {
    throw new Error('ID do comércio inválido.');
  }

  // Confira se o nome da tabela e das colunas batem com o seu banco
  const { error } = await supabase.from('anuncios').insert({
    comercio_id: comercioIdNumero,
    titulo: dados.titulo,
    descricao: dados.descricao ?? '',
    preco_promo: dados.preco_promo,
    preco_antigo: dados.preco_antigo,
    data_inicio: dados.data_inicio,
    data_fim: dados.data_fim,
    imagem: dados.imagem,
  });

  if (error) throw error;
}
