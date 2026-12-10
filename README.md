# Matemágica
Plataforma educacional fictícia para praticar as quatro operações com jogos curtos, dicas e recompensas.

## Justificativa
Tornar a prática matemática mais acessível e motivadora, sem pressão de tempo.

## Desenvolvimento
O protótipo foi planejado em conversa com o ChatGPT, que gerou a estrutura HTML, estilos, lógica dos desafios, integração Supabase e este README. O aluno deverá revisar o código, testar e registrar as etapas que efetivamente realizar.

## Tecnologias
HTML5 (estrutura), CSS3 (identidade visual), Bootstrap 5 (grid, modal e responsividade), JavaScript (jogos e progresso), Supabase Auth e PostgreSQL (contas e progresso), GitHub e Vercel (publicação prevista). ChatGPT foi utilizado para planejamento e geração do código e documentação.

## Executar
Abra index.html com Live Server. Internet necessária para Bootstrap e SDK Supabase. O modo visitante funciona sem banco.

## Supabase
Crie um projeto separado, execute db/schema.sql no SQL Editor e copie a URL do projeto e a chave pública publishable (ou anon) para js/config.js. Nunca use a chave secreta ou service_role. Configure Authentication > URL Configuration com a URL publicada na Vercel. Confirme o e-mail ao cadastrar se exigido. Use contas fictícias de teste ou e-mail de responsável; não colete dados de crianças sem autorização adequada.

## Publicar
Envie os arquivos extraídos ao GitHub público. Importe na Vercel com Framework Other, raiz ./, sem build. Atualize a URL de autenticação no Supabase após publicar.

## Limitações
Protótipo acadêmico: pontuação calculada no cliente, sem proteção contra manipulação; não há ranking público. Progresso visitante separado do progresso autenticado. Testes reais de autenticação e publicação pendentes.

## Links
GitHub: preencher após publicar.
Vercel: preencher após publicar.
