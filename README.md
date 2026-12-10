# inCharge: o comércio do bairro Cabral no celular

Aplicativo mobile que funciona como vitrine virtual para comerciantes do bairro Cabral, em Contagem - MG. Desenvolvido como Trabalho de Conclusão de Curso do técnico em Informática.

Vídeo da aplicação em funcionamento - Versão para comerciantes
https://youtu.be/gyz_EnmM1pA?si=ZaXFdl4O9SfWzmER

Vídeo da aplicação em funcionamento - Versão para clientes
https://youtu.be/Zd9H67R-EE4?si=JmxDXjLDxo0se3xT

## Funcionalidades

**Cliente**
- Busca de comércios com filtro por categoria e preço máximo
- Detalhes do comércio, produtos e atalho para o Google Maps
- Promoções com data de validade
- Avaliações com nota e comentário

**Comerciante**
- Cadastro e edição do comércio, com várias fotos
- Gerenciamento de produtos e anúncios

## Tecnologias

React Native, Expo, TypeScript e Supabase (autenticação, banco de dados e armazenamento de imagens).

## Equipe

Diego Bié, Luisa Dutra e Sophia Oliveira.

**Contribuição de Diego Bié:** busca e filtros, telas do cliente, promoções com validade, cadastro e edição de comércios com envio de fotos.

## Como rodar

Versões usadas: Node.js 22, npm 10 e Expo CLI 54.

1. Instale as dependências: `npm install`
2. Crie um arquivo `.env` na raiz, que não deve ser enviado ao Git, com:
   ```
   EXPO_PUBLIC_SUPABASE_URL=sua_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon
   ```
3. Inicie o projeto: `npx expo start`
