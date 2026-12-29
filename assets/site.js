// Prevenir o arraste de imagens estáticas, dinâmicas e vinculadas.
document.addEventListener('dragstart', event => {
	const target = event.target;

	if (!(target instanceof Element)) return;

	const isImage = target.closest('img');
	const imageLink = target.closest('a')?.querySelector('img');

	if (isImage || imageLink) {
		event.preventDefault();
	}
}, true);

// Catálogo de produtos
const catalogoProdutos =[
	{
		"id": "rad-santana",
		"category": "Radiadores",
		"title": "Radiador Santana / Quantum",
		"app": "Versailles e Royale · 1995 · com ar, 2 retornos",
		"ref": "55432",
		"brand": "",
		"featured": false,
		"image": "assets/produtos/rad-santana.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Volkswagen",
		"model": "Santana / Quantum / Versailles / Royale",
		"year": "1995",
		"engine": "",
		"line": "Radiadores para carros",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "rad-santafe35",
		"category": "Radiadores",
		"title": "Radiador Santa Fé 3.5",
		"app": "Hyundai · 2011 em diante",
		"ref": "",
		"brand": "",
		"featured": false,
		"image": "assets/produtos/rad-santafe35.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Hyundai",
		"model": "Santa Fé",
		"year": "2011 em diante",
		"engine": "3.5",
		"line": "Radiadores para carros",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "rad-santafe20",
		"category": "Radiadores",
		"title": "Radiador Santa Fé 2.0",
		"app": "Hyundai · 2013 a 2018",
		"ref": "56432 BR",
		"brand": "Tecfan",
		"featured": false,
		"image": "assets/produtos/rad-santafe20.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Hyundai",
		"model": "Santa Fé",
		"year": "2013 a 2018",
		"engine": "2.0",
		"line": "Radiadores para carros",
		"oem": [
			"253102B970",
			"25310-2B970",
			"253102B990",
			"25310-2B990",
			"253102P360",
			"25310-2P360",
			"253102P370",
			"25310-2P370"
		],
		"ean": "7908176633707",
		"warranty": "3 meses"
	},
	{
		"id": "fan-polo",
		"category": "Eletroventiladores",
		"title": "Ventoinha Polo / Virtus 1.0",
		"app": "Volkswagen · 2018 em diante · com ar",
		"ref": "223310",
		"brand": "Tecfan",
		"featured": true,
		"image": "assets/produtos/fan-polo.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Volkswagen",
		"model": "Polo / Virtus",
		"year": "2018 em diante",
		"engine": "1.0",
		"line": "",
		"oem": [
			"2GB.121.207",
			"2GB.121.203",
			"2GB121207",
			"2GB121203",
			"1557192B",
			"5020913"
		],
		"ean": "",
		"warranty": "3 meses"
	},
	{
		"id": "fan-peugeot",
		"category": "Eletroventiladores",
		"title": "Ventoinha 308 / 5008",
		"app": "Peugeot · 2020 em diante",
		"ref": "23601",
		"brand": "",
		"featured": true,
		"image": "assets/produtos/fan-peugeot.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Peugeot",
		"model": "308 / 5008",
		"year": "2020 em diante",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "fan-pajero",
		"category": "Eletroventiladores",
		"title": "Ventoinha do condensador Pajero GLS",
		"app": "Mitsubishi · 1992 a 2000",
		"ref": "23401",
		"brand": "Tecfan",
		"featured": true,
		"image": "assets/produtos/fan-pajero.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Mitsubishi",
		"model": "Pajero GLS",
		"year": "1992 a 2000",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "def-uno",
		"category": "Defletores",
		"title": "Defletor Uno Fire",
		"app": "Fiat · com ar-condicionado",
		"ref": "33024",
		"brand": "Valeo",
		"featured": false,
		"image": "assets/produtos/def-uno.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Fiat",
		"model": "Uno Fire",
		"year": "",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "def-tucson",
		"category": "Defletores",
		"title": "Defletor Tucson 2.7",
		"app": "Hyundai · 2006 em diante · suporte baixo",
		"ref": "34008",
		"brand": "",
		"featured": false,
		"image": "assets/produtos/def-tucson.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Hyundai",
		"model": "Tucson",
		"year": "2006 em diante",
		"engine": "2.7",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "def-hilux",
		"category": "Defletores",
		"title": "Defletor Hilux Diesel",
		"app": "Toyota · 2016 em diante",
		"ref": "34710",
		"brand": "",
		"featured": false,
		"image": "assets/produtos/def-hilux.webp",
		"imageType": "Imagem ilustrativa",
		"make": "Toyota",
		"model": "Hilux Diesel",
		"year": "2016 em diante",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "adi-dhelpi",
		"category": "Aditivos",
		"title": "Aditivo concentrado Dhelpi",
		"app": "Aditivo para radiador · superconcentrado",
		"ref": "",
		"brand": "Dhelpi",
		"featured": false,
		"image": "assets/produtos/adi-dhelpi.webp",
		"imageType": "Imagem ilustrativa",
		"make": "",
		"model": "",
		"year": "",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "adi-acdelco",
		"category": "Aditivos",
		"title": "Aditivo para radiador ACDelco",
		"app": "Líquido de arrefecimento",
		"ref": "",
		"brand": "ACDelco",
		"featured": false,
		"image": "assets/produtos/adi-acdelco.webp",
		"imageType": "Imagem ilustrativa",
		"make": "",
		"model": "",
		"year": "",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	},
	{
		"id": "adi-bardahl",
		"category": "Aditivos",
		"title": "Aditivo Bardahl Rad Coll",
		"app": "Líquido de arrefecimento",
		"ref": "",
		"brand": "Bardahl",
		"featured": false,
		"image": "assets/produtos/adi-bardahl.webp",
		"imageType": "Imagem ilustrativa",
		"make": "",
		"model": "",
		"year": "",
		"engine": "",
		"line": "",
		"oem": [],
		"ean": "",
		"warranty": ""
	}
];

// Imagens adicionais do hero
const imagensHero =[
	"assets/hero/radiadores-veiculos.webp",
	"assets/hero/pecas-automotivas.webp",
	"assets/hero/linha-agricola.webp",
	"assets/hero/linha-industrial.webp",
	"assets/hero/ar-condicionado.webp",
	"assets/hero/manutencao-arrefecimento.webp"
];

// Unidades, contatos e categorias
const stores =[
	{
		name: 'Uberaba',
		phone: '3364-3140',
		wa: '99757-0073'
	},
	{
		name: 'Boqueirão',
		phone: '3779-3837',
		wa: '99630-5098'
	}
];
const digits = s => s.replace(/\D/g, '');
document.querySelector('#stores').innerHTML =
	`<div class="drop units-drop">` +
	`<button class="store units-trigger" data-toggle aria-label="Nossas unidades" aria-expanded="false" aria-controls="units-menu">` +
	`<i class="bi bi-geo-alt" aria-hidden="true">` +
	`</i>` +
	`<span class="ru-label-full">Nossas unidades</span>` +
	`<span class="ru-label-compact" aria-hidden="true">Lojas</span>` +
	`<i class="bi bi-chevron-down chevron" aria-hidden="true">` +
	`</i>` +
	`</button>` +
	`<div class="menu units-menu" id="units-menu" hidden>` +
	stores.map(s => (
		`<section class="unit-card">` +
		`<div class="unit-title">` +
		`<i class="bi bi-shop" aria-hidden="true">` +
		`</i>` +
		`<strong>Loja ${s.name}</strong>` +
		`</div>` +
		`<a href="tel:+5541${digits(s.phone)}" aria-label="Ligar para Loja ${s.name}: (41) ${s.phone}" title="Ligar para Loja ${s.name}">` +
		`<i class="bi bi-telephone" aria-hidden="true">` +
		`</i>` +
		`<span>(41) ${s.phone}</span>` +
		`<i class="bi bi-arrow-up-right contact-arrow" aria-hidden="true">` +
		`</i>` +
		`</a>` +
		`<a href="https://wa.me/5541${digits(s.wa)}" target="_blank" rel="noopener" aria-label="WhatsApp da Loja ${s.name}: (41) ${s.wa}" title="WhatsApp da Loja ${s.name}">` +
		`<i class="bi bi-whatsapp" aria-hidden="true">` +
		`</i>` +
		`<span>(41) ${s.wa}</span>` +
		`<i class="bi bi-arrow-up-right contact-arrow" aria-hidden="true">` +
		`</i>` +
		`</a>` +
		`</section>`
	)).join('') +
	`</div>` +
	`</div>`;
const categories =['Radiadores', 'Condensadores', 'Defletores', 'Eletroventiladores', 'Ar-condicionado', 'Aditivos'];
document.getElementById('links').innerHTML = categories.map((c, i) => `<button type="button" data-category="${c}" aria-pressed="false"><i class="bi bi-${['thermometer-half','grid-3x3','wind','fan','snow','droplet'][i]}" aria-hidden="true"></i><span>${c}</span></button>`).join('');
function closeMenus(except) {
	document.querySelectorAll('[data-toggle]').forEach(b => {
		if (b !== except) {
			b.setAttribute('aria-expanded', 'false');
			b.nextElementSibling.hidden = true
		}
	})
}
let timer;
function notify(message) {
	const n = document.querySelector('.notice');
	n.textContent = message;
	n.hidden = false;
	clearTimeout(timer);
	timer = setTimeout(() => n.hidden = true, 3500)
}
document.addEventListener('click', e => {
	const b = e.target.closest('[data-toggle]');
	if (b) {
		const open = b.getAttribute('aria-expanded') === 'true';
		closeMenus(b);
		b.setAttribute('aria-expanded', String(!open));
		b.nextElementSibling.hidden = open;
		return
	}
	if (!e.target.closest('.drop')) closeMenus();
	const c = e.target.closest('[data-category]');
	if (c) {
		document.querySelectorAll('[data-category]').forEach(x => {
			const active = x.dataset.category === c.dataset.category;
			x.classList.toggle('active', active);
			x.setAttribute('aria-pressed', String(active))
		});
		closeMenus();
		window.openProductCategory(c.dataset.category)
	}
});
document.addEventListener('keydown', e => {
	if (e.key === 'Escape') {
		const b = document.querySelector('[data-toggle][aria-expanded="true"]');
		closeMenus();
		if (b) b.focus()
	}
});

// Pesquisa, catálogo e detalhes do produto
(() => {
	'use strict';
	const $ = id => document.getElementById(id);
	const products = catalogoProdutos;
	const byId = new Map(products.map(p =>[p.id, p]));
	const search = $('global-search'), form = $('global-search-form'), suggestions = $('search-suggestions');
	const views = {
		home: $('home-view'),
		catalog: $('nossos-produtos'),
		detail: $('product-detail'),
		cart: $('quote-cart')
	};
	const fields = {
		categoria: $('shop-category'),
		montadora: $('shop-make'),
		ano: $('shop-year'),
		marca: $('shop-brand'),
		ordem: $('shop-order')
	};
	const allowedCategories = Array.from(fields.categoria.options).map(x => x.value);
	const pageSize = 24, grid = $('shop-products');
	const normalize = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
	const compact = s => normalize(s).replace(/ /g, '');
	const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	}[c]));
	const words = s => normalize(s).split(' ').filter(Boolean);
	const makes =['Hyundai', 'Volkswagen', 'Peugeot', 'Mitsubishi', 'Fiat', 'Toyota'];
	function extractMake(p) {
		return p.make || makes.find(m => words(p.app).includes(normalize(m))) || (p.id === 'rad-santana' ? 'Volkswagen': '')
	}
	function extractYears(s) {
		const match = String(s).match(/\b((?:19|20)\d{2})\b(?:\s*(?:a|até)\s*((?:19|20)\d{2})\b|\s*em diante)?/i);
		if (!match) return null;
		return {
			from: Number(match[1]),
			to: match[2] ? Number(match[2]): /em diante/i.test(match[0]) ? Infinity: Number(match[1])
		}
	}
	const indexed = products.map(p => ({
		...p,
		make: extractMake(p),
		years: extractYears(p.year || p.app),
		titleN: normalize(p.title),
		refN: compact(p.ref),
		codeNs: [...(p.oem || []), p.ean].filter(Boolean).map(compact),
		all: normalize([p.title, p.app, p.category, p.line, p.ref, p.brand, p.model, p.year, p.engine, ...(p.oem || []), p.ean, extractMake(p)].join(' ')),
		tokens: words([p.title, p.app, p.category, p.line, p.ref, p.brand, p.model, p.year, p.engine, ...(p.oem || []), p.ean, extractMake(p)].join(' '))
	}));
	const canonical = t => ({
		ventoinha: 'eletroventilador',
		ventoinhas: 'eletroventilador',
		eletroventiladores: 'eletroventilador',
		radiadores: 'radiador',
		condensadores: 'condensador',
		defletores: 'defletor',
		aditivos: 'aditivo'
	})[t] || t;
	function oneEdit(a, b) {
		if (a.length === b.length) {
			const diff =[];
			for (let n = 0; n < a.length; n++) if (a[n] !== b[n]) diff.push(n);
			if (diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]) return true
		}
		if (Math.abs(a.length - b.length) > 1) return false;
		let i = 0, j = 0, changes = 0;
		while (i < a.length && j < b.length) {
			if (a[i] === b[j]) {
				i++;
				j++;
				continue
			}
			if (++changes > 1) return false;
			if (a.length >= b.length) i++;
			if (b.length >= a.length) j++;
		}
		return changes + (i < a.length || j < b.length ? 1: 0) <= 1
	}
	function inYear(p, n) {
		return !!p.years && n >= p.years.from && n <= p.years.to
	}
	function rank(p, query) {
		const q = normalize(query);
		if (!q) return 1;
		const qCompact = compact(query);
		if ((p.refN && qCompact === p.refN) || p.codeNs.includes(qCompact)) return 10000;
		const terms = words(q);
		let score = p.titleN.includes(q) ? 80: p.all.includes(q) ? 40: 0;
		if (qCompact.length >= 5 && p.codeNs.some(code => code.includes(qCompact))) return 500;
		if (qCompact.length >= 5 && compact(p.title).includes(qCompact)) {
			score += 25;
			if (terms.length === 1) return score + 16;
		}
		for (const t of terms) {
			let best = 0;
			const c = canonical(t);
			if (/^\d{4}$/.test(t) && Number(t) >= 1900 && Number(t) <= 2100 && inYear(p, Number(t))) best = 10;
			for (const w of p.tokens) {
				if (canonical(w) === c) best = Math.max(best, 16);
				else if (!/^\d/.test(t) && t.length >= 3 && w.startsWith(t)) best = Math.max(best, 9);
				else if (/^\d{3,}$/.test(t) && w.startsWith(t)) best = Math.max(best, 8);
				else if (/^[a-z]{5,}$/.test(t) && /^[a-z]{5,}$/.test(w) && oneEdit(t, w)) best = Math.max(best, 3);
			}
			if (!best) return 0;
			score += best;
		}
		return score;
	}
	function matchesCategory(p, category) {
		return !category || p.category === category || p.line === category;
	}
	function relatedScore(p, original) {
		return (p.make && p.make === extractMake(original) ? 4 : 0) + (p.line && p.line === original.line ? 2 : 0) + (p.brand && p.brand === original.brand ? 1 : 0);
	}
	function find(state) {
		let result = indexed.map(p => ({
			p,
			score: rank(p, state.busca)
		})).filter(({
			p, score
		}) => score > 0 && matchesCategory(p, state.categoria) && (!state.similares || p.id !== state.similares && p.category === byId.get(state.similares)?.category) && (!state.marca || p.brand === state.marca) && (!state.montadora || p.make === state.montadora) && (!state.ano || inYear(p, Number(state.ano))));
		if (state.ordem === 'az' || state.ordem === 'za') result.sort((a, b) => a.p.title.localeCompare(b.p.title, 'pt-BR') * (state.ordem === 'az' ? 1: -1));
		else result.sort((a, b) => state.similares ? relatedScore(b.p, byId.get(state.similares)) - relatedScore(a.p, byId.get(state.similares)) || b.score - a.score : b.score - a.score);
		return result.map(x => x.p);
	}
	function fillOptions(field, values) {
		[...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(v => {
			const opt = document.createElement('option');
			opt.value = v;
			opt.textContent = v;
			field.append(opt)
		})
	}
	fillOptions(fields.marca, indexed.map(p => p.brand));
	fillOptions(fields.montadora, indexed.map(p => p.make));
	const defaults = () => ({
		busca: '',
		categoria: '',
		montadora: '',
		ano: '',
		marca: '',
		ordem: 'default',
		similares: '',
		pagina: 1
	});
	function parseState(params) {
		const v = defaults();
		for (const k of['busca', 'categoria', 'montadora', 'ano', 'marca', 'ordem']) v[k] = params.get(k) || v[k];
		v.busca = v.busca.slice(0, 200).trim();
		if (!allowedCategories.includes(v.categoria)) v.categoria = '';
		v.similares = byId.has(params.get('similares')) ? params.get('similares') : '';
		for (const k of['montadora', 'marca']) if (!Array.from(fields[k].options).some(x => x.value === v[k])) v[k] = '';
		if (!/^\d{4}$/.test(v.ano) || +v.ano < 1900 || +v.ano > 2100) v.ano = '';
		if (!['default', 'az', 'za'].includes(v.ordem)) v.ordem = 'default';
		v.pagina = Math.max(1, Math.min(100000, parseInt(params.get('pagina'), 10) || 1));
		return v;
	}
	function paramsFor(v) {
		const p = new URLSearchParams();
		for (const[k, x] of Object.entries(v)) if (x && !(k === 'ordem' && x === 'default') && !(k === 'pagina' && x === 1)) p.set(k, x);
		return p
	}
	function catalogueURL(v = defaults()) {
		const q = paramsFor(v).toString();
		return 'produtos/' + (q ? '?' + q: '')
	}
	function productURL(p, state, fromHome = false) {
		const q = paramsFor(state);
		if (fromHome) q.set('origem', 'inicio');
		const qs = q.toString();
		return 'produto/' + encodeURIComponent(p.id) + '/' + (qs ? '?' + qs: '')
	}
	let state = defaults(), currentView = 'home', selected = -1, suggestionItems =[], typed = '';
	function card(p, fromHome = false) {
		return '<article class="shop-product"><a class="ru-product-link" href="' + esc(productURL(p, fromHome ? defaults(): state, fromHome)) + '"><span class="shop-product-photo"><img draggable="false" src="' + p.image + '" alt="" loading="lazy" decoding="async"><span class="shop-photo-label">Imagem ilustrativa</span></span><span class="shop-product-body"><span class="shop-product-category">' + esc(p.category) + '</span><span class="shop-product-name">' + esc(p.title) + '</span><span class="shop-product-application">' + esc(p.app) + '</span><span class="shop-product-code">' + (p.ref ? 'Ref. ' + esc(p.ref): p.brand ? esc(p.brand): '&nbsp;') + '</span><span class="shop-product-bottom"><span class="shop-price">Sob consulta</span><span class="shop-product-arrow" aria-hidden="true"><i class="bi bi-arrow-up-right"></i></span></span></span></a><button type="button" class="ru-card-add" data-quote-add="' + esc(p.id) + '" aria-label="Adicionar ' + esc(p.title) + ' ao orçamento"><i class="bi bi-bag-plus" aria-hidden="true"></i><span>Adicionar ao orçamento</span></button></article>';
	}
	// Lista de orçamento local: não representa compra, estoque ou preço confirmado.
	const cartKey = 'radiadores-uberaba-orcamento-v1';
	const cart = new Map();
	const detailQuantity = $('detail-quantity');
	const confirmation = $('quote-confirmation');
	let confirmationOrigin = null;
	function getDetailQuantity() {
		const raw = Number(detailQuantity.value);
		return Number.isFinite(raw) ? Math.max(1, Math.min(99, Math.floor(raw))) : 1;
	}
	function setDetailQuantity(value) {
		const next = Math.max(1, Math.min(99, Math.floor(Number(value) || 1)));
		detailQuantity.value = String(next);
		$('detail-qty-minus').disabled = next <= 1;
		$('detail-qty-plus').disabled = next >= 99;
	}
	$('detail-qty-minus').addEventListener('click', () => setDetailQuantity(getDetailQuantity() - 1));
	$('detail-qty-plus').addEventListener('click', () => setDetailQuantity(getDetailQuantity() + 1));
	detailQuantity.addEventListener('input', () => {
		const value = getDetailQuantity();
		$('detail-qty-minus').disabled = value <= 1;
		$('detail-qty-plus').disabled = value >= 99;
	});
	detailQuantity.addEventListener('change', () => setDetailQuantity(getDetailQuantity()));
	function closeQuoteConfirmation(restoreFocus = false) {
		const origin = confirmationOrigin;
		confirmation.hidden = true;
		confirmationOrigin = null;
		if (restoreFocus && origin?.isConnected) origin.focus({preventScroll: true});
	}
	function showQuoteConfirmation(p, quantity, origin, keyboard = false) {
		confirmationOrigin = origin;
		confirmation.hidden = false;
		$('quote-confirmation-message').textContent = quantity + (quantity === 1 ? ' unidade de ' : ' unidades de ') + p.title + ' · ' + cart.get(p.id) + (cart.get(p.id) === 1 ? ' unidade na lista.' : ' unidades na lista.');
		if (keyboard) $('quote-confirmation-continue').focus({preventScroll: true});
	}
	$('quote-confirmation-continue').addEventListener('click', () => closeQuoteConfirmation(true));
	$('quote-confirmation-close').addEventListener('click', () => closeQuoteConfirmation(true));
	$('quote-confirmation-view').addEventListener('click', () => closeQuoteConfirmation(false));
	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && !confirmation.hidden) closeQuoteConfirmation(confirmation.contains(document.activeElement));
	});
	function restoreCart() {
		try {
			const saved = JSON.parse(localStorage.getItem(cartKey) || '[]');
			cart.clear();
			if (Array.isArray(saved)) saved.forEach(entry => {
				if (Array.isArray(entry) && byId.has(entry[0]) && Number.isInteger(entry[1]) && entry[1] > 0) cart.set(entry[0], Math.min(99, entry[1]));
			});
		} catch {}
	}
	restoreCart();

	function refreshCart() {
		restoreCart();
		updateCartBadge();
		if (currentView === 'cart') renderCart();
	}

	window.addEventListener('pageshow', event => {
		if (event.persisted) refreshCart();
	});
	window.addEventListener('storage', event => {
		if (event.key === cartKey || event.key === null) refreshCart();
	});
	function persistCart() {
		try { localStorage.setItem(cartKey, JSON.stringify([...cart])); } catch {}
	}
	function updateCartBadge() {
		const count = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
		$('quote-count').textContent = count;
		$('quote-cart-link').setAttribute('aria-label', 'Meu orçamento, ' + count + (count === 1 ? ' item' : ' itens'));
		$('quote-cart-link').classList.toggle('has-items', count > 0);
		const id = $('detail-add').dataset.quoteAdd;
		$('detail-cart-link').hidden = !id || !cart.has(id);
	}
	function cartMessage() {
		const lines = ['Olá! Gostaria de solicitar um orçamento para os seguintes produtos:', ''];
		let index = 0;
		for (const [id, qty] of cart) {
			const p = byId.get(id);
			lines.push((++index) + '. ' + p.title + ' — quantidade: ' + qty);
			lines.push('   Aplicação: ' + p.app);
			if (p.ref) lines.push('   Referência: ' + p.ref);
		}
		const note = $('quote-note').value.trim();
		if (note) lines.push('', 'Observações: ' + note);
		lines.push('', 'Podem confirmar os valores, a disponibilidade e a compatibilidade das peças? Obrigado!');
		return lines.join('\n');
	}
	function updateMessage() {
		const message = cartMessage();
		$('quote-send').href = 'https://wa.me/5541997876542?text=' + encodeURIComponent(message);
	}
	function renderCart() {
		$('quote-empty').hidden = cart.size > 0;
		$('quote-layout').hidden = cart.size === 0;
		$('quote-distinct').textContent = cart.size;
		$('quote-total').textContent = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
		$('quote-items').innerHTML = [...cart].map(([id, qty]) => {
			const p = byId.get(id);
			return '<article class="ru-cart-row"><a class="ru-cart-img" href="' + esc(productURL(p, defaults())) + '"><img src="' + p.image + '" alt="" loading="lazy" draggable="false"></a><div class="ru-cart-item-info"><span class="shop-product-category">' + esc(p.category) + '</span><a class="ru-cart-item-title" href="' + esc(productURL(p, defaults())) + '">' + esc(p.title) + '</a><small>' + esc(p.app) + '</small>' + (p.ref ? '<small>Ref. ' + esc(p.ref) + '</small>' : '') + '</div><div class="ru-qty"><button type="button" data-quote-qty="' + esc(id) + '" data-delta="-1" aria-label="Diminuir quantidade de ' + esc(p.title) + '" ' + (qty <= 1 ? 'disabled' : '') + '>−</button><input type="number" class="ru-qty-input" data-quote-input="' + esc(id) + '" min="1" max="99" step="1" inputmode="numeric" value="' + qty + '" aria-label="Quantidade de ' + esc(p.title) + '"><button type="button" data-quote-qty="' + esc(id) + '" data-delta="1" aria-label="Aumentar quantidade de ' + esc(p.title) + '" ' + (qty >= 99 ? 'disabled' : '') + '>+</button></div><button type="button" class="ru-cart-remove" data-quote-remove="' + esc(id) + '" aria-label="Remover ' + esc(p.title) + '"><i class="bi bi-trash" aria-hidden="true"></i></button></article>';
		}).join('');
		updateCartBadge();
		updateMessage();
	}
	function commitCart() {
		persistCart();
		updateCartBadge();
		if (currentView === 'cart') renderCart();
	}
	document.addEventListener('click', e => {
		const add = e.target.closest('[data-quote-add]');
		if (!add) return;
		const p = byId.get(add.dataset.quoteAdd);
		if (!p) return;
		const fromDetail = add.id === 'detail-add';
		const quantity = fromDetail ? getDetailQuantity() : 1;
		const previous = cart.get(p.id) || 0;
		if (previous + quantity > 99) {
			closeQuoteConfirmation(false);
			notify(previous >= 99 ? 'Quantidade máxima de 99 unidades por item.' : 'Você pode adicionar até ' + (99 - previous) + ' unidades deste produto.');
			return;
		}
		cart.set(p.id, previous + quantity);
		commitCart();
		if (fromDetail) setDetailQuantity(1);
		showQuoteConfirmation(p, quantity, add, e.detail === 0);
	});
	// Atualiza a quantidade sem recriar a linha, preservando o foco durante a digitação.
	function updateQuoteQuantity(input, quantity, normalize = false) {
		const id = input.dataset.quoteInput;
		if (!cart.has(id)) return;

		const changed = cart.get(id) !== quantity;
		cart.set(id, quantity);
		if (normalize) input.value = String(quantity);

		const controls = input.closest('.ru-qty');
		controls.querySelector('[data-delta="-1"]').disabled = quantity <= 1;
		controls.querySelector('[data-delta="1"]').disabled = quantity >= 99;

		if (changed) {
			persistCart();
			updateCartBadge();
			$('quote-total').textContent = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
			updateMessage();
		}
	}

	function finishQuoteQuantity(input) {
		const raw = input.valueAsNumber;
		const previous = cart.get(input.dataset.quoteInput);
		const quantity = Number.isFinite(raw) ? Math.max(1, Math.min(99, Math.floor(raw))) : previous;
		updateQuoteQuantity(input, quantity, true);
	}

	$('quote-items').addEventListener('input', e => {
		const input = e.target.closest('[data-quote-input]');
		if (!input) return;
		const quantity = input.valueAsNumber;
		if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 99) {
			updateQuoteQuantity(input, quantity);
		}
	});
	$('quote-items').addEventListener('focusout', e => {
		const input = e.target.closest('[data-quote-input]');
		if (input) finishQuoteQuantity(input);
	});
	$('quote-items').addEventListener('change', e => {
		const input = e.target.closest('[data-quote-input]');
		if (input) finishQuoteQuantity(input);
	});
	$('quote-items').addEventListener('keydown', e => {
		const input = e.target.closest('[data-quote-input]');
		if (!input || e.key !== 'Enter') return;
		e.preventDefault();
		finishQuoteQuantity(input);
	});

	$('quote-items').addEventListener('click', e => {
		const quantity = e.target.closest('[data-quote-qty]');
		const remove = e.target.closest('[data-quote-remove]');
		if (quantity) {
			const id = quantity.dataset.quoteQty;
			if (!cart.has(id)) return;
			const input = quantity.closest('.ru-qty').querySelector('[data-quote-input]');
			if (!input) return;
			const next = Math.max(1, Math.min(99, cart.get(id) + Number(quantity.dataset.delta)));
			updateQuoteQuantity(input, next, true);
			if (quantity.disabled) input.focus({preventScroll: true});
		} else if (remove) {
			cart.delete(remove.dataset.quoteRemove);
			commitCart();
			notify('Produto removido do orçamento.');
			($('quote-items').querySelector('button:not(:disabled)') || document.querySelector('#quote-empty a')).focus({preventScroll: true});
		}
	});
	$('quote-clear').addEventListener('click', () => {
		cart.clear();
		commitCart();
		document.querySelector('#quote-empty a').focus({preventScroll: true});
	});
	$('quote-note').addEventListener('input', updateMessage);
	updateCartBadge();

	// Editorial selection; no claim of sales data.
	$('featured-products').innerHTML =['rad-santafe20', 'fan-polo', 'def-tucson', 'adi-acdelco', 'rad-santana', 'fan-pajero'].map(id => byId.get(id)).filter(Boolean).map(p => card(p, true)).join('');
	function syncNav() {
		document.querySelectorAll('#links [data-category]').forEach(b => {
			const active = currentView !== 'home' && (b.dataset.category === state.categoria || b.dataset.category === 'Radiadores' && state.categoria.startsWith('Radiadores para'));
			b.classList.toggle('active', active);
			b.setAttribute('aria-pressed', String(active))
		})
	}
	function hideSuggestions(restore = false) {
		if (restore && selected >= 0) search.value = typed;
		selected = -1;
		suggestionItems =[];
		suggestions.hidden = true;
		search.setAttribute('aria-expanded', 'false');
		search.removeAttribute('aria-activedescendant')
	}
	function showView(name) {
		for (const[key, el] of Object.entries(views)) el.hidden = key !== name;
		currentView = name;
		syncNav()
	}
	// Os endereços são relativos à raiz do site, inclusive no GitHub Pages.
	function siteURL(path) {
		return new URL(path, document.baseURI).href;
	}

	function go(path) {
		hideSuggestions();
		const destination = siteURL(path);
		if (location.href === destination) renderRoute();
		else location.assign(destination);
	}

	// Preserva os links publicados pelas versões anteriores do site.
	function redirectLegacyRoute() {
		const [path, query = ''] = location.hash.slice(2).split('?');
		if (!location.hash.startsWith('#/')) return false;
		if (path !== 'orcamento' && path !== 'produtos' && !/^produto\/[a-z0-9-]+$/.test(path)) return false;
		location.replace(siteURL(path + '/' + (query ? '?' + query : '')));
		return true;
	}
	function replaceCatalog() {
		history.replaceState(null, '', siteURL(catalogueURL(state)));

		renderCatalog()
	}
	function renderPages(total) {
		const count = Math.max(1, Math.ceil(total / pageSize));
		const bar = $('shop-pagination');
		bar.hidden = count <= 1;
		if (count <= 1) {
			bar.innerHTML = '';
			return
		}
		let numbers =[...new Set([1, Math.max(1, state.pagina - 1), state.pagina, Math.min(count, state.pagina + 1), count])].sort((a, b) => a - b);
		const button = (p, label, disabled = false, active = false) => '<button type="button" data-page="' + p + '" ' + (disabled ? 'disabled ': '') + (active ? 'aria-current="page" ': '') + '>' + label + '</button>';
		let markup = button(state.pagina - 1, '<i class="bi bi-chevron-left" aria-hidden="true"></i><span class="visually-hidden">Anterior</span>', state.pagina === 1);
		numbers.forEach((n, i) => {
			if (i && n > numbers[i - 1] + 1) markup += '<span>…</span>';
			markup += button(n, n, false, n === state.pagina)
		});
		markup += button(state.pagina + 1, '<i class="bi bi-chevron-right" aria-hidden="true"></i><span class="visually-hidden">Próxima</span>', state.pagina === count);
		bar.innerHTML = markup;
	}
	function renderCatalog() {
		for (const[k, el] of Object.entries(fields)) el.value = state[k];
		search.value = state.busca;
		typed = state.busca;
		const list = find(state), max = Math.max(1, Math.ceil(list.length / pageSize));
		if (state.pagina > max) {
			state.pagina = max;
			history.replaceState(null, '', siteURL(catalogueURL(state)));

		}
		const heading = state.similares ? 'Similares a ' + byId.get(state.similares).title : state.busca ? 'Resultados para “' + state.busca + '”': state.categoria || 'Catálogo de produtos';
		$('shop-title').textContent = heading;
		$('catalog-subtitle').textContent = state.similares ? 'Confira outras peças da mesma categoria. Podemos orientar você sobre a aplicação.' : state.busca ? 'Utilize os filtros para refinar os resultados da pesquisa.': 'Encontre peças em nosso catálogo por veículo, categoria ou referência.';
		$('catalog-crumb').hidden = !state.busca && !state.categoria && !state.similares;
		$('catalog-crumb').textContent = ' / ' + (state.similares ? 'Similares' : state.busca ? 'Pesquisa': state.categoria);
		document.title = heading + ' | Radiadores Uberaba';
		$('shop-results').textContent = list.length + ' ' + (list.length === 1 ? 'produto encontrado': 'produtos encontrados');
		grid.innerHTML = list.slice((state.pagina - 1) * pageSize, state.pagina * pageSize).map(p => card(p)).join('');
		$('shop-empty').hidden = list.length > 0;
		$('shop-empty-title').textContent = state.categoria && !state.busca ? 'Nenhum produto listado com estes critérios': 'Nenhum produto encontrado';
		$('shop-empty-text').textContent = 'Confira o modelo, o código ou os filtros selecionados. Podemos ajudar você a identificar a peça.';
		$('shop-empty-contact').href = 'https://wa.me/5541997876542?text=' + encodeURIComponent('Olá! Gostaria de consultar uma peça' + (state.categoria ? ' da categoria ' + state.categoria: '') + (state.busca ? ' para ' + state.busca: '') + '.');
		const chips =[['busca', 'Busca'],['categoria', 'Categoria'],['montadora', 'Montadora'],['ano', 'Ano'],['marca', 'Marca'],['similares', 'Similares']];
		$('shop-applied').innerHTML = chips.filter(([k]) => state[k]).map(([k, label]) => '<button type="button" data-remove-filter="' + k + '" aria-label="Remover filtro ' + label + '">' + esc(k === 'similares' ? 'Produtos similares' : state[k]) + ' <i class="bi bi-x" aria-hidden="true"></i></button>').join('');
		$('shop-clear').hidden = !chips.some(([k]) => k !== 'busca' && state[k]) && state.ordem === 'default';
		renderPages(list.length);
		syncNav();
	}
	function renderDetail(p, fromHome) {
		$('detail-title').textContent = p.title;
		$('detail-category').textContent = p.category;
		$('detail-description').textContent = p.app;
		$('detail-crumb').textContent = p.title;
		$('detail-image').src = p.image;
		$('detail-image').alt = 'Imagem ilustrativa: ' + p.title;
		const specs = $('detail-specs');
		specs.replaceChildren();
		[
			['Categoria', p.category], ['Subcategoria', p.line], ['Montadora', p.make], ['Modelo', p.model],
			['Aplicação informada', p.app], ['Ano', p.year], ['Motor', p.engine], ['Referência', p.ref],
			['OEM', (p.oem || []).join(' / ')], ['EAN', p.ean], ['Marca da peça', p.brand], ['Garantia', p.warranty]
		].forEach(([k, v]) => {
			if (!v && k === 'Subcategoria') return;
			if (!v && ['Montadora','Modelo','Ano','Motor'].includes(k) && p.category === 'Aditivos') return;
			if (!v) v = 'Sob consulta';
			const dt = document.createElement('dt'), dd = document.createElement('dd');
			dt.textContent = k;
			dd.textContent = v;
			specs.append(dt, dd)
		});
		$('detail-contact').href = 'https://wa.me/5541997876542?text=' + encodeURIComponent('Olá! Gostaria de consultar o preço e a disponibilidade de ' + p.title + ' (' + p.app + ')' + (p.ref ? ' — referência ' + p.ref: '') + '.');
		$('detail-catalog').href = catalogueURL(state);
		$('detail-back').href = fromHome ? '#produtos-destaque': catalogueURL(state);
		$('detail-back').innerHTML = '<i class="bi bi-arrow-left" aria-hidden="true"></i> ' + (fromHome ? 'Voltar aos destaques': 'Voltar ao catálogo');
		search.value = state.busca;
		typed = state.busca;
		$('detail-add').dataset.quoteAdd = p.id;
		setDetailQuantity(1);
		$('detail-cart-link').hidden = !cart.has(p.id);
		const similarState = {...defaults(), similares: p.id};
		const similar = find(similarState);
		$('related-products').hidden = !similar.length;
		$('related-grid').innerHTML = similar.slice(0, 4).map(item => card(item)).join('');
		$('related-all').href = catalogueURL(similarState);
		document.title = p.title + ' | Radiadores Uberaba';
	}
	function renderRoute() {
		closeQuoteConfirmation(false);
		hideSuggestions();
		if (redirectLegacyRoute()) return;
		const url = new URL(location.href);
		const base = new URL(document.baseURI);
		const path = url.pathname.slice(base.pathname.length).replace(/(?:^|\/)index\.html$/, '').replace(/^\/+|\/+$/g, '');
		const params = url.searchParams;
		if (path === 'orcamento') {
			state = defaults();
			showView('cart');
			search.value = '';
			typed = '';
			renderCart();
			document.title = 'Meu orçamento | Radiadores Uberaba';
			window.scrollTo({top: 0, behavior: 'auto'});
		} else if (path === 'produtos') {
			state = parseState(params);
			showView('catalog');
			renderCatalog();
			window.scrollTo({
				top: 0,
				behavior: 'auto'
			})
		}
		else if (path.startsWith('produto/')) {
			let id = '';
			try {
				id = decodeURIComponent(path.slice('produto/'.length))
			} catch {}
			const p = byId.get(id);
			if (!p) {
				go('produtos/');
				return
			}
			state = parseState(params);
			showView('detail');
			renderDetail(p, params.get('origem') === 'inicio');
			window.scrollTo({
				top: 0,
				behavior: 'auto'
			});
		} else {
			state = defaults();
			showView('home');
			search.value = '';
			typed = '';
			document.title = 'Radiadores Uberaba | Radiadores e Ar-Condicionado em Curitiba';
			const target = url.hash ? $(url.hash.slice(1)) : null;
			if (target) requestAnimationFrame(() => target.scrollIntoView({
				block: 'start',
				behavior: 'auto'
			}));
			else window.scrollTo({
				top: 0,
				behavior: 'auto'
			});
		}

	}
	window.openProductCategory = name => go(catalogueURL({
		...defaults(),
		categoria: name
	}));
	window.filterProductCategories = q => go(catalogueURL({
		...defaults(),
		busca: q.trim()
	}));
	for (const[k, el] of Object.entries(fields)) el.addEventListener('change', () => {
		state[k] = el.value;
		state.pagina = 1;
		if (k === 'ano' && (!/^\d{4}$/.test(state.ano) || +state.ano < 1900 || +state.ano > 2100)) state.ano = '';
		replaceCatalog()
	});
	$('shop-clear').addEventListener('click', () => {
		state = {
			...defaults(),
			busca: state.busca
		};
		replaceCatalog()
	});
	$('shop-applied').addEventListener('click', e => {
		const b = e.target.closest('[data-remove-filter]');
		if (b) {
			state[b.dataset.removeFilter] = '';
			state.pagina = 1;
			replaceCatalog()
		}
	});
	$('shop-pagination').addEventListener('click', e => {
		const b = e.target.closest('[data-page]');
		if (!b || b.disabled) return;
		state.pagina = Number(b.dataset.page);
		go(catalogueURL(state))
	});
	function openSuggestions() {
		const q = search.value.trim();
		typed = search.value;
		selected = -1;
		search.removeAttribute('aria-activedescendant');
		if (normalize(q).length < 2) {
			hideSuggestions();
			return
		}
		const found = find({
			...defaults(),
			busca: q
		}).slice(0, 5);
		suggestionItems = found.map(p => ({
			label: p.title,
			href: productURL(p, {
				...defaults(),
				busca: q
			}),
			p
		}));
		suggestionItems.push({
			label: 'Ver todos os resultados para “' + q + '”',
			href: catalogueURL({
				...defaults(),
				busca: q
			})
		});
		suggestions.innerHTML = (found.length ? '<div class="ru-suggest-heading" role="presentation">Sugestões de produtos</div>': '<div class="ru-suggest-heading" role="presentation">Nenhuma sugestão imediata</div>') + suggestionItems.map((item, i) => '<div id="ru-suggest-' + i + '" role="option" aria-selected="false" data-suggestion="' + i + '" class="ru-suggest-option' + (!item.p ? ' ru-suggest-all': '') + '">' + (item.p ? '<img draggable="false" src="' + item.p.image + '" alt=""><span><strong>' + esc(item.label) + '</strong><small>' + esc(item.p.app) + (item.p.ref ? ' · Ref. ' + esc(item.p.ref): '') + '</small></span>': '<span>' + esc(item.label) + '</span>') + '<i class="bi bi-arrow-up-right" aria-hidden="true"></i></div>').join('');
		suggestions.hidden = false;
		search.setAttribute('aria-expanded', 'true');
	}
	function setSelected(i) {
		selected = i;
		const rows = Array.from(suggestions.querySelectorAll('[data-suggestion]'));
		rows.forEach((r, n) => r.setAttribute('aria-selected', String(n === i)));
		if (i < 0) {
			search.value = typed;
			search.removeAttribute('aria-activedescendant');
			return
		}
		search.setAttribute('aria-activedescendant', 'ru-suggest-' + i);
		search.value = suggestionItems[i].p ? suggestionItems[i].p.title: typed;
		rows[i].scrollIntoView({
			block: 'nearest'
		});
	}
	search.addEventListener('input', openSuggestions);
	search.addEventListener('focus', () => {
		if (search.value.trim().length >= 2) openSuggestions()
	});
	search.addEventListener('keydown', e => {
		if (e.key === 'Escape') {
			hideSuggestions(true);
			return
		}
		if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
		if (suggestions.hidden) openSuggestions();
		if (!suggestionItems.length) return;
		e.preventDefault();
		const n = suggestionItems.length;
		let next = e.key === 'ArrowDown' ? selected + 1: selected < 0 ? n - 1: selected - 1;
		if (next >= n) next = -1;
		setSelected(next)
	});
	form.addEventListener('submit', e => {
		e.preventDefault();
		const target = selected >= 0 ? suggestionItems[selected]?.href: null;
		const q = search.value.trim();
		search.blur();
		go(target || catalogueURL({
			...defaults(),
			busca: q
		}))
	});
	suggestions.addEventListener('pointerdown', e => e.preventDefault());
	suggestions.addEventListener('click', e => {
		const row = e.target.closest('[data-suggestion]');
		if (!row) return;
		const item = suggestionItems[Number(row.dataset.suggestion)];
		if (item) {
			search.blur();
			go(item.href)
		}
	});
	document.addEventListener('click', e => {
		if (!form.contains(e.target)) hideSuggestions(true)
	});
	form.addEventListener('focusout', e => {
		if (!form.contains(e.relatedTarget)) hideSuggestions(true)
	});
	window.addEventListener('hashchange', renderRoute);
	// Sticky navbars stay in the document flow; offset anchor navigation using their measured height.
	const stickyHeader = document.querySelector('.ru-sticky-header');
	const measureHeader = () => document.documentElement.style.setProperty('--ru-sticky-height', Math.ceil(stickyHeader.getBoundingClientRect().height) + 'px');
	measureHeader();
	if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(stickyHeader);
	window.addEventListener('resize', measureHeader, {
		passive: true
	});
	if (document.fonts?.ready) document.fonts.ready.then(measureHeader);
	// Floating scroll control; CSS performs both the entrance and the exit.
	const scrollTopButton = $('ru-scroll-top');
	const motion = matchMedia('(prefers-reduced-motion: reduce)');
	let topButtonVisible = false;
	function updateScrollTop() {
		const menuOpen = document.getElementById('ru-mobile-toggle')?.getAttribute('aria-expanded') === 'true';
		const visible = window.scrollY > 160 && !menuOpen;
		if (visible === topButtonVisible) return;
		topButtonVisible = visible;
		if (!visible && document.activeElement === scrollTopButton) document.querySelector('.logo')?.focus({
			preventScroll: true
		});
		scrollTopButton.classList.toggle('is-visible', visible);
		scrollTopButton.setAttribute('aria-hidden', String(!visible));
		scrollTopButton.tabIndex = visible ? 0: -1;
	}
	scrollTopButton.addEventListener('click', () => window.scrollTo({
		top: 0,
		behavior: motion.matches ? 'auto': 'smooth'
	}));
	window.addEventListener('scroll', updateScrollTop, {
		passive: true
	});
	window.addEventListener('resize', updateScrollTop, {
		passive: true
	});
	window.addEventListener('hashchange', () => requestAnimationFrame(updateScrollTop));
	document.addEventListener('ru:mobile-menu-change', updateScrollTop);
	updateScrollTop();
	renderRoute();
})();

// Ano do rodapé
document.getElementById('footer-year').textContent = new Date().getFullYear();

// Abas de serviços
(() => {
	const tablist = document.querySelector('.ru-service-tabs');
	const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
	function activate(index, focus = false) {
		tabs.forEach((tab, i) => {
			const selected = i === index;
			tab.setAttribute('aria-selected', String(selected));
			tab.tabIndex = selected ? 0: -1;
			document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected
		});
		if (focus) tabs[index].focus();
	}
	tabs.forEach((tab, i) => tab.addEventListener('click', () => activate(i)));
	tablist.addEventListener('keydown', e => {
		const i = tabs.indexOf(document.activeElement);
		if (i < 0) return;
		let next = i;
		if (['ArrowDown', 'ArrowRight'].includes(e.key)) next = (i + 1) % tabs.length;
		else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) next = (i + tabs.length - 1) % tabs.length;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = tabs.length - 1;
		else return;
		e.preventDefault();
		activate(next, true);
	});
	const toggle = document.querySelector('.ru-filter-toggle');
	toggle.addEventListener('click', () => {
		const open = toggle.getAttribute('aria-expanded') === 'true';
		toggle.setAttribute('aria-expanded', String(!open));
		document.getElementById('ru-filter-content').classList.toggle('is-open', !open)
	});
})();

// Navegação dos produtos em destaque
(() => {
	const track = document.getElementById('featured-products'), prev = document.getElementById('featured-prev'), next = document.getElementById('featured-next');
	if (!track || !prev || !next) return;
	const tolerance = 2;
	function updateArrows() {
		const max = Math.max(0, track.scrollWidth - track.clientWidth);
		const visible = track.clientWidth > 0 && max > tolerance;
		const x = Math.min(max, Math.max(0, track.scrollLeft));
		prev.hidden = !visible || x <= tolerance;
		next.hidden = !visible || x >= max - tolerance;
	}
	function move(direction) {
		const card = track.firstElementChild;
		if (!card) return;
		const step = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
		const max = Math.max(0, track.scrollWidth - track.clientWidth);
		const target = Math.min(max, Math.max(0, track.scrollLeft + direction * step));
		track.scrollTo({
			left: target,
			behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto': 'smooth'
		});
	}
	prev.addEventListener('click', () => move(-1));
	next.addEventListener('click', () => move(1));
	track.addEventListener('scroll', updateArrows, {
		passive: true
	});
	track.addEventListener('keydown', e => {
		if (e.target !== track) return;
		if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
			e.preventDefault();
			move(e.key === 'ArrowLeft' ? -1: 1)
		}
	});
	window.addEventListener('resize', updateArrows, {
		passive: true
	});
	window.addEventListener('hashchange', () => requestAnimationFrame(updateArrows));
	if (typeof ResizeObserver !== 'undefined') {
		const observer = new ResizeObserver(updateArrows);
		observer.observe(track)
	}
	requestAnimationFrame(updateArrows);
})();

// Rotação sincronizada do hero
(() => {
	'use strict';
	const hero = document.querySelector('.ru-showcase');
	if (!hero) return;
	const extra = imagensHero;
	const main = document.getElementById('ru-hero-main'), heavy = document.getElementById('ru-hero-heavy'), workshop = document.getElementById('ru-hero-workshop');
	const imageOf = card => card.querySelector('img').getAttribute('src');
	const groups =[
		{
			card: main,
			large: true,
			slides:[
				{
					image: imageOf(main),
					title: 'Especialistas em',
					em: 'arrefecimento.',
					description: 'Trabalhamos com radiadores novos e seminovos e ajudamos você a escolher a peça certa.'
				},
				{
					image: extra[0],
					title: 'Radiadores para',
					em: 'cada veículo.',
					description: 'Trabalhamos com peças e componentes para veículos nacionais e importados.'
				},
				{
					image: extra[1],
					title: 'A peça certa para',
					em: 'o seu veículo.',
					description: 'Oferecemos radiadores, eletroventiladores, condensadores e componentes automotivos.'
				}
			]
		},
		{
			card: heavy,
			slides:[
				{
					image: imageOf(heavy),
					title: 'Linha pesada',
					description: 'Oferecemos peças e serviços para veículos pesados.'
				},
				{
					image: extra[2],
					title: 'Linha agrícola',
					description: 'Atendemos tratores e máquinas agrícolas.'
				},
				{
					image: extra[3],
					title: 'Linha industrial',
					description: 'Atendemos empilhadeiras e equipamentos estacionários.'
				}
			]
		},
		{
			card: workshop,
			slides:[
				{
					image: imageOf(workshop),
					title: 'Oficina especializada',
					description: 'Realizamos instalações, manutenções e reparos.'
				},
				{
					image: extra[4],
					title: 'Ar-condicionado',
					description: 'Realizamos manutenção e carga de gás automotivo.'
				},
				{
					image: extra[5],
					title: 'Arrefecimento',
					description: 'Realizamos limpeza, reparos e substituição de caixas.'
				}
			]
		}
	];
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const interval = 8500;
	let index = 0, timer = null, busy = false, hovered = false, keyboardFocus = false, touching = false, visible = true;
	const nextButton = hero.querySelector('.ru-hero-next');
	const eligible = () => !reduced.matches && !hovered && !keyboardFocus && !touching && !document.hidden && visible && !hero.closest('[hidden]');
	function schedule() {
		clearTimeout(timer);
		timer = null;
		if (!busy && eligible()) timer = setTimeout(() => advance(false), interval);
	}
	function createPhoto(slide) {
		const image = new Image();
		image.draggable = false;
		image.alt = '';
		image.width = 766;
		image.height = 510;
		image.decoding = 'async';
		image.src = slide.image;
		return image;
	}
	async function advance(manual) {
		clearTimeout(timer);
		timer = null;
		if (busy || (!manual && !eligible())) {
			schedule();
			return
		}
		busy = true;
		const next = (index + 1) % 3;
		const prepared = groups.map(group => ({
			group,
			slide: group.slides[next],
			old: group.card.querySelector(':scope > img')
		}));
		try {
			await Promise.all(prepared.map(async item => {
				item.image = createPhoto(item.slide);
				if (item.image.decode) await item.image.decode()
			}));
		} catch (err) {
			busy = false;
			schedule();
			return
		}
		if (!manual && !eligible()) {
			busy = false;
			schedule();
			return
		}
		// Commit all photos and copy in the same frame, only after every image is decoded.
		index = next;
		for (const item of prepared) {
			const {
				group, slide, old, image
			} = item;
			const heading = group.card.querySelector(group.large ? 'h1': 'h2');
			const text = group.card.querySelector(group.large ? '.ru-show-content p': '.ru-show-small-link p');
			const copy = group.card.querySelector(group.large ? '.ru-show-content': '.ru-show-small-link>div');
			if (group.large) {
				const em = document.createElement('em');
				em.textContent = slide.em;
				heading.replaceChildren(document.createTextNode(slide.title + ' '), em)
			}
			else heading.textContent = slide.title;
			text.textContent = slide.description;
			item.copy = copy;
			if (reduced.matches) {
				old.replaceWith(image)
			}
			else {
				old.after(image);
				image.classList.add('ru-hero-new-photo');
				copy.classList.remove('ru-hero-new-copy');
				void copy.offsetWidth;
				copy.classList.add('ru-hero-new-copy')
			}
		}
		if (reduced.matches) {
			busy = false;
			schedule();
			return
		}
		setTimeout(() => {
			for (const {
				old, image, copy
			} of prepared) {
				old.remove();
				image.classList.remove('ru-hero-new-photo');
				copy.classList.remove('ru-hero-new-copy')
			}
			busy = false;
			schedule();
		}, 800);
	}
	nextButton.addEventListener('click', e => {
		e.preventDefault();
		e.stopPropagation();
		advance(true)
	});
	hero.addEventListener('pointerenter', e => {
		if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
			hovered = true;
			schedule()
		}
	});
	hero.addEventListener('pointerleave', e => {
		if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
			hovered = false;
			schedule()
		}
	});
	hero.addEventListener('pointerdown', () => {
		touching = true;
		schedule()
	});
	window.addEventListener('pointerup', () => {
		if (touching) {
			touching = false;
			schedule()
		}
	});
	window.addEventListener('pointercancel', () => {
		if (touching) {
			touching = false;
			schedule()
		}
	});
	hero.addEventListener('focusin', e => {
		if (e.target.matches(':focus-visible')) {
			keyboardFocus = true;
			schedule()
		}
	});
	hero.addEventListener('focusout', e => {
		if (!hero.contains(e.relatedTarget)) {
			keyboardFocus = false;
			schedule()
		}
	});
	document.addEventListener('visibilitychange', () => {
		if (document.hidden) touching = false;
		schedule()
	});
	window.addEventListener('hashchange', () => requestAnimationFrame(() => schedule()));
	if (reduced.addEventListener) reduced.addEventListener('change', schedule);
	else if (reduced.addListener) reduced.addListener(schedule);
	if (typeof IntersectionObserver !== 'undefined') {
		const observer = new IntersectionObserver(entries => {
			visible = entries[0].isIntersecting;
			schedule()
		}, {
			threshold: .08
		});
		observer.observe(hero);
	} else schedule();
})();

// Animações de entrada e retorno ao topo
(() => {
	'use strict';
	const motion = matchMedia('(prefers-reduced-motion: reduce)');
	if (!('IntersectionObserver' in window)) return;
	const watched = new Set();
	const seen = new WeakSet();
	const timers = new WeakMap();
	function finish(el) {
		observer.unobserve(el);
		watched.delete(el);
		el.classList.remove('ru-reveal-pending', 'ru-reveal-running');
		el.style.removeProperty('--ru-reveal-delay');
		const timer = timers.get(el);
		if (timer) clearTimeout(timer);
	}
	function reveal(el) {
		if (!watched.has(el)) return;
		observer.unobserve(el);
		el.classList.remove('ru-reveal-pending');
		if (motion.matches) {
			finish(el);
			return
		}
		el.classList.add('ru-reveal-running');
		// The fallback also handles paused/disabled animation styles.
		timers.set(el, setTimeout(() => finish(el), 850));
	}
	const observer = new IntersectionObserver(entries => {
		for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
	}, {
		threshold: 0.025,
		rootMargin: '0px 0px -2% 0px'
	});
	function add(el, delay = 0) {
		if (!el || seen.has(el) || motion.matches) return;
		seen.add(el);
		watched.add(el);
		el.style.setProperty('--ru-reveal-delay', Math.min(delay, 120) + 'ms');
		el.classList.add('ru-reveal-pending');
		observer.observe(el);
	}
	function group(selector, stagger = 0) {
		document.querySelectorAll(selector).forEach((el, i) => add(el, i % 4 * stagger));
	}
	// Groups rather than every small control: preserve readability and existing interactive transitions.
	group('.ru-showcase-grid > article', 45);
	group('.ru-featured-head');
	group('.ru-featured-carousel');
	group('#nossos-servicos .section-heading');
	group('.ru-service-tabs-layout');
	group('#especialidades .section-heading');
	group('.ru-segment-grid > article', 40);
	group('#marcas h2');
	group('.ru-brand-grid', 0);
	group('#quem-somos .about-copy');
	group('#quem-somos .ru-identity-photo', 40);
	group('.ru-about-metrics > div', 35);
	group('.footer-content > div', 35);
	group('#nossos-produtos .section-heading');
	group('.ru-shop-filters');
	group('#product-detail .ru-detail-photo');
	group('#product-detail .ru-detail-body');
	const catalog = document.getElementById('shop-products');
	function addProducts() {
		// The catalog is paginated. Observe only cards currently rendered.
		catalog?.querySelectorAll('.shop-product').forEach((el, i) => add(el, (i % 4) * 30));
		for (const el of watched) if (!el.isConnected) finish(el);
	}
	addProducts();
	if (catalog && 'MutationObserver' in window) new MutationObserver(addProducts).observe(catalog, {
		childList: true
	});
	document.addEventListener('focusin', e => {
		const el = e.target.closest?.('.ru-reveal-pending,.ru-reveal-running');
		if (el) finish(el);
		// Keyboard access never waits for an animation.
	});
	document.addEventListener('animationend', e => {
		if (e.animationName === 'ru-reveal-in') finish(e.target)
	});
	function reduce() {
		if (motion.matches) for (const el of[...watched]) finish(el)
	}
	if (motion.addEventListener) motion.addEventListener('change', reduce);
	else motion.addListener?.(reduce);
})();

// Navegação responsiva e botões flutuantes
(() => {
	'use strict';
	const header = document.querySelector('.ru-sticky-header');
	const main = header.querySelector('.main .wrap');
	const nav = document.getElementById('ru-mobile-navigation');
	const toggle = document.getElementById('ru-mobile-toggle');
	const floatingWhatsapp = document.getElementById('ru-floating-whatsapp');
	const icon = toggle.querySelector('.ru-menu-icon');
	const contact = document.getElementById('ru-mobile-contact-actions');
	const stores = document.getElementById('stores');
	const quote = main.querySelector('.quote-wrap');
	const mobile = matchMedia('(max-width:1100px)');
	let open = false;
	function measureMenu() {
		const bottom = header.getBoundingClientRect().bottom;
		const viewport = window.visualViewport?.height || window.innerHeight;
		nav.style.setProperty('--ru-menu-space', Math.max(70, Math.floor(viewport - bottom - 8)) + 'px');
	}
	function setOpen(value, restoreFocus = false) {
		open = Boolean(value && mobile.matches);
		const whatsappVisible = mobile.matches && !open;
		floatingWhatsapp.classList.toggle('is-menu-open', open);
		floatingWhatsapp.setAttribute('aria-hidden', String(!whatsappVisible));
		floatingWhatsapp.tabIndex = whatsappVisible ? 0: -1;
		toggle.setAttribute('aria-expanded', String(open));
		document.dispatchEvent(new Event('ru:mobile-menu-change'));
		icon.classList.toggle('bi-list', !open);
		icon.classList.toggle('bi-x-lg', open);
		if (!open && mobile.matches && nav.contains(document.activeElement)) toggle.focus({
			preventScroll: true
		});
		nav.classList.toggle('is-mobile-open', open);
		nav.inert = mobile.matches && !open;
		if (mobile.matches) nav.setAttribute('aria-hidden', String(!open));
		else nav.removeAttribute('aria-hidden');
		if (open) {
			measureMenu();
			nav.scrollTop = 0;
		} else {
			if (typeof closeMenus === 'function') closeMenus();
			if (restoreFocus && mobile.matches) toggle.focus({
				preventScroll: true
			});
		}
	}
	function layout() {
		setOpen(false);
		if (mobile.matches) {
			if (stores.parentElement !== contact) contact.append(stores, quote);
		} else {
			if (stores.parentElement !== main) main.append(stores, quote);
			nav.inert = false;
			nav.removeAttribute('aria-hidden');
		}
		measureMenu();
	}
	toggle.addEventListener('click', () => setOpen(!open));
	// Close before opening the selected route, preserving the existing catalog/category handlers.
	nav.addEventListener('click', event => {
		const chosen = event.target.closest('[data-category], a[href]');
		if (open && chosen && !chosen.closest('.units-menu')) {
			// External links may open a new tab; all destinations remain intact.
			setOpen(false);
		}
	}, true);
	document.addEventListener('click', event => {
		if (open && !header.contains(event.target)) setOpen(false);
	});
	document.addEventListener('keydown', event => {
		if (event.key === 'Escape' && open) {
			const expanded = stores.querySelector('[data-toggle][aria-expanded="true"]');
			if (expanded) return;
			// The existing disclosure handler closes the nested store contacts.
			event.preventDefault();
			setOpen(false, true);
		}
	}, true);
	document.getElementById('global-search').addEventListener('focus', () => {
		if (open) setOpen(false)
	});
	window.addEventListener('hashchange', () => {
		if (open) setOpen(false)
	});
	window.addEventListener('resize', () => {
		if (open) measureMenu()
	}, {
		passive: true
	});
	window.addEventListener('scroll', () => {
		if (open) measureMenu()
	}, {
		passive: true
	});
	window.visualViewport?.addEventListener('resize', measureMenu, {
		passive: true
	});
	if (mobile.addEventListener) mobile.addEventListener('change', layout);
	else mobile.addListener(layout);
	layout();
})();
