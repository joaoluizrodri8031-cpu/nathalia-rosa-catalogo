(function () {
'use strict';

var TRAD = [ { id: 'brigadeiro', label: 'Brigadeiro' }, { id: 'leite', label: 'Leite em pó' }, { id: 'amendoim', label: 'Amendoim' } ];
var GOURMET = [ { id: 'maracuja', label: 'Maracujá com brownie trufado' }, { id: 'avela', label: 'Leite em pó com creme de avelã' }, { id: 'nozes', label: 'Nozes' } ];
var TAMANHOS = [ { id: 'p', label: '3 a 5 porções' }, { id: 'g', label: '8 a 10 porções' } ];
function sabor(options) { return { id: 'sabor', legend: 'Escolha o sabor', max: 1, options: options }; }
function tamanho(options) { return { id: 'tamanho', legend: 'Escolha o tamanho', max: 1, options: options }; }

var PRODUTOS = [
{ id: 'chocotone', rank: 1, cat: 'chocotone', name: 'Chocotone recheado', img: 'assets/chocotone.jpg', alt: 'Chocotone recheado com cobertura de chocolate e um brigadeiro no topo, ao lado da caixa de presente kraft', price: 70, size: '250 g · peso final aprox. 500 g', groups: [ sabor(TRAD) ],
  short: 'Recheios tradicionais: brigadeiro, leite em pó ou amendoim.',
  desc: 'Chocotone recheado com o recheio tradicional que você preferir: brigadeiro, leite em pó ou amendoim.' },
{ id: 'chocotone-gourmet', rank: 2, cat: 'chocotone', name: 'Chocotone recheado gourmet', img: 'assets/chocotone-gourmet.jpg', alt: 'Chocotone recheado gourmet com creme de chocolate e pedaços de brownie, ao lado da caixa de presente kraft', price: 80, size: '250 g · peso final aprox. 500 g', groups: [ sabor(GOURMET) ],
  short: 'Maracujá com brownie trufado, leite em pó com creme de avelã ou nozes.',
  desc: 'Chocotone recheado gourmet nos sabores maracujá com brownie trufado, leite em pó com creme de avelã ou nozes.' },
{ id: 'mini-tradicional', rank: 3, cat: 'mini', name: 'Mini chocotone recheado tradicional', img: 'assets/mini-tradicional.jpg', alt: 'Mini chocotone recheado com cobertura de doce de leite e raspas brancas, ao lado da caixinha Feliz Natal', price: 30, size: '100 g · peso final aprox. 200 g', groups: [ sabor(TRAD) ],
  short: 'Brigadeiro, leite em pó ou amendoim.',
  desc: 'A versão mini do nosso chocotone recheado, com recheio tradicional de brigadeiro, leite em pó ou amendoim.' },
{ id: 'mini-gourmet', rank: 4, cat: 'mini', name: 'Mini chocotone recheado gourmet', img: 'assets/mini-gourmet.jpg', alt: 'Mini chocotone recheado gourmet com calda de chocolate, ao lado da caixinha Feliz Natal', price: 35, size: '100 g · peso final aprox. 200 g', groups: [ sabor(GOURMET) ],
  short: 'Maracujá com brownie trufado, leite em pó com creme de avelã ou nozes.',
  desc: 'A versão mini do chocotone gourmet, nos sabores maracujá com brownie trufado, leite em pó com creme de avelã ou nozes.' },
{ id: 'kit-brigadeiros', rank: 5, cat: 'kit', name: 'Kit com 6 brigadeiros', img: 'assets/kit-brigadeiros.jpg', alt: 'Caixa kraft com árvore de Natal desenhada e 6 brigadeiros, de chocolate e de amendoim', price: 35, size: '6 brigadeiros · 20 g cada',
  groups: [ { id: 'sabor', legend: 'Escolha até 2 sabores', max: 2, hint: 'Os 6 brigadeiros são divididos entre os sabores escolhidos.', options: [ { id: 'leite', label: 'Leite em pó' }, { id: 'brigadeiro', label: 'Brigadeiro' }, { id: 'amendoim', label: 'Amendoim' }, { id: 'nozes', label: 'Nozes' } ] } ],
  short: 'Escolha até 2 sabores: leite em pó, brigadeiro, amendoim ou nozes.',
  desc: 'Kit com 6 brigadeiros de 20 g cada. Você escolhe até 2 sabores entre leite em pó, brigadeiro, amendoim e nozes.' },
{ id: 'kit-brownies', rank: 6, tags: ['Mix de castanhas'], cat: 'kit', name: 'Kit mini brownies com mix de castanhas', img: 'assets/kit-brownies.jpg', alt: 'Mini brownies com nozes em uma tigelinha branca, ao lado da caixinha Feliz Natal', price: 35, size: '8 mini brownies de 4 cm · aprox. 120 g', groups: [],
  short: '8 mini brownies de 4 cm com mix de castanhas.',
  desc: 'Kit com 8 mini brownies de 4 cm cobertos com mix de castanhas. Peso total aprox. 120 g.' },
{ id: 'bombom-aberto', rank: 7, cat: 'compartilhar', name: 'Bombom aberto', img: 'assets/bombom-aberto.jpg', alt: 'Bombom aberto de uva em travessa transparente: recheio claro de leite em pó, cobertura de ganache com raspas de chocolate e uvas verdes', price: 80, fromPrice: true, size: 'Serve de 3 a 10 porções',
  groups: [ sabor([ { id: 'uva', label: 'Uva' }, { id: 'morango', label: 'Morango' } ]), tamanho(TAMANHOS) ],
  table: { 'uva|p': 80, 'uva|g': 150, 'morango|p': 95, 'morango|g': 180 },
  short: 'Recheio de leite em pó e ganache, de uva ou de morango.',
  desc: 'Bombom aberto de uva ou de morango, com recheio de leite em pó e ganache. Em travessa para servir de 3 a 5 ou de 8 a 10 porções.' },
{ id: 'travessa-brownie', rank: 8, cat: 'compartilhar', name: 'Travessa de brownie', img: 'assets/travessa-brownie.jpg', alt: 'Travessa transparente com camada de brownie, creme claro, fios de chocolate e cubos de brownie por cima', price: 80, fromPrice: true, size: 'Serve de 3 a 10 porções',
  groups: [ sabor([ { id: 'brigadeiro', label: 'Brigadeiro' }, { id: 'avela', label: 'Leite em pó com creme de avelã' }, { id: 'morango', label: 'Leite em pó com geleia de morango' } ]), tamanho([ { id: 'p', label: '3 a 5 porções', price: 80 }, { id: 'g', label: '8 a 10 porções', price: 150 } ]) ],
  short: 'Brigadeiro, leite em pó com creme de avelã ou com geleia de morango.',
  desc: 'Travessa de brownie nos sabores brigadeiro, leite em pó com creme de avelã ou leite em pó com geleia de morango, para servir de 3 a 5 ou de 8 a 10 porções.' },
{ id: 'travessa-trufado', rank: 8.5, cat: 'compartilhar', name: 'Travessa de brownie trufado', img: 'assets/travessa-trufado.jpg', alt: 'Travessa transparente com base de brownie, creme claro trufado e cobertura de chocolate com raspas', price: 90, fromPrice: true, size: 'Serve de 3 a 10 porções',
  groups: [ sabor([ { id: 'maracuja', label: 'Maracujá' }, { id: 'leite', label: 'Leite em pó' } ]), tamanho([ { id: 'p', label: '3 a 5 porções', price: 90 }, { id: 'g', label: '8 a 10 porções', price: 170 } ]) ],
  short: 'Maracujá ou leite em pó, para 3 a 5 ou 8 a 10 porções.',
  desc: 'Travessa de brownie trufado nos sabores maracujá ou leite em pó, para servir de 3 a 5 ou de 8 a 10 porções.' },
{ id: 'guirlanda', rank: 9, cat: 'guirlanda', name: 'Guirlanda de brownie', img: 'assets/guirlanda.jpg', alt: 'Guirlanda de brownie decorada com brigadeiros, nozes e laço com o nome Nathalia Rosa, sobre tábua de madeira', price: 150, fromPrice: true, size: '18 cm · aprox. 900 g',
  groups: [ sabor([ { id: 'leite', label: 'Leite em pó', price: 150 }, { id: 'brigadeiro', label: 'Brigadeiro', price: 150 }, { id: 'avela', label: 'Leite em pó com creme de avelã', price: 160 } ]) ],
  short: 'Decorada com brigadeiros e mix de castanhas. 18 cm.',
  desc: 'Guirlanda de brownie decorada com brigadeiros e mix de castanhas. Perfeita para a mesa de Natal.' }
];

var WHATSAPP = '5521964174695';
var SECTIONS = [ ['chocotone', 'Chocotones', 'Chocotones'], ['mini', 'Mini chocotones', 'Mini chocotones'], ['kit', 'Kits', 'Kits'], ['compartilhar', 'Para compartilhar', 'Para compartilhar'], ['guirlanda', 'Guirlanda de brownie', 'Guirlanda'] ];
var STORE_KEY = 'nathalia-rosa-carrinho-natal-v3';

var ICON_PLUS = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>';
var ICON_X = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12"></path><path d="M18 6L6 18"></path></svg>';
var ICON_CHECK = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F2C9C6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"></path></svg>';
var ICON_BAG = '<svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#C98F8B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1.2 12.2a1 1 0 0 1-1 .8H8.2a1 1 0 0 1-1-.8z"></path><path d="M9 7V6a3 3 0 0 1 6 0v1"></path></svg>';
var ICON_WA = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"></path><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-1.8-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-1.8z"></path></svg>';

function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function brl(v) { return 'R$ ' + v.toFixed(2).replace('.', ','); }
function byId(id) { return PRODUTOS.filter(function (p) { return p.id === id; })[0]; }
function optIn(g, oid) { return g.options.filter(function (o) { return o.id === oid; })[0]; }
function listPrice(p) { return (p.fromPrice ? 'A partir de ' : '') + brl(p.price); }
function splitKey(k) { var i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; }
function encodePicks(p, picks) {
  return p.groups.map(function (g) {
    var ids = g.options.map(function (o) { return o.id; }).filter(function (id) { return (picks[g.id] || []).indexOf(id) !== -1; });
    return g.id + '=' + ids.join('+');
  }).join(';');
}
function decodePicks(p, okey) {
  var picks = {};
  if (!okey) return picks;
  okey.split(';').forEach(function (part) { var kv = part.split('='); picks[kv[0]] = kv[1] ? kv[1].split('+') : []; });
  return picks;
}
function complete(p, picks) {
  return p.groups.every(function (g) {
    var ids = picks[g.id] || [];
    return ids.length >= 1 && ids.length <= g.max && ids.every(function (id) { return !!optIn(g, id); });
  });
}
function validKey(p, okey) { return p.groups.length ? complete(p, decodePicks(p, okey)) : okey === ''; }
function pickLabel(p, picks) {
  return p.groups.map(function (g) { return (picks[g.id] || []).map(function (id) { return optIn(g, id).label; }).join(' + '); }).filter(Boolean).join(' · ');
}
function priceFor(p, picks) {
  if (p.table) {
    var f = (picks.sabor || [])[0], t = (picks.tamanho || [])[0];
    if (f && t) return p.table[f + '|' + t];
    return p.price;
  }
  var price = p.price;
  p.groups.forEach(function (g) {
    var ids = picks[g.id] || [];
    if (g.max === 1 && ids.length === 1) { var o = optIn(g, ids[0]); if (o && o.price != null) price = o.price; }
  });
  return price;
}
function optionExtra(p, g, o, picks) {
  if (p.table && g.id === 'tamanho') {
    var f = (picks.sabor || [])[0];
    if (f) return brl(p.table[f + '|' + o.id]);
    var vals = Object.keys(p.table).filter(function (k) { return k.split('|')[1] === o.id; }).map(function (k) { return p.table[k]; });
    return 'a partir de ' + brl(Math.min.apply(null, vals));
  }
  return o.price != null ? brl(o.price) : '';
}
function flavorTags(p) {
  if (p.tags) return p.tags;
  var g = p.groups.filter(function (x) { return x.id === 'sabor'; })[0];
  return g ? g.options.map(function (o) { return o.label; }) : [];
}

var state = { active: 'chocotone', selId: null, selQty: 1, picks: {}, cart: {}, cartOpen: false, toast: '', name: '', notes: '' };
var toastTimer = null;
var lastFocus = null;

try {
  var raw = window.localStorage.getItem(STORE_KEY);
  if (raw) {
    var saved = JSON.parse(raw);
    Object.keys(saved.cart || {}).forEach(function (k) {
      var parts = splitKey(k), p = byId(parts[0]);
      if (p && validKey(p, parts[1]) && saved.cart[k] > 0) state.cart[k] = saved.cart[k];
    });
    state.name = saved.name || '';
  }
} catch (e) {}

function save() {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify({ cart: state.cart, name: state.name })); } catch (e) {}
}
function setState(patch, opts) {
  var prevActive = state.active;
  Object.assign(state, patch);
  save();
  render(opts || {});
  if (prevActive !== state.active) centerTab(state.active);
}

var $ = function (id) { return document.getElementById(id); };

function cartKeys() {
  var keys = Object.keys(state.cart).filter(function (k) { var pr = splitKey(k), p = byId(pr[0]); return p && validKey(p, pr[1]) && state.cart[k] > 0; });
  keys.sort(function (a, b) { return byId(splitKey(a)[0]).rank - byId(splitKey(b)[0]).rank || (a < b ? -1 : 1); });
  return keys;
}
function cartTotals() {
  var count = 0, total = 0;
  cartKeys().forEach(function (k) {
    var parts = splitKey(k), p = byId(parts[0]), n = state.cart[k];
    count += n; total += priceFor(p, decodePicks(p, parts[1])) * n;
  });
  return { count: count, total: total };
}
function waHref() {
  var msg = ['Olá, Nathalia! Quero fazer um pedido pelo catálogo:', ''];
  var t = cartTotals();
  cartKeys().forEach(function (k) {
    var parts = splitKey(k), p = byId(parts[0]), picks = decodePicks(p, parts[1]), n = state.cart[k];
    var label = pickLabel(p, picks);
    msg.push('• ' + n + 'x ' + p.name + (label ? ' (' + label + ')' : '') + ' — ' + brl(priceFor(p, picks) * n));
  });
  msg.push('');
  msg.push('Total: ' + brl(t.total));
  if (state.name.trim()) msg.push('Nome: ' + state.name.trim());
  if (state.notes.trim()) msg.push('Observações: ' + state.notes.trim());
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg.join('\n'));
}

function addToCart(id, okey, q) {
  var key = id + '|' + okey;
  var cart = Object.assign({}, state.cart);
  cart[key] = Math.min(50, (cart[key] || 0) + q);
  showToast(q + 'x ' + byId(id).name + ' no carrinho', { cart: cart });
}
function setCart(key, q) {
  var cart = Object.assign({}, state.cart);
  if (q <= 0) delete cart[key]; else cart[key] = Math.min(50, q);
  setState({ cart: cart });
}
function showToast(text, extra) {
  setState(Object.assign({ toast: text }, extra || {}));
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { setState({ toast: '' }); }, 2200);
}
function togglePick(p, gid, oid) {
  var g = p.groups.filter(function (x) { return x.id === gid; })[0];
  var picks = Object.assign({}, state.picks);
  var cur = picks[g.id] || [];
  if (g.max === 1) picks[g.id] = [oid];
  else if (cur.indexOf(oid) !== -1) picks[g.id] = cur.filter(function (x) { return x !== oid; });
  else if (cur.length < g.max) picks[g.id] = cur.concat([oid]);
  setState({ picks: picks }, { keepScroll: true });
}

/* ---------- render ---------- */
function renderTabs() {
  $('tabs').innerHTML = SECTIONS.map(function (sec) {
    return '<button type="button" id="tab-' + sec[0] + '" class="tab" aria-current="' + (state.active === sec[0]) + '" data-act="tab" data-id="' + sec[0] + '">' + esc(sec[2]) + '</button>';
  }).join('');
}
function renderSections() {
  $('sections').innerHTML = SECTIONS.map(function (sec) {
    var items = PRODUTOS.filter(function (p) { return p.cat === sec[0]; }).sort(function (a, b) { return a.rank - b.rank; });
    return '<section id="sec-' + sec[0] + '" class="sec" aria-labelledby="h-' + sec[0] + '" style="padding-top: 24px">' +
      '<h2 id="h-' + sec[0] + '" class="cathead">' + esc(sec[1]) + '</h2><div class="grid">' +
      items.map(function (p) {
        var direct = p.groups.length === 0;
        var inCart = 0;
        Object.keys(state.cart).forEach(function (k) { if (splitKey(k)[0] === p.id) inCart += state.cart[k]; });
        return '<article class="row">' +
          '<button type="button" class="rowmain" data-act="open" data-id="' + p.id + '" aria-label="' + esc(p.name + ', ' + listPrice(p) + '. Ver detalhes') + '">' +
          '<span class="rname">' + esc(p.name) + '</span><span class="rdesc">' + esc(p.short) + '</span><span class="rprice">' + esc(listPrice(p)) + '</span>' +
          '<span class="rtags">' + flavorTags(p).map(function (t) { return '<span class="rtag">' + esc(t) + '</span>'; }).join('') + '</span></button>' +
          '<div style="position: relative; flex: 0 0 auto">' +
          '<button type="button" class="thumbbtn" data-act="open" data-id="' + p.id + '" tabindex="-1" aria-hidden="true"><img src="' + p.img + '" alt="" loading="lazy" width="112" height="112" style="width: 100%; height: 100%; object-fit: cover; display: block"></button>' +
          (inCart ? '<span class="qtytag" aria-hidden="true">' + inCart + '</span>' : '') +
          '<button type="button" class="plus" data-act="' + (direct ? 'quick' : 'open') + '" data-id="' + p.id + '" aria-label="' + esc(direct ? 'Adicionar 1 ' + p.name + ' ao carrinho' : 'Escolher opções de ' + p.name) + '">' + ICON_PLUS + '</button>' +
          '</div></article>';
      }).join('') + '</div></section>';
  }).join('');
}
function renderHeader() {
  var t = cartTotals();
  $('cartBtn').setAttribute('aria-label', 'Abrir carrinho, ' + (t.count === 1 ? '1 item' : t.count + ' itens'));
  var b = $('cartBadge');
  b.textContent = t.count;
  b.hidden = t.count === 0;
}
function renderBar() {
  var t = cartTotals();
  var p = byId(state.selId);
  $('bar').innerHTML = (t.count > 0 && !state.cartOpen && !p) ?
    '<div class="cartbar"><button type="button" class="cartbarbtn" data-act="openCart"><span class="count">' + t.count + '</span><span>Ver carrinho</span><span>' + brl(t.total) + '</span></button></div>' : '';
}
function renderToast() {
  $('toast').innerHTML = state.toast ? '<div class="toast" role="status">' + ICON_CHECK + esc(state.toast) + '</div>' : '';
}
function renderSheet(opts) {
  var el = $('sheet');
  var p = byId(state.selId);
  if (!p) { el.innerHTML = ''; return; }
  var prevScroll = opts.keepScroll && el.querySelector('.sheetbody') ? el.querySelector('.sheetbody').scrollTop : 0;
  var picks = state.picks, q = state.selQty;
  var done = complete(p, picks);
  var unit = priceFor(p, picks);
  var missing = p.groups.filter(function (g) { return !(picks[g.id] || []).length; });
  var groups = p.groups.map(function (g) {
    var ids = picks[g.id] || [];
    var req = ids.length === 0 ? 'OBRIGATÓRIO' : (g.max > 1 ? ids.length + '/' + g.max : 'OK');
    return '<fieldset style="border: 0; padding: 0; margin: 10px 0 0; min-width: 0">' +
      '<legend style="padding: 0 0 6px; font-size: 15px; font-weight: 600; color: #2B1A1D">' + esc(g.legend) + ' <span class="' + (ids.length ? 'req ok' : 'req') + '">' + req + '</span></legend>' +
      (g.hint ? '<p style="margin: 0 0 4px; font-size: 12.5px; color: #7A6668">' + esc(g.hint) + '</p>' : '') +
      g.options.map(function (o) {
        var on = ids.indexOf(o.id) !== -1;
        var dis = g.max > 1 && !on && ids.length >= g.max;
        var extra = optionExtra(p, g, o, picks);
        return '<label class="opt"><span>' + esc(o.label) + (extra ? '<small>' + esc(extra) + '</small>' : '') + '</span>' +
          '<input type="' + (g.max > 1 ? 'checkbox' : 'radio') + '" name="' + p.id + '-' + g.id + '" data-act="pick" data-g="' + g.id + '" data-o="' + o.id + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '></label>';
      }).join('') + '</fieldset>';
  }).join('');
  var addLabel = done ? 'Adicionar' : (missing[0] && missing[0].id === 'tamanho' ? 'Escolha o tamanho' : 'Escolha o sabor');
  el.innerHTML =
    '<div class="overlay" data-act="closeSel"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dlg-titulo">' +
    '<span class="grabber" aria-hidden="true"></span><div class="sheetbody" style="flex: 1; overflow: auto">' +
    '<div style="position: relative; width: 100%; aspect-ratio: 1 / 1; max-height: 440px; background: #1E1C1B"><img src="' + p.img + '" alt="' + esc(p.alt) + '" style="width: 100%; height: 100%; object-fit: contain; display: block">' +
    '<button type="button" class="closebtn" data-act="closeSel" aria-label="Fechar" style="position: absolute; right: 12px; top: 16px">' + ICON_X + '</button></div>' +
    '<div style="display: flex; flex-direction: column; gap: 10px; padding: 20px 20px 8px">' +
    '<h2 id="dlg-titulo" style="margin: 0; font-family: \'DM Serif Display\', serif; font-weight: 400; font-size: 26px; line-height: 1.15; color: #2B1A1D">' + esc(p.name) + '</h2>' +
    '<p style="margin: 0; font-family: \'Montserrat\', sans-serif; font-size: 13px; color: #7A6668">' + esc(p.size) + '</p>' +
    '<p style="margin: 0; font-family: \'Montserrat\', sans-serif; font-size: 14.5px; line-height: 1.65; color: #7A6668">' + esc(p.desc) + '</p>' +
    '<p style="margin: 2px 0 0; font-size: 18px; font-weight: 600; color: #2B1A1D">' + esc(listPrice(p)) + '</p>' + groups + '</div></div>' +
    '<div style="display: flex; align-items: center; gap: 10px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid #EFE0DE; background: #FFFFFF">' +
    '<div class="stepper" role="group" aria-label="Quantidade"><button type="button" data-act="selDec" aria-label="Diminuir quantidade"' + (q <= 1 ? ' disabled' : '') + '>−</button><span aria-live="polite">' + q + '</span><button type="button" data-act="selInc" aria-label="Aumentar quantidade">+</button></div>' +
    '<button type="button" class="cta" data-act="add"' + (done ? '' : ' disabled style="justify-content: center"') + '><span>' + addLabel + '</span>' + (done ? '<span>' + brl(unit * q) + '</span>' : '') + '</button>' +
    '</div></div></div>';
  if (prevScroll) el.querySelector('.sheetbody').scrollTop = prevScroll;
}
function renderCart(opts) {
  var el = $('cart');
  if (!state.cartOpen) { el.innerHTML = ''; return; }
  var prevScroll = opts.keepScroll && el.querySelector('.cartbody') ? el.querySelector('.cartbody').scrollTop : 0;
  var t = cartTotals();
  var head = '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px 14px 20px; border-bottom: 1px solid #EFE0DE">' +
    '<h2 id="carrinho-titulo" style="margin: 0; font-family: \'DM Serif Display\', serif; font-weight: 400; font-size: 24px; color: #2B1A1D">Seu pedido</h2>' +
    '<button type="button" class="closebtn" data-act="closeCart" aria-label="Fechar carrinho" style="box-shadow: none; background: #FBF6F5">' + ICON_X + '</button></div>';
  var body;
  if (!t.count) {
    body = '<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 32px; text-align: center">' + ICON_BAG +
      '<p style="margin: 0; font-family: \'DM Serif Display\', serif; font-size: 22px; color: #2B1A1D">Seu carrinho está vazio</p>' +
      '<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #7A6668">Toque em um doce, escolha as opções e adicione.</p></div>';
  } else {
    var lines = cartKeys().map(function (k) {
      var parts = splitKey(k), p = byId(parts[0]), picks = decodePicks(p, parts[1]), n = state.cart[k];
      var label = pickLabel(p, picks);
      return '<li style="display: flex; gap: 12px; align-items: center; padding: 14px 0; border-bottom: 1px solid #EFE0DE">' +
        '<img src="' + p.img + '" alt="" style="width: 56px; height: 56px; border-radius: 10px; object-fit: cover; background: #F3DCDA; flex: 0 0 auto">' +
        '<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">' +
        '<p style="margin: 0; font-family: \'DM Serif Display\', serif; font-size: 17px; line-height: 1.2; color: #2B1A1D">' + esc(p.name) + '</p>' +
        (label ? '<p style="margin: 0; font-family: \'Montserrat\', sans-serif; font-size: 12.5px; color: #7A6668">' + esc(label) + '</p>' : '') +
        '<p style="margin: 0; font-size: 13.5px; font-weight: 600; color: #2B1A1D">' + brl(priceFor(p, picks) * n) + '</p>' +
        '<button type="button" class="linkbtn" data-act="remove" data-k="' + esc(k) + '" style="align-self: flex-start">Remover</button></div>' +
        '<div class="stepper sm" role="group" aria-label="' + esc('Quantidade de ' + p.name) + '"><button type="button" data-act="lineDec" data-k="' + esc(k) + '" aria-label="Diminuir quantidade">−</button><span>' + n + '</span><button type="button" data-act="lineInc" data-k="' + esc(k) + '" aria-label="Aumentar quantidade">+</button></div></li>';
    }).join('');
    body = '<div class="cartbody" style="flex: 1; overflow: auto; padding: 4px 20px 20px"><ul style="margin: 0; padding: 0; list-style: none">' + lines + '</ul>' +
      '<button type="button" class="linkbtn" data-act="closeCart" style="margin-top: 8px">+ Adicionar mais doces</button>' +
      '<div style="display: flex; flex-direction: column; gap: 14px; margin-top: 18px">' +
      '<p style="margin: 0; font-size: 12px; font-weight: 600; letter-spacing: 2px; color: #5E1729">SEUS DADOS</p>' +
      '<label class="field">Seu nome<input id="fName" type="text" autocomplete="name" placeholder="Como podemos te chamar?" value="' + esc(state.name) + '"></label>' +
      '<label class="field">Observações <span style="font-weight: 400; color: #7A6668">(opcional)</span><textarea id="fNotes" rows="2" placeholder="Ex.: é para presente, melhor horário…">' + esc(state.notes) + '</textarea></label>' +
      '</div></div>' +
      '<div style="padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid #EFE0DE; background: #FFFFFF; display: flex; flex-direction: column; gap: 8px">' +
      '<div style="display: flex; justify-content: space-between; align-items: baseline; padding: 0 4px"><span style="font-size: 14px; color: #7A6668">Total</span><span style="font-size: 20px; font-weight: 600; color: #2B1A1D">' + brl(t.total) + '</span></div>' +
      '<a id="waLink" class="cta wa" href="' + waHref() + '" target="_blank" rel="noopener" style="justify-content: center">' + ICON_WA + 'Enviar pedido no WhatsApp</a></div>';
  }
  el.innerHTML = '<div class="overlay cartoverlay" data-act="closeCart"><div class="sheet cartsheet" role="dialog" aria-modal="true" aria-labelledby="carrinho-titulo">' + head + body + '</div></div>';
  if (prevScroll && el.querySelector('.cartbody')) el.querySelector('.cartbody').scrollTop = prevScroll;
}
function render(opts) {
  renderTabs();
  renderSections();
  renderHeader();
  renderBar();
  renderToast();
  renderSheet(opts);
  renderCart(opts);
  document.body.style.overflow = (state.selId || state.cartOpen) ? 'hidden' : '';
}

/* ---------- interactions ---------- */
function centerTab(id) {
  var tab = $('tab-' + id);
  if (!tab) return;
  var bar = tab.parentNode;
  try { bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2, behavior: 'smooth' }); } catch (e) {}
}
function openSheet(id) {
  lastFocus = document.activeElement;
  setState({ selId: id, selQty: 1, picks: {} });
  var c = document.querySelector('#sheet .closebtn'); if (c) c.focus();
}
function closeOverlays() {
  setState({ selId: null, selQty: 1, picks: {}, cartOpen: false });
  if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
}

document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-act]');
  if (!t) return;
  var act = t.getAttribute('data-act');
  if ((act === 'closeSel' || act === 'closeCart') && t.classList.contains('overlay') && e.target !== t) return;
  if (act === 'pick') return;
  var id = t.getAttribute('data-id'), k = t.getAttribute('data-k');
  switch (act) {
    case 'tab':
      setState({ active: id });
      var sec = $('sec-' + id); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;
    case 'open': openSheet(id); break;
    case 'quick': addToCart(id, '', 1); break;
    case 'closeSel': case 'closeCart': closeOverlays(); break;
    case 'openCart': lastFocus = document.activeElement; setState({ cartOpen: true, selId: null }); var cb = document.querySelector('#cart .closebtn'); if (cb) cb.focus(); break;
    case 'selInc': setState({ selQty: Math.min(50, state.selQty + 1) }, { keepScroll: true }); break;
    case 'selDec': setState({ selQty: Math.max(1, state.selQty - 1) }, { keepScroll: true }); break;
    case 'add':
      var p = byId(state.selId);
      if (!p || !complete(p, state.picks)) return;
      var q = state.selQty, okey = encodePicks(p, state.picks);
      setState({ selId: null, selQty: 1, picks: {} });
      addToCart(p.id, okey, q);
      break;
    case 'lineInc': setCart(k, state.cart[k] + 1); break;
    case 'lineDec': setCart(k, state.cart[k] - 1); break;
    case 'remove': setCart(k, 0); break;
  }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.getAttribute('data-act') === 'pick') togglePick(byId(state.selId), t.getAttribute('data-g'), t.getAttribute('data-o'));
});
document.addEventListener('input', function (e) {
  if (e.target.id === 'fName') { state.name = e.target.value; save(); }
  else if (e.target.id === 'fNotes') { state.notes = e.target.value; }
  else return;
  var a = $('waLink'); if (a) a.href = waHref();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && (state.selId || state.cartOpen)) closeOverlays();
});
$('cartBtn').addEventListener('click', function () { lastFocus = this; setState({ cartOpen: true, selId: null }); var cb = document.querySelector('#cart .closebtn'); if (cb) cb.focus(); });

window.addEventListener('scroll', function () {
  var active = SECTIONS[0][0];
  SECTIONS.forEach(function (sec) {
    var el = $('sec-' + sec[0]);
    if (el && el.getBoundingClientRect().top - 140 <= 0) active = sec[0];
  });
  if (active !== state.active) { state.active = active; renderTabs(); centerTab(active); }
}, { passive: true });

render({});
})();
