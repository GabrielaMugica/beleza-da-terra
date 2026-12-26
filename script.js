/* ============================================================
   Beleza da Terra — página principal (visual simples, mobile-first)
   Serviços em abas por categoria, lista enxuta nome + preço e
   descrição só ao tocar. Login e cartão ficam no conta.js.
   ATENÇÃO: este arquivo e o conta.js dividem o mesmo espaço de
   nomes no navegador. Não repita aqui um nome já usado lá
   (ex.: "abaConta", "user", "modo") nem o contrário, senão o
   arquivo inteiro para de funcionar.
   ============================================================ */
const WA = '5567996827129'; // WhatsApp do salão (o mesmo do site atual)

/* nome|preço|descrição — "a150" = a partir de R$ 150; "c" = consulte o valor */
const M = [
["Cabelos",{
"Cortes e finalização":`Corte feminino|120|Corte pensado para o seu rosto e estilo.
Corte masculino|50|Corte clássico ou moderno.
Corte infantil|100|Corte com paciência para os pequenos.
Corte bordado|140|Remove pontas duplas preservando o comprimento.
Escova lisa|a60|Fios alinhados e com brilho.
Escova modelada|a80|Volume e movimento nas pontas.
Babyliss|a50|Ondas definidas e duradouras.
Penteado simples|120|Para festas e ocasiões especiais.
Penteado para noivas|a140|Penteado elaborado para o grande dia.`,
"Tratamentos":`Hidratação capilar|140|Devolve água, maciez e brilho.
Nutrição capilar|160|Repõe óleos e reduz o frizz.
Reconstrução capilar|180|Repõe massa em fios fragilizados.
Cauterização|a180|Sela a fibra com calor para mais resistência.
Cronograma capilar|350|Plano de hidratação, nutrição e reconstrução.`,
"Química e coloração":`Coloração completa|a180|Cor nova da raiz às pontas.
Gloss|a180|Brilho intenso e cor renovada.
Retoque de raiz|170|Cobre o crescimento e uniformiza a cor.
Tonalização|130|Realça e ajusta o tom.
Matização|130|Neutraliza tons amarelados ou alaranjados.
Luzes loiro|a600|Fios finos iluminados.
Morena iluminada|a450|Iluminação suave em base escura.
Descoloração global|a500|Clareamento de todo o cabelo.
Alisamento|a200|Fios lisos por mais tempo.`,
"Pacotes":`Escova + hidratação|169|Cuidado e finalização juntos.`}],
["Unhas",{
"Manicure e pedicure":`Manicure tradicional|45|Cutilagem e esmaltação das mãos.
Pedicure tradicional|50|Cutilagem e esmaltação dos pés.
Mão e pé|80|Manicure e pedicure.
Esmaltação simples|30|Somente a troca do esmalte.
Esmaltação em gel|80|Mais brilho e durabilidade.
Spa dos pés|90|Relaxamento e cuidado para os pés.
Remoção de esmalte em gel|c|Retirada com cuidado. Consulte o valor.`,
"Alongamento":`Acrílico|180|Alongamento de unhas em acrílico.
Gel|145|Alongamento de unhas em gel.
Soft gel|130|Alongamento leve e flexível.
Reposição de unha|20|Reposição da unha quebrada.
Blindagem|90|Proteção contra quebras.`,
"Pacotes":`Manicure + pedicure + spa dos pés|150|Cuidado completo.`}],
["Maquiagem e sobrancelhas",{
"Maquiagem":`Maquiagem social|100|Leve e elegante.
Maquiagem para festas|140|Mais produzida e duradoura.
Maquiagem para noivas|200|Para o grande dia.
Cabelo + maquiagem|300|Produção completa.`,
"Sobrancelhas":`Design de sobrancelhas|30|Formato que valoriza o olhar.
Design com pinça|30|Modelagem fio a fio.
Design com henna|50|Desenho e preenchimento com henna.
Design de sobrancelhas + henna|50|Pacote combinado.
Design de sobrancelhas + buço|40|Pacote combinado.`}]];

/* galeria: [foto, legenda] — as mesmas fotos do site atual */
const G = [
["luzes-longo.jpg","Luzes e ondas longas"],["loiro-quadro.webp","Loiro iluminado"],
["loiro-placa.webp","Mechas douradas"],["ruivo-longo.webp","Ruivo acobreado"],
["ruivo-parede.webp","Ruivo com ondas"],["ruivo-medio.webp","Castanho acobreado"],
["bob-ondas.webp","Corte médio com ondas"],["loiro-medio.webp","Escova modelada"],
["escova-castanho.webp","Pontas viradas"],["corte-curto.webp","Corte curto"],
["penteado-ruivo.webp","Meio preso com trança"],["coque.webp","Coque trabalhado"],
["penteado-festa.webp","Penteado de festa"],["noiva-prendedor.webp","Semipreso com acessório"],
["noiva-sorriso.webp","Penteado e maquiagem"],["nail-preto.jpg","Preto com glitter"],
["nail-branco.jpg","Francesinha com detalhes"],["nail-azul.jpg","Esmaltação azul"],
["nail-nude.jpg","Alongamento natural"],
["cabelo-mais-maquiagem.jpg","Cabelo e maquiagem"],["alisamento.jpg","Antes e depois do alisamento"],
["tonalizacao.jpg","Mechas pink"],["bordado.jpg","Corte bordado"]];

/* ===== utilidades ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const preco = p => p == 'c' ? 'Consulte o valor' : p[0] == 'a' ? 'a partir de R$ ' + p.slice(1) : 'R$ ' + p;
const parse = t => t.split('\n').map(l => { const [n, p, d] = l.split('|'); return { n, p, d }; });

/* ===== serviços: abas por categoria + lista enxuta ===== */
let categoriaAtual = 0;

function montarAbas() {
  $('#abas').innerHTML = M.map(([nome], i) =>
    `<button role="tab" aria-selected="${i == categoriaAtual}" data-cat="${i}">${nome}</button>`).join('');
}

const FOTOS_SERVICO = {
'Corte feminino':'bob-ondas.webp','Corte masculino':'corte-masculino.jpg','Corte infantil':'corte-infantil.jpg','Corte bordado':'bordado.jpg','Escova lisa':'escova-castanho.webp','Escova modelada':'loiro-medio.webp','Babyliss':'luzes-longo.jpg','Penteado simples':'penteado-ruiva.webp','Penteado para noivas':'noiva-prendedor.webp',
'Coloração completa':'ruivo-longo.webp','Gloss':'loiro-quadro.webp','Tonalização':'tonalizacao.jpg','Matização':'loiro-placa.webp','Luzes loiro':'luzes-longo.jpg','Morena iluminada':'morena-iluminada.webp','Descoloração global':'descoloracao.jpg','Alisamento':'alisamento.jpg','Escova + hidratação':'escova-castanho.webp',
'Manicure tradicional':'nail-branco.jpg','Pedicure tradicional':'pedicure-tradicional.jpeg','Mão e pé':'mao-e-pe.jpeg','Esmaltação simples':'nail-azul.jpg','Esmaltação em gel':'nail-preto.jpg','Spa dos pés':'spa-dos-pes.jpeg','Acrílico':'nail-nude.jpg','Manicure + pedicure + spa dos pés':'spa-dos-pes.jpeg',
'Maquiagem social':'maquiagem-social.webp','Soft gel':'soft-gel.jpg','Blindagem':'blindagem.jpg','Gel':'soft-gel.jpg','Maquiagem para noivas':'noiva-sorriso.webp','Cabelo + maquiagem':'cabelo-mais-maquiagem.jpg','Maquiagem para festas':'maquiagem-festa-sil.jpg','Hidratação capilar':'tratamento-brilho.jpg','Nutrição capilar':'tratamento-brilho.jpg','Reconstrução capilar':'tratamento-brilho.jpg','Cauterização':'tratamento-brilho.jpg','Cronograma capilar':'tratamento-brilho.jpg','Retoque de raiz':'retoque-raiz.jpg','Remoção de esmalte em gel':'remocao-gel.jpg','Reposição de unha':'reposicao-unha.jpg','Design de sobrancelhas':'sobrancelha.jpg','Design com pinça':'sobrancelha.jpg','Design com henna':'sobrancelha.jpg','Design de sobrancelhas + henna':'sobrancelha.jpg','Design de sobrancelhas + buço':'sobrancelha.jpg'};
function mostrarServicos() {
  const grupos = M[categoriaAtual][1];
  $('#lista-servicos').innerHTML = Object.entries(grupos).map(([grupo, texto]) =>
    `<p class="grupo">${grupo}</p><div class="catalogo">` + parse(texto).map(s => { const f=FOTOS_SERVICO[s.n]; return `
      <article class="servico">
        <button aria-expanded="false">
          ${f?`<img src="fotos/${f}" alt="${s.n} — Beleza da Terra" loading="lazy">`:`<span class="sem-foto">Foto em breve</span>`}
          <span class="nome">${s.n}</span>
          <span class="ver-valor">Toque para ver o valor</span>
        </button>
        <div class="detalhe" hidden>
          <p class="preco-detalhe">${preco(s.p)}</p>
          <p>${s.d}</p>
          <button class="btn" type="button" data-add="${s.n}|${s.p}">+ Adicionar ao agendamento</button>
        </div>
      </article>`}).join('') + `</div>`
  ).join('');
}

montarAbas();
mostrarServicos();

/* trocar de aba */
$('#abas').onclick = e => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  categoriaAtual = +b.dataset.cat;
  montarAbas();
  mostrarServicos();
};

/* tocar num serviço abre/fecha a descrição (um de cada vez) */
$('#lista-servicos').onclick = e => {
  const cabecalho = e.target.closest('.servico > button');
  if (!cabecalho) return;
  const detalhe = cabecalho.nextElementSibling;
  const estavaAberto = !detalhe.hidden;
  $$('#lista-servicos .detalhe').forEach(d => d.hidden = true);
  $$('#lista-servicos .servico > button').forEach(b => b.setAttribute('aria-expanded', 'false'));
  detalhe.hidden = estavaAberto;
  cabecalho.setAttribute('aria-expanded', String(!estavaAberto));
};

/* ===== galeria enxuta: 6 fotos, restante no "Ver mais" ===== */
const FOTOS_INICIAIS = 6;
let galeriaCompleta = false;

function mostrarGaleria() {
  const fotos = galeriaCompleta ? G : G.slice(0, FOTOS_INICIAIS);
  $('#galeria').innerHTML = fotos.map(([f, legenda]) =>
    `<figure><img src="fotos/${f}" alt="${legenda} — Beleza da Terra" loading="lazy"><figcaption>${legenda}</figcaption></figure>`
  ).join('');
  $('#ver-mais').textContent = galeriaCompleta ? 'Ver menos trabalhos' : 'Ver mais trabalhos';
}
mostrarGaleria();
$('#ver-mais').onclick = () => { galeriaCompleta = !galeriaCompleta; mostrarGaleria(); };

/* ===== fechar janelas: botão × ou clique fora ===== */
$$('[data-fecha]').forEach(b => b.onclick = () => b.closest('dialog').close());
$$('dialog').forEach(dl => dl.addEventListener('click', e => { if (e.target == dl) dl.close(); }));

/* ===== botão de instalar o app (sempre visível até instalar) =====
   Limitação real dos navegadores: nenhum site pode abrir a janela
   de instalação sozinho, sem a pessoa tocar em algo. Então o máximo
   possível — e o que fazemos — é deixar o botão "Instalar" sempre
   na tela para quem ainda não instalou:
   * Android/Chrome: se o navegador oferecer a instalação
     (beforeinstallprompt), tocar no botão abre a janela oficial.
     Se ainda não oferecer, mostramos o caminho do menu ⋮.
   * iPhone: a Apple não oferece instalação pelo site; tocar no
     botão abre o passo a passo do Safari (Compartilhar →
     Adicionar à Tela de Início). Fora do Safari, orientamos abrir
     o link no Safari (com botão de copiar o link).
   * Já instalado (site aberto como app, tela cheia): some tudo.
   * O × só recolhe a faixa para um botãozinho por 3 dias; depois
     a faixa volta. Nunca some para sempre. */
(function botaoInstalar() {
  const faixa = $('#aviso-instalar'), btn = $('#btn-instalar'), mini = $('#btn-instalar-mini');
  const modal = $('#instalar-modal'), passos = $('#passos-instalar');
  const btnCopiar = $('#copiar-link'), msgCopiar = $('#copiar-msg');
  const recolhidoAte = +localStorage.getItem('instalar-recolhido-ate') || 0;
  localStorage.removeItem('instalar-dispensado'); // aviso antigo escondia para sempre; não mais

  const jaInstalado = () =>
    matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  function mostrar() {
    if (jaInstalado()) { faixa.hidden = true; mini.hidden = true; return; }
    const recolhido = Date.now() < recolhidoAte;
    faixa.hidden = recolhido;
    mini.hidden = !recolhido;
  }
  mostrar();
  addEventListener('appinstalled', mostrar);
  matchMedia('(display-mode: standalone)').addEventListener?.('change', mostrar);

  $('#fechar-instalar').onclick = () => {
    localStorage.setItem('instalar-recolhido-ate', String(Date.now() + 3 * 24 * 60 * 60 * 1000));
    faixa.hidden = true;
    mini.hidden = false;
  };

  /* quem é o aparelho/navegador */
  const ua = navigator.userAgent;
  const ehIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ehAndroid = /Android/.test(ua);
  const ehSafariIOS = ehIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const dentroDeApp = /Instagram|FBAN|FBAV|Line\/|Twitter/.test(ua); // navegador interno de rede social

  let convite = null;
  addEventListener('beforeinstallprompt', evento => {
    evento.preventDefault();
    convite = evento;
    mostrar();
  });

  function abrirPassos(lista, mostrarCopiar) {
    passos.innerHTML = lista.map(p => `<li><span>${p}</span></li>`).join('');
    btnCopiar.hidden = !mostrarCopiar;
    msgCopiar.textContent = '';
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
  }

  btnCopiar.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      msgCopiar.textContent = 'Link copiado! Agora abra o Safari e cole o link.';
    } catch {
      msgCopiar.textContent = 'Copie este link: ' + location.href;
    }
  };

  async function instalar() {
    /* Android/computador com oferta do navegador: janela oficial */
    if (convite) {
      convite.prompt();
      const { outcome } = await convite.userChoice;
      convite = null;
      if (outcome === 'accepted') { faixa.hidden = true; mini.hidden = true; }
      return;
    }
    if (ehIOS && !ehSafariIOS) {
      abrirPassos([
        'Copie o link do app no botão abaixo.',
        'Abra o navegador <strong>Safari</strong> (o da bússola azul) e cole o link.',
        'No Safari, toque em <strong>Compartilhar</strong> (quadradinho com seta para cima).',
        'Toque em <strong>Adicionar à Tela de Início</strong> e depois em <strong>Adicionar</strong>. Pronto!'
      ], true);
    } else if (ehIOS) {
      abrirPassos([
        'Toque em <strong>Compartilhar</strong> (quadradinho com seta para cima, embaixo da tela).',
        'Role um pouquinho e toque em <strong>Adicionar à Tela de Início</strong>.',
        'Toque em <strong>Adicionar</strong>, no canto de cima. O app aparece na sua tela inicial!'
      ], false);
    } else if (ehAndroid && dentroDeApp) {
      abrirPassos([
        'Toque no menu <strong>⋮</strong> (ou <strong>...</strong>) no canto da tela.',
        'Toque em <strong>Abrir no Chrome</strong> (ou "Abrir no navegador").',
        'Já no Chrome, toque de novo em <strong>Instalar</strong> aqui no site — ou no menu <strong>⋮ → Instalar aplicativo</strong>.'
      ], true);
    } else if (ehAndroid) {
      abrirPassos([
        'Toque no menu <strong>⋮</strong> do Chrome, no canto de cima da tela.',
        'Toque em <strong>Instalar aplicativo</strong> (ou <strong>Adicionar à tela inicial</strong>).',
        'Confirme em <strong>Instalar</strong> (ou <strong>Adicionar</strong>). O app aparece na sua tela inicial!'
      ], false);
    } else {
      abrirPassos([
        'No Chrome ou Edge, clique no ícone de <strong>instalar</strong> na barra de endereço (um monitorzinho com seta), ou abra o menu <strong>⋮</strong>.',
        'Clique em <strong>Instalar Beleza da Terra</strong> (ou "Salvar e compartilhar → Instalar página como app").',
        'Confirme em <strong>Instalar</strong>. O app abre numa janela própria!'
      ], false);
    }
  }
  btn.onclick = instalar;
  mini.onclick = instalar;
})();

/* ===== agendamento com vários procedimentos (carrinho) ===== */
const selecionados = new Map();
const valorDe = p => p == 'c' ? 0 : parseInt(p.replace('a',''), 10);
function atualizarCarrinho() {
  const barra = $('#carrinho'), itens = [...selecionados.entries()];
  barra.hidden = itens.length === 0;
  if (!itens.length) return;
  const total = itens.reduce((soma, [, p]) => soma + valorDe(p), 0);
  const temConsulte = itens.some(([, p]) => p == 'c');
  const temAPartir = itens.some(([, p]) => p[0] == 'a');
  $('#carrinho-qtd').textContent = itens.length + (itens.length == 1 ? ' procedimento' : ' procedimentos');
  $('#carrinho-total').textContent = ' · ' + (temAPartir ? 'a partir de ' : '') + 'R$ ' + total + (temConsulte ? ' + item a consultar' : '');
  const lista = itens.map(([n, p]) => '- ' + n + ' (' + preco(p) + ')').join('\n');
  const msg = 'Olá! Gostaria de agendar estes procedimentos no Beleza da Terra:\n' + lista +
    '\nTotal estimado: ' + (temAPartir ? 'a partir de ' : '') + 'R$ ' + total + '. Podemos ver um horário?';
  $('#carrinho-finalizar').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
}
$('#lista-servicos').addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const [nome, p] = b.dataset.add.split('|');
  if (selecionados.has(nome)) { selecionados.delete(nome); b.textContent = '+ Adicionar ao agendamento'; }
  else { selecionados.set(nome, p); b.textContent = '✓ Adicionado (toque para remover)'; }
  atualizarCarrinho();
});
$('#carrinho-limpar').onclick = () => {
  selecionados.clear();
  $$('[data-add]').forEach(b => b.textContent = '+ Adicionar ao agendamento');
  atualizarCarrinho();
};
