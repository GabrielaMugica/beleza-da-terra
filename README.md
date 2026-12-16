# 💇‍♀️ Beleza da Terra — Site do salão

Site do **Salão Beleza da Terra**, da Andréia Pereira, em Campo Grande/MS.
Mostra os serviços e preços, a galeria de trabalhos, permite agendar pelo
WhatsApp e tem um **cartão fidelidade digital**: a cliente cria uma conta,
e a cada atendimento a equipe do salão adiciona 1 carimbo. Completando
**6 carimbos**, ela ganha um prêmio especial.

📍 Rua Júpiter, 1070, Campo Grande/MS
📸 Instagram: [@belezadaterra.andreia](https://www.instagram.com/belezadaterra.andreia/)

> Este é meu primeiro projeto no GitHub! 🌱 Estou começando a faculdade de
> Ciência de Dados e IA e construindo este site para o salão da minha mãe,
> aprendendo HTML, CSS, JavaScript e banco de dados no caminho.

## ✨ O que o site faz

- **Serviços e preços** por categoria (Cabelos, Unhas, Maquiagem e
  sobrancelhas), com busca
- **Agendamento pelo WhatsApp**: a cliente escolhe serviço, dia e horário,
  e o site abre o WhatsApp com a mensagem pronta
- **Galeria de trabalhos** com filtros e foto ampliada
- **Conta da cliente** (login e cadastro com e-mail e senha)
- **Cartão fidelidade digital** com 6 carimbos, guardado no banco de dados
- **Área da equipe**: quem é do salão adiciona carimbo e resgata prêmio
  direto pelo site, só digitando o e-mail da cliente

## 🛠️ Tecnologias

- HTML, CSS e JavaScript puro (sem framework)
- [Supabase](https://supabase.com) — banco de dados (PostgreSQL) e login
  (Auth), no plano gratuito

## 📁 Arquivos do projeto

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página do site (estrutura e textos) |
| `style.css` | As cores, fontes e o visual |
| `script.js` | Serviços, preços, galeria e agendamento |
| `conta.js` | Login, cadastro e cartão fidelidade |
| `supabase.sql` | O banco de dados: tabelas e regras de segurança |
| `fotos/` | As fotos do salão (logo, trabalhos etc.) |

## ▶️ Como rodar no seu computador

1. Baixe ou clone este repositório.
2. Abra a pasta no VS Code.
3. Rode um servidor local simples. Se tiver Python instalado, no terminal:
   ```bash
   python -m http.server 8000
   ```
   Depois abra `http://localhost:8000` no navegador.
   (Também funciona com a extensão **Live Server** do VS Code.)
4. Sem configurar o Supabase, o site abre normalmente — só o botão
   **Entrar** mostra o aviso de que o login ainda não foi configurado.

> ⚠️ Não abra o `index.html` com dois cliques (endereço `file://`):
> os links de confirmação de e-mail do login precisam de um endereço
> de verdade, como `http://localhost:8000`.

## 🔐 Como configurar o Supabase (login + cartão fidelidade)

Você só precisa fazer isso **uma vez**:

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e clique
   em **New project**. Dê um nome (ex.: `beleza-da-terra`), crie uma senha
   para o banco (guarde essa senha!) e escolha a região mais perto
   (South America / São Paulo, se aparecer).
2. Com o projeto criado, vá em **Project Settings → API** (ou clique em
   **Connect**) e copie:
   - a **Project URL** (algo como `https://abcdefgh.supabase.co`)
   - a **publishable key** (em projetos antigos ela se chama **anon key**)
3. Abra o arquivo `conta.js` e cole os dois valores no topo, trocando
   `COLE_A_PROJECT_URL` e `COLE_A_PUBLISHABLE_KEY`.
   > A publishable/anon key é pública e pode ficar no código.
   > **Nunca** cole no código a **secret key** / **service_role key** —
   > ela dá acesso total ao banco.
4. No painel do Supabase, abra **SQL Editor → New query**, cole todo o
   conteúdo do arquivo `supabase.sql` e clique em **Run**.
   Isso cria a tabela de visitas e as regras de segurança.
5. Cadastre o e-mail da equipe como administrador (é quem vai poder
   carimbar o cartão das clientes). Ainda no **SQL Editor**, rode
   trocando pelo e-mail de verdade:
   ```sql
   insert into public.administradores (email) values ('seu@email.com');
   ```
   Pode cadastrar mais de um e-mail (um por linha, repetindo o comando).
6. Em **Authentication → Providers**, confira se **Email** está ativado
   (ele já vem ativado). Em **Authentication → URL Configuration**,
   coloque o endereço do site em **Site URL** (para testar no computador,
   `http://localhost:8000`) para os links de confirmação de e-mail
   voltarem para o lugar certo.
7. Pronto! Abra o site, clique em **Entrar → Criar conta**, cadastre-se
   com o e-mail de administrador do passo 5 e confirme o e-mail.
   Ao entrar e abrir **Meu Cartão de Fidelidade**, a **Área da equipe**
   aparece para você.

## 🎟️ Como funciona o cartão fidelidade

1. A cliente cria a conta no site (botão **Entrar → Criar conta**) e
   confirma o e-mail.
2. A cada atendimento, a equipe abre o site logada com o e-mail de
   administrador, vai em **Meu Cartão de Fidelidade → Área da equipe**,
   digita o e-mail da cliente e clica em **Adicionar carimbo de hoje**.
   (Vale no máximo 1 carimbo por dia por cliente.)
3. A cliente vê os carimbos enchendo no cartão dela, no celular.
4. Completou **6 carimbos**? A equipe entrega o prêmio e clica em
   **Resgatar prêmio** — o cartão recomeça do zero.

**Segurança:** a cliente só enxerga os próprios carimbos e **não consegue
se dar carimbo** pelo navegador. Só os e-mails cadastrados como
administradores conseguem adicionar carimbo ou resgatar prêmio — essa
conferência é feita dentro do banco de dados, não só na tela.

Também dá para adicionar um carimbo direto pelo painel do Supabase
(**Table Editor → visitas → Insert row**, escolhendo a cliente), mas a
Área da equipe do site é bem mais simples no dia a dia.

## 📲 App instalável (PWA)

O site também funciona como **aplicativo instalável**: a cliente coloca o
ícone do salão na tela inicial do celular e abre em tela cheia, igual a um
app — sem baixar nada de loja. O cartão fidelidade fica sempre à mão!

**No Android (Chrome):**

1. Abra o site no Chrome.
2. Toque no menu **⋮** (três pontinhos) e depois em **Instalar app**
   (ou **Adicionar à tela inicial**).
3. Confirme em **Instalar**. Pronto: o ícone aparece na tela inicial.
   No site também aparece um aviso de instalação — no Android, com o
   botão **"📲 Instalar app do salão"**; é só tocar nele.

**No iPhone (Safari):**

1. Abra o site no Safari.
2. Toque no botão **Compartilhar** (o quadradinho com a seta para cima).
3. Role e toque em **Adicionar à Tela de Início** e confirme em
   **Adicionar**. (O aviso que aparece no site ensina esse caminho.)

Por trás, quem faz isso funcionar são dois arquivos: o
`manifest.webmanifest` (nome, cores e ícones do app) e o `sw.js`
(service worker, que guarda uma cópia do site no celular para abrir
rápido e funcionar offline na parte visual — login e cartão sempre
buscam os dados atualizados na internet).

## 🚀 Próximos passos (ideias)

- [ ] Publicar o site (GitHub Pages ou similar)
- [ ] Definir o prêmio do cartão fidelidade com a Andréia
- [ ] Lembrete de retorno para clientes pelo WhatsApp
- [ ] Agenda online de verdade, com horários ocupados de verdade

---

Feito com 💜 em Campo Grande/MS.
