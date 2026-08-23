// bancoDeDados/anuncios.tsx (nome do arquivo parece trocado com o de avaliacoes, mas sigo o conteúdo que você mandou)

import { supabase } from './supabaseClient';

export interface avaliacao {
  id: number;
  comercio_id: number;
  rating: number;
  texto: string;
  dataCriacao: Date;
  cliente_id: number | null;
}

export interface avaliacaoComComercio extends avaliacao {
  comercio_nome: string;
}

function mapAvaliacao(row: any): avaliacao {
  return {
    id: row.id,
    comercio_id: row.comercio_id,
    rating: row.rating,
    texto: row.texto,
    dataCriacao: new Date(row.created_at),
    cliente_id: row.cliente_id,
  };
}

function mapAvaliacaoComComercio(row: any): avaliacaoComComercio {
  const comercio = Array.isArray(row.comercios) ? row.comercios[0] : row.comercios;
  return {
    ...mapAvaliacao(row),
    comercio_nome: comercio?.name ?? 'Comércio',
  };
}

export async function getAvaliacoes(): Promise<avaliacao[]> {
  const { data, error } = await supabase.from('avaliacoes').select('*');
  if (error) throw error;
  return (data ?? []).map(mapAvaliacao);
}

export async function getAvaliacoesPorCliente(clienteId: number): Promise<avaliacao[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('cliente_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapAvaliacao);
}

export async function getAvaliacoesComComercioPorCliente(
  clienteId: number
): Promise<avaliacaoComComercio[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select(`
      id,
      comercio_id,
      rating,
      texto,
      created_at,
      cliente_id,
      comercios ( name )
    `)
    .eq('cliente_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapAvaliacaoComComercio);
}

// Conta quantas avaliações UM comércio específico tem (tela de detalhes)
export async function getQuantidadeAvaliacoes(comercioId: number | string): Promise<number> {
  const { count, error } = await supabase
    .from('avaliacoes')
    .select('*', { count: 'exact', head: true })
    .eq('comercio_id', comercioId);

  if (error) throw error;
  return count ?? 0;
}

// Conta avaliações de TODOS os comércios de uma vez (tela inicial/lista)
export async function getQuantidadeAvaliacoesPorComercio(): Promise<Record<number, number>> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('comercio_id');

  if (error) throw error;

  const contagem: Record<number, number> = {};
  (data ?? []).forEach((row: any) => {
    contagem[row.comercio_id] = (contagem[row.comercio_id] ?? 0) + 1;
  });

  return contagem;
}