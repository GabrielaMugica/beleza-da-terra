/* ===== CONFIGURAÇÃO (edite aqui) ===== */
const WA = '5567996827129';
const HORAS = ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00'];
const FECHADO = [0]; // dias sem atendimento: 0 = domingo, 6 = sábado

/* nome|preço|descrição|foto. "a150" = a partir de R$ 150 */
const M = [
["Cabelos","Cortes, tratamentos, cor e penteados.","luzes-longo.jpg",{
"Cortes e finalização":`Corte feminino|120|Corte pensado para o seu rosto e estilo.|corte-curto.webp
Corte masculino|50|Corte clássico ou moderno.|corte-masculino.jpg
Corte infantil|100|Corte com paciência para os pequenos.|corte-infantil.jpg
Corte bordado|140|Remove pontas duplas preservando o comprimento.|bordado.jpg
Escova lisa|a60|Fios alinhados e com brilho.|escova-castanho.webp
Escova modelada|a80|Volume e movimento nas pontas.|loiro-medio.webp
Babyliss|a50|Ondas definidas e duradouras.|bob-ondas.webp
Penteado simples|120|Para festas e ocasiões especiais.|coque.webp
Penteado para noivas|a140|Penteado elaborado para o grande dia.|noiva-prendedor.webp`,
"Tratamentos":`Hidratação capilar|140|Devolve água, maciez e brilho.|ruivo-medio.webp
Nutrição capilar|160|Repõe óleos e reduz o frizz.|ruivo-longo.webp
Reconstrução capilar|180|Repõe massa em fios fragilizados.|escova-castanho.webp
Cauterização|a180|Sela a fibra com calor para mais resistência.|loiro-medio.webp
Cronograma capilar|350|Plano de hidratação, nutrição e reconstrução.|ruivo-longo.webp`,
"Química e coloração":`Coloração completa|a180|Cor nova da raiz às pontas.|ruivo-parede.webp
Gloss|a180|Brilho intenso e cor renovada.|penteado-ruivo.webp
Retoque de raiz|170|Cobre o crescimento e uniformiza a cor.|loiro-quadro.webp
Tonalização|130|Realça e ajusta o tom.|tonalizacao.jpg
Matização|130|Neutraliza tons amarelados ou alaranjados.|loiro-quadro.webp
Luzes loiro|a600|Fios finos iluminados.|loiro-placa.webp
Morena iluminada|a450|Iluminação suave em base escura.|luzes-longo.jpg
Descoloração global|a500|Clareamento de todo o cabelo.|descoloracao.jpg
Alisamento|a200|Fios lisos por mais tempo.|alisamento.jpg`,
"Pacotes":`Escova + hidratação|169|Cuidado e finalização juntos.|escova-castanho.webp`}],
["Unhas","Manicure, pedicure e alongamento.","nail-preto.jpg",{
"Manicure e pedicure":`Manicure tradicional|45|Cutilagem e esmaltação das mãos.|nail-nude.jpg
Pedicure tradicional|50|Cutilagem e esmaltação dos pés.|pedicure-tradicional.jpeg
Mão e pé|80|Manicure e pedicure.|mao-e-pe.jpeg
Esmaltação simples|30|Somente a troca do esmalte.|nail-nude.jpg
Esmaltação em gel|80|Mais brilho e durabilidade.|nail-azul.jpg
Spa dos pés|90|Relaxamento e cuidado para os pés.|spa-dos-pes.jpeg
Remoção de esmalte em gel|c|Retirada com cuidado. Consulte o valor.|nail-azul.jpg`,
"Alongamento":`Acrílico|180|Alongamento de unhas em acrílico.|nail-preto.jpg
Gel|145|Alongamento de unhas em gel.|nail-branco.jpg
Soft gel|130|Alongamento leve e flexível.|nail-nude.jpg
Reposição de unha|20|Reposição da unha quebrada.|nail-preto.jpg
Blindagem|90|Proteção contra quebras.|nail-branco.jpg`,
"Pacotes":`Manicure + pedicure + spa dos pés|150|Cuidado completo.|spa-dos-pes.jpeg`}],
["Maquiagem e sobrancelhas","Para o dia a dia, festas e casamentos.","noiva-sorriso.webp",{
"Maquiagem":`Maquiagem social|100|Leve e elegante.|noiva-sorriso.webp
Maquiagem para festas|140|Mais produzida e duradoura.|cabelo-mais-maquiagem.jpg
Maquiagem para noivas|200|Para o grande dia.|noiva-prendedor.webp
Cabelo + maquiagem|300|Produção completa.|cabelo-mais-maquiagem.jpg`,
"Sobrancelhas":`Design de sobrancelhas|30|Formato que valoriza o olhar.
Design com pinça|30|Modelagem fio a fio.
Design com henna|50|Desenho e preenchimento com henna.
Design de sobrancelhas + henna|50|Pacote combinado.
Design de sobrancelhas + buço|40|Pacote combinado.`}]];

/* galeria: [foto, legenda, filtro] */
const G = [
["luzes-longo.jpg","Luzes e ondas longas","Cabelo"],["loiro-quadro.webp","Loiro iluminado","Cabelo"],
["loiro-placa.webp","Mechas douradas","Cabelo"],["ruivo-longo.webp","Ruivo acobreado","Cabelo"],
["ruivo-parede.webp","Ruivo com ondas","Cabelo"],["ruivo-medio.webp","Castanho acobreado","Cabelo"],
["bob-ondas.webp","Corte médio com ondas","Cabelo"],["loiro-medio.webp","Escova modelada","Cabelo"],
["escova-castanho.webp","Pontas viradas","Cabelo"],["corte-curto.webp","Corte curto","Cabelo"],
["penteado-ruivo.webp","Meio preso com trança","Penteados"],["coque.webp","Coque trabalhado","Penteados"],
["penteado-festa.webp","Penteado de festa","Penteados"],["noiva-prendedor.webp","Semipreso com acessório","Noivas"],
["noiva-sorriso.webp","Penteado e maquiagem","Noivas"],["nail-preto.jpg","Preto com glitter","Unhas"],
["nail-branco.jpg","Francesinha com detalhes","Unhas"],["nail-azul.jpg","Esmaltação azul","Unhas"],
["nail-nude.jpg","Alongamento natural","Unhas"],
["cabelo-mais-maquiagem.jpg","Cabelo e maquiagem","Penteados"],["alisamento.jpg","Antes e depois do alisamento","Cabelo"],
["tonalizacao.jpg","Mechas pink","Cabelo"],["bordado.jpg","Corte bordado","Cabelo"]];

/* ===== utilidades ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const foto = f => 'fotos/' + f;
const preco = p => p == 'c' ? 'Consulte o valor' : p[0] == '+' ? p : p[0] == 'a' ? 'A partir de R$ ' + p.slice(1) : 'R$ ' + p;
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const parse = t => t.split('\n').map(l => { const [n, p, d, f] = l.split('|'); return { n, p, d, f }; });
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

/* ===== movimento: cabeçalho, parallax e aparecer ao rolar ===== */
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    $('#top').classList.toggle('sc', scrollY > 30);
    if (scrollY < 900) $('.hbg').style.setProperty('--py', scrollY * .25 + 'px');
    tick = false;
  });
}, { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
const observar = () => $$('.rv:not(.in)').forEach(el => io.observe(el));

/* ===== categorias e janela de serviços ===== */
const sv = $('#sv'), ag = $('#ag'), lb = $('#lb');
let cat = null, aba = null;

M.forEach(([nome, desc, f], i) => {
  const b = document.createElement('button');
  b.className = 'cat rv'; b.style.setProperty('--i', i);
  b.innerHTML = `<div class="im"><img src="${foto(f)}" alt="" loading="lazy"></div><div class="tx"><h3>${nome}</h3><p>${desc}</p><span class="btn">Ver serviços e preços</span></div>`;
  b.onclick = () => abrirCategoria(i);
  $('#servicos').append(b);
});

function abrirCategoria(i) {
  cat = M[i]; aba = Object.keys(cat[3])[0];
  $('#svt').textContent = cat[0]; $('#busca').value = '';
  $('#tabs').innerHTML = '';
  Object.keys(cat[3]).forEach(k => {
    const t = document.createElement('button');
    t.textContent = k; t.onclick = () => { aba = k; $('#busca').value = ''; mostrar(); };
    $('#tabs').append(t);
  });
  sv.showModal(); mostrar();
}

function mostrar() {
  const q = norm($('#busca').value.trim());
  $$('#tabs button').forEach(t => t.setAttribute('aria-pressed', !q && t.textContent == aba));
  const fonte = q ? Object.values(cat[3]).flatMap(parse) : parse(cat[3][aba]);
  const itens = fonte.filter(i => norm(i.n).includes(q));
  $('#list').innerHTML = itens.length ? itens.map((i, n) =>
    `<article class="item" style="animation-delay:${n * 40}ms"><img src="${foto(i.f || 'logo.png')}" alt="${i.f ? i.n : ''}" loading="lazy"><div><h3>${i.n}</h3><span class="price">${preco(i.p)}</span><p>${i.d}</p><button class="btn" data-serv="${i.n}">Agendar</button></div></article>`
  ).join('') : '<p class="sub" style="padding:20px">Nenhum serviço encontrado. Tente outra palavra.</p>';
  sv.scrollTop = 0;
}
$('#busca').oninput = mostrar;
$('#list').onclick = e => { const s = e.target.dataset.serv; if (s) { sv.close(); abrirAgenda(s); } };

/* ===== agendamento ===== */
const fs = $('#fs'), fd = $('#fd');
fs.innerHTML = '<option value="">Selecione um serviço</option>' + M.map(([n, , , abas]) =>
  Object.entries(abas).map(([k, v]) => `<optgroup label="${n} · ${k}">${parse(v).map(i => `<option>${i.n}</option>`).join('')}</optgroup>`).join('')).join('');

function abrirAgenda(servico) {
  fd.min = iso(new Date());
  if (servico) fs.value = servico;
  $('#er').textContent = ''; resumo(); ag.showModal();
}
$$('[data-ag]').forEach(b => b.onclick = () => abrirAgenda());

function dataLocal() { return fd.value ? new Date(fd.value + 'T12:00:00') : null; }

function horarios() {
  const d = dataLocal(), box = $('#slots');
  if (!d) return;
  if (FECHADO.includes(d.getDay())) {
    box.innerHTML = '<span class="erro">Não atendemos neste dia. Escolha outra data.</span>'; resumo(); return;
  }
  const hoje = iso(new Date()) == fd.value, agora = new Date().getHours() * 60 + new Date().getMinutes();
  box.innerHTML = HORAS.map(h => {
    const [hh, mm] = h.split(':'), passou = hoje && (+hh * 60 + +mm) <= agora;
    return `<input type="radio" name="h" id="h${hh}" value="${h}" ${passou ? 'disabled' : ''}><label for="h${hh}">${h}</label>`;
  }).join('');
  resumo();
}

const extenso = d => d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
const hora = () => ($('input[name=h]:checked') || {}).value;

function resumo() {
  const r = $('#rs'), d = dataLocal(), h = hora();
  const ok = fs.value && d && h && !FECHADO.includes(d.getDay());
  r.classList.toggle('on', !!ok);
  if (ok) r.textContent = `${fs.value}, ${extenso(d)}, às ${h}.`;
}
[fs, fd, $('#slots')].forEach(el => el.addEventListener('change', resumo));
fd.addEventListener('change', horarios);

$('#fm').onsubmit = e => {
  e.preventDefault();
  const d = dataLocal(), h = hora(), nome = $('#fn').value.trim(), er = $('#er');
  if (!fs.value) return er.textContent = 'Escolha o serviço.';
  if (!d) return er.textContent = 'Escolha o dia.';
  if (FECHADO.includes(d.getDay())) return er.textContent = 'Não atendemos neste dia. Escolha outra data.';
  if (!h) return er.textContent = 'Escolha o horário.';
  if (!nome) return er.textContent = 'Informe seu nome.';
  er.textContent = '';
  const msg = `Olá! Sou ${nome} e gostaria de agendar: ${fs.value}, para ${extenso(d)}, às ${h}. Podemos confirmar?`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  ag.close();
};

/* ===== galeria com filtro e visualização ampliada ===== */
const filtros = ['Tudo', ...new Set(G.map(g => g[2]))];
let atual = 'Tudo', vis = [], pos = 0;
$('#chips').innerHTML = filtros.map(f => `<button>${f}</button>`).join('');
$('#chips').onclick = e => { if (e.target.tagName == 'BUTTON') { atual = e.target.textContent; galeria(); } };

function galeria() {
  $$('#chips button').forEach(b => b.setAttribute('aria-pressed', b.textContent == atual));
  vis = G.filter(g => atual == 'Tudo' || g[2] == atual);
  $('#galeria').innerHTML = vis.map(([f, l], i) =>
    `<figure data-i="${i}" style="animation-delay:${i * 40}ms"><img src="${foto(f)}" alt="${l} — Beleza da Terra" loading="lazy"><figcaption>${l}</figcaption></figure>`).join('');
}
galeria();

function ver(i) {
  pos = (i + vis.length) % vis.length;
  $('#li').src = foto(vis[pos][0]); $('#li').alt = vis[pos][1]; $('#lc').textContent = vis[pos][1];
}
$('#galeria').onclick = e => { const f = e.target.closest('figure'); if (f) { ver(+f.dataset.i); lb.showModal(); } };
$('.nv.p').onclick = () => ver(pos - 1);
$('.nv.n').onclick = () => ver(pos + 1);
lb.addEventListener('keydown', e => { if (e.key == 'ArrowLeft') ver(pos - 1); if (e.key == 'ArrowRight') ver(pos + 1); });

/* ===== fechar janelas: botão × ou clique fora ===== */
$$('[data-fecha]').forEach(b => b.onclick = () => b.closest('dialog').close());
$$('dialog').forEach(dl => dl.addEventListener('click', e => { if (e.target == dl) dl.close(); }));

/* marcar elementos que aparecem ao rolar */
$$('.intro,.sobre-fotos figure,.quote').forEach(el => el.classList.add('rv'));
$$('.sobre-fotos figure').forEach((el, i) => el.style.setProperty('--i', i));
observar();
