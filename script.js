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

function mostrarServicos() {
  const grupos = M[categoriaAtual][1];
  $('#lista-servicos').innerHTML = Object.entries(grupos).map(([grupo, texto]) =>
    `<p class="grupo">${grupo}</p>` + parse(texto).map(s => `
      <article class="servico">
        <button aria-expanded="false">
          <span class="nome">${s.n}</span>
          <span class="preco">${preco(s.p)}</span>
        </button>
        <div class="detalhe" hidden>
          <p>${s.d}</p>
          <button class="btn" type="button" data-add="${s.n}|${s.p}">+ Adicionar ao agendamento</button>
        </div>
      </article>`).join('')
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

/* ===== aviso de instalação do app (um caminho por aparelho) =====
   Android/Chrome: quando o navegador oferece a instalação
   (beforeinstallprompt), mostramos o aviso com o botão
   "Instalar app do salão"; sem a oferta, ensinamos o caminho
   do menu ⋮. iPhone: a Apple não deixa o site oferecer, então
   ensinamos o caminho do Safari. Se a pessoa dispensar, não
   mostramos de novo (localStorage). Se já estiver com o app
   instalado (tela cheia), o aviso nem aparece. */
(function avisoInstalar() {
  const aviso = $('#aviso-instalar'), btn = $('#btn-instalar'), texto = $('#texto-instalar');
  const jaInstalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (jaInstalado || localStorage.getItem('instalar-dispensado')) return;

  const ehIPhone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const ehAndroid = /Android/.test(navigator.userAgent);
  let convite = null;

  const dispensar = () => { aviso.hidden = true; localStorage.setItem('instalar-dispensado', '1'); };
  $('#fechar-instalar').onclick = dispensar;
  addEventListener('appinstalled', () => { aviso.hidden = true; });

  if (ehIPhone) {
    texto.innerHTML = '📲 <strong>Tenha o app do salão no iPhone:</strong> no Safari, toque em <strong>Compartilhar</strong> (quadradinho com seta) e depois em <strong>Adicionar à Tela de Início</strong>.';
    aviso.hidden = false;
    return;
  }
  if (!ehAndroid) return; // no computador, sem aviso

  texto.innerHTML = '📲 <strong>Tenha o app do salão no celular:</strong> no Chrome, toque no menu <strong>⋮</strong> e depois em <strong>Instalar app</strong> (ou Adicionar à tela inicial).';
  aviso.hidden = false;

  /* Se o Chrome oferecer a instalação, o botão aparece e
     instala com um toque, sem precisar do menu. */
  addEventListener('beforeinstallprompt', evento => {
    evento.preventDefault();
    convite = evento;
    texto.innerHTML = '📲 <strong>Tenha o app do salão no celular:</strong> cartão fidelidade sempre à mão, sem baixar nada de loja.';
    btn.hidden = false;
    aviso.hidden = false;
  });
  btn.onclick = async () => {
    if (!convite) return;
    convite.prompt();
    const { outcome } = await convite.userChoice;
    convite = null;
    if (outcome === 'accepted') aviso.hidden = true; else dispensar();
  };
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
