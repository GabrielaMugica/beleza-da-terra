/* ============================================================
   CONTA DA CLIENTE + CARTÃO FIDELIDADE (Supabase)
   ------------------------------------------------------------
   COMO CONFIGURAR (passo a passo completo no README.md):
   1. Crie um projeto gratuito em https://supabase.com
   2. No painel do projeto, copie a "Project URL" e a
      "publishable key" (ou "anon key") e cole nas duas linhas
      abaixo, trocando os textos COLE_... .
   3. Rode o arquivo supabase.sql no SQL Editor do Supabase.
   4. Em Authentication > Providers, deixe "Email" ativado.

   ATENÇÃO: a publishable/anon key é pública e pode ficar aqui.
   NUNCA cole aqui a "secret key" nem a "service_role key":
   elas dão acesso total ao banco e devem ficar só no painel.
   ============================================================ */
const SUPABASE_URL = 'https://yclvhzirvgvhcjqnvwnd.supabase.co';      // ex.: https://abcdefgh.supabase.co
const SUPABASE_KEY = 'sb_publishable_NhLe780zb3GRFleVjIuG5g_MozsAj0d';  // chave pública (publishable ou anon)

/* Quantos carimbos completam o cartão */
const TOTAL_CARIMBOS = 8;

/* Se as chaves ainda não foram preenchidas (ou a biblioteca do
   Supabase não carregou), sb fica null e o site continua abrindo
   normalmente — só o login mostra um aviso discreto. */
const configurado = SUPABASE_URL.startsWith('http') && !SUPABASE_KEY.startsWith('COLE_');
const sb = configurado && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const conta = $('#conta'), fa = $('#fa'), cmsg = $('#cmsg');
/* Endereço para onde os links de e-mail (confirmar cadastro /
   trocar senha) trazem a cliente de volta: a própria página. */
const voltar = location.origin + location.pathname;
const TITULOS = { entrar: ['Entrar', 'Entrar'], cadastro: ['Criar conta', 'Cadastrar'], recuperar: ['Recuperar senha', 'Enviar link'], nova: ['Criar nova senha', 'Salvar senha'] };
let user = null, modo = 'entrar', abaConta = 'dados';
const linkComErro = location.hash.includes('error_description');

/* Mostra a tela certa: formulário de login OU área da cliente */
function tela() {
  const logada = user && modo != 'nova';
  $('#area').hidden = !logada; fa.hidden = !!logada;
  $('#bconta').textContent = user ? 'Minha área' : 'Entrar';
  $('#ct').textContent = logada ? 'Olá, ' + (user.user_metadata.nome || 'cliente') : TITULOS[modo][0];
  if (logada) {
    $('#unome').textContent = user.user_metadata.nome || '';
    $('#uemail').textContent = user.email;
    ['dados', 'cartao'].forEach(a => {
      $('#p-' + a).hidden = a != abaConta;
      $(`[data-aba=${a}]`).setAttribute('aria-pressed', a == abaConta);
    });
    if (abaConta == 'cartao') cartao();
    return;
  }
  $('#cok').textContent = TITULOS[modo][1];
  $$('#fa label').forEach(l => {
    const ver = l.dataset.m.includes(modo);
    l.hidden = !ver; l.querySelector('input').disabled = !ver;
  });
  $$('[data-ir]').forEach(b => b.hidden = modo == 'nova' || b.dataset.ir == modo);
}

/* Traduz os erros mais comuns do Supabase para português */
const traduz = e => ({
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar.',
  user_already_exists: 'Este e-mail já está cadastrado.',
  weak_password: 'Escolha uma senha mais forte.',
  same_password: 'A nova senha precisa ser diferente da atual.',
  over_email_send_rate_limit: 'Muitos envios. Tente de novo mais tarde.'
})[e.code] || 'Não foi possível concluir. Tente novamente.';

/* Envio do formulário: entrar, cadastrar, recuperar ou nova senha */
fa.onsubmit = async e => {
  e.preventDefault();
  if (!sb) return cmsg.textContent = 'O login ainda não foi configurado. Fale com o salão pelo WhatsApp.';
  const { nome, email, senha } = Object.fromEntries(new FormData(fa));
  $('#cok').disabled = true; cmsg.textContent = '';
  try {
    const { data, error } = await (
      modo == 'entrar' ? sb.auth.signInWithPassword({ email, password: senha }) :
      modo == 'cadastro' ? sb.auth.signUp({ email, password: senha, options: { data: { nome: nome.trim() }, emailRedirectTo: voltar } }) :
      modo == 'recuperar' ? sb.auth.resetPasswordForEmail(email, { redirectTo: voltar }) :
      sb.auth.updateUser({ password: senha }));
    if (error) throw error;
    fa.reset();
    if (modo == 'recuperar') cmsg.textContent = 'Se houver uma conta, o link chegará no seu e-mail.';
    else if (modo == 'cadastro' && !data.session) cmsg.textContent = 'Confira seu e-mail para confirmar o cadastro.';
    else { if (modo == 'nova') cmsg.textContent = 'Senha atualizada.'; modo = 'entrar'; user = data.user; tela(); }
  } catch (err) { cmsg.textContent = traduz(err); }
  $('#cok').disabled = false;
};

/* ===== cartão de fidelidade (somente leitura para a cliente) =====
   A cliente NÃO consegue se dar carimbos pelo navegador: a tabela
   "visitas" só permite leitura das próprias visitas (veja o
   supabase.sql). Quem adiciona carimbo é a equipe do salão, pela
   "Área da equipe" abaixo ou pelo painel do Supabase. */

function desenhar(n) {
  $('#tickets').innerHTML = Array.from({ length: TOTAL_CARIMBOS }, (_, i) =>
    `<li class="${i < n ? 'on' : ''}" aria-label="Carimbo ${i + 1}${i < n ? ' preenchido' : ' vazio'}">${i < n ? '❀' : i + 1}</li>`).join('');
}

async function cartao() {
  const info = $('#cinfo');
  if (!sb) { desenhar(0); info.textContent = 'O cartão digital ainda não foi configurado.'; return; }
  info.textContent = 'Carregando seu cartão…';
  /* Conta só as visitas ainda não resgatadas. O RLS garante que
     a cliente só enxerga as visitas dela mesma. */
  const { count, error } = await sb
    .from('visitas')
    .select('id', { count: 'exact', head: true })
    .eq('resgatada', false);
  if (error) { desenhar(0); info.textContent = 'Não foi possível carregar o cartão. Feche e abra novamente.'; return; }
  const n = count || 0;
  desenhar(Math.min(n, TOTAL_CARIMBOS));
  info.textContent =
    n >= TOTAL_CARIMBOS ? 'Cartão completo! Mostre esta tela no salão para resgatar seu prêmio.' :
    n == 0 ? 'Você ainda não tem carimbos. No seu próximo atendimento, peça para a equipe carimbar seu cartão!' :
    `Você tem ${n} de ${TOTAL_CARIMBOS} carimbos. Faltam ${TOTAL_CARIMBOS - n}!`;
  verificarAdmin();
}

/* ===== área da equipe (só para administradores) =====
   O banco decide quem é administrador (tabela "administradores"
   no supabase.sql). Se a pessoa logada não for, a área nem aparece
   e as funções recusam a operação no servidor. */
let adminVerificado = false;
async function verificarAdmin() {
  if (adminVerificado || !sb || !user) return;
  adminVerificado = true;
  const { data, error } = await sb.rpc('sou_admin');
  $('#admin').hidden = error || data !== true;
}

async function acaoAdmin(funcao, textoOk) {
  const email = $('#admin-email').value.trim();
  const msg = $('#admin-msg');
  if (!email) { msg.textContent = 'Digite o e-mail da cliente.'; return; }
  msg.textContent = 'Aguarde…';
  const { data, error } = await sb.rpc(funcao, { email_cliente: email });
  msg.textContent = error ? traduzAdmin(error) : textoOk(data);
  if (!error) cartao();
}

const traduzAdmin = e => ({
  cliente_nao_encontrada: 'Nenhuma cliente cadastrada com esse e-mail. Peça para ela criar a conta no site primeiro.',
  ja_carimbado_hoje: 'Essa cliente já ganhou o carimbo de hoje.',
  cartao_incompleto: 'Essa cliente ainda não completou os 8 carimbos.',
  sem_permissao: 'Sua conta não tem permissão de equipe.'
})[e.message] || 'Não foi possível concluir. Tente novamente.';

$('#admin-add').onclick = () =>
  acaoAdmin('adicionar_carimbo', n => `Carimbo adicionado! A cliente agora tem ${n} de ${TOTAL_CARIMBOS} carimbos.`);
$('#admin-resgatar').onclick = () =>
  acaoAdmin('resgatar_premio', () => 'Prêmio resgatado! O cartão da cliente recomeçou do zero.');

/* ===== navegação da conta ===== */
$$('[data-conta]').forEach(b => b.onclick = e => {
  e.preventDefault(); abaConta = b.dataset.conta; cmsg.textContent = '';
  if (!sb && !user) cmsg.textContent = 'O login ainda não foi configurado.';
  tela(); conta.showModal();
});
$$('[data-ir]').forEach(b => b.onclick = () => { modo = b.dataset.ir; cmsg.textContent = ''; tela(); });
$$('[data-aba]').forEach(b => b.onclick = () => { abaConta = b.dataset.aba; tela(); });
$('#sair').onclick = async () => {
  if (!sb) return;
  const { error } = await sb.auth.signOut({ scope: 'local' });
  if (error) return cmsg.textContent = 'Não foi possível sair. Tente novamente.';
  user = null; modo = 'entrar'; adminVerificado = false;
  $('#admin').hidden = true; $('#tickets').innerHTML = ''; tela();
};

/* Mantém a tela sincronizada com o login (inclusive ao voltar
   pelo link de "esqueci minha senha" do e-mail) */
sb?.auth.onAuthStateChange((evento, sessao) => setTimeout(() => {
  user = sessao?.user || null;
  if (evento == 'PASSWORD_RECOVERY') { modo = 'nova'; if (!conta.open) conta.showModal(); }
  tela();
}));
tela();
if (linkComErro) { cmsg.textContent = 'Este link expirou ou já foi usado. Peça um novo.'; conta.showModal(); }
