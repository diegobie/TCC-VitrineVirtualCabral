export async function moderarConteudo(params: {
  texto: string;
  imagens?: string[];
}): Promise<{ aprovado: boolean; motivo: string }> {
  try {
    const resp = await fetch('http://10.0.2.2:8080/moderacao.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await resp.json();
    return data;
  } catch {
    // Se o servidor não estiver no ar, deixa passar (não bloqueia o app)
    console.warn('Moderação indisponível, conteúdo liberado por padrão.');
    return { aprovado: true, motivo: '' };
  }
}