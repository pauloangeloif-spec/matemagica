# ✨ Matemágica – Aprender é uma aventura!

Projeto acadêmico de desenvolvimento web — Curso Superior de Tecnologia em Sistemas para Internet, IFSertãoPE, Campus Salgueiro.

**Autor:** Paulo Henrique Ferreira Angelo

**Site publicado:** [Acessar Matemágica](https://matemagicaedu.vercel.app)

## 1. Descrição do projeto

O Matemágica é uma plataforma educacional fictícia que auxilia crianças na prática das quatro operações matemáticas por meio de desafios interativos, dicas e recompensas. A proposta combina educação e gamificação em uma interface responsiva, permitindo que o estudante aprenda no próprio ritmo, sem cronômetro.

## 2. Justificativa da escolha do tema

O tema foi escolhido para tornar o aprendizado da matemática mais acessível, atrativo e motivador. Atividades curtas, recursos visuais, feedback imediato e recompensas foram adotados para estimular a participação e reduzir a pressão durante a resolução dos exercícios. A proposta também considera crianças que apresentam dificuldades de atenção, sem pretender substituir o acompanhamento pedagógico especializado.

## 3. Funcionalidades

- Quatro mundos: adição, subtração, multiplicação e divisão.
- Três níveis de dificuldade: fácil, médio e difícil.
- Geração automática de desafios e alternativas.
- Explicações, dicas e recursos visuais.
- Resposta correta destacada em verde vivo, com ganho de 10 pontos.
- Resposta incorreta destacada em vermelho por três segundos, com mensagem de incentivo em amarelo.
- Avanço automático para o próximo desafio após 1,5 segundo do acerto.
- Contagem de pontos e acertos, com conquistas por progresso.
- Cadastro, login, logout, apelido e escolha de personagem.
- Botão de cadastro amarelo.
- Modo visitante com progresso local e modo autenticado com progresso salvo no Supabase.
- Alternância entre temas claro e escuro.
- Interface responsiva para computadores e celulares.

## 4. Tecnologias e ferramentas utilizadas

| Tecnologia ou ferramenta | Finalidade |
| --- | --- |
| HTML5 | Estrutura semântica e conteúdo da página. |
| CSS3 | Identidade visual, cores e personalização da interface. |
| Bootstrap 5 | Grid responsivo, botões, formulários e modal. |
| JavaScript | Geração de desafios, validação de respostas, pontuação, temporizadores e interatividade. |
| Supabase Auth | Cadastro e autenticação dos usuários. |
| PostgreSQL / Supabase | Armazenamento do progresso dos usuários autenticados. |
| GitHub | Armazenamento e versionamento do código-fonte. |
| Vercel | Publicação e hospedagem do site. |
| ChatGPT | Apoio ao planejamento, geração e revisão do código, solução de problemas e documentação. |

## 5. Processo de desenvolvimento

1. Definição da proposta educacional, do público-alvo e das funcionalidades.
2. Criação da estrutura HTML e da interface responsiva com CSS e Bootstrap.
3. Implementação dos desafios matemáticos, níveis, dicas, pontuação e conquistas em JavaScript.
4. Configuração do projeto Supabase, execução do script SQL e integração da autenticação e do progresso.
5. Testes de cadastro, login e persistência dos pontos; resolução dos problemas encontrados durante a configuração.
6. Envio dos arquivos ao GitHub e publicação na Vercel, com ajustes na organização dos arquivos para o carregamento correto do site.
7. Refinamento da interface: botão de cadastro amarelo, feedback de erro amarelo, destaque vermelho temporário, verde mais vivo e avanço automático após acertos.
8. Testes funcionais no site publicado e verificação da interface no celular.
9. Revisão da política de isolamento dos registros no Supabase e atualização da documentação.

### Uso de inteligência artificial

O ChatGPT foi utilizado como ferramenta de apoio para estruturar o projeto, e orientar a integração com o Supabase, e auxiliar na publicação.

## 6. Estrutura de arquivos

```text
matemagica/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── config.js
├── db/
│   └── schema.sql
└── README.md
```

## 7. Banco de dados

O Supabase Auth gerencia as contas. A tabela `public.progress` armazena o progresso:

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `user_id` | UUID | Identificador do usuário, chave primária e referência a `auth.users`. |
| `xp` | INTEGER | Pontuação acumulada. |
| `wins` | INTEGER | Quantidade de acertos. |

A tabela utiliza Row Level Security (RLS), com a política `own_progress` aplicada aos usuários autenticados e condições `USING` e `WITH CHECK` equivalentes a `auth.uid() = user_id`, para restringir o acesso aos registros do próprio usuário.

## 8. Como executar localmente

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto em um editor de código.
3. Abra `index.html` utilizando um servidor HTTP local, como Live Server.
4. Mantenha uma conexão com a internet para carregar as bibliotecas externas.

Para utilizar uma instância própria do banco, crie um projeto no Supabase, execute `db/schema.sql` e configure a URL e a chave pública publishable em `js/config.js`. Nunca utilize chaves secretas ou `service_role` no frontend. Configure as URLs de autenticação conforme o endereço de publicação.

## 9. Testes realizados

Os testes manuais realizados pelo estudante no site publicado confirmaram o funcionamento do design, das quatro operações, dos exercícios, do tema escuro, do cadastro, do login, da persistência da pontuação, do feedback visual, da remoção do vermelho após três segundos, do avanço automático e da interface no celular.

## 10. Limitações e melhorias futuras

O Matemágica é um protótipo acadêmico. A pontuação é calculada no navegador e pode ser manipulada pelo próprio usuário. A política RLS foi revisada, mas a revisão completa das permissões e da autenticação ainda não foi concluída. Para uso real, são necessárias validação de pontuação no servidor, revisão de segurança e medidas de privacidade adequadas ao público infantil. Utilize contas de teste e não colete dados reais de crianças sem as autorizações e proteções aplicáveis.

Possíveis melhorias incluem novas atividades, relatórios pedagógicos e acompanhamento do progresso por responsáveis.

---

**Matemágica — Aprender é uma aventura!**
