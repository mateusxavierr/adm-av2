// Revisão da AV2: rotas por hash, progresso e respostas no localStorage, simulado e exportação.
// Conteúdo de cada tema mora em js/temas/<id>.js (window.TEMAS).
(() => {
  const TEMAS = (window.TEMAS || []).slice().sort((a, b) => a.ordem - b.ordem);
  const KEY = 'adm-av2';
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const app = document.getElementById('app');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  const ABAS = [['conteudo', 'Conteúdo'], ['cartoes', 'Cartões'], ['objetivas', 'Objetivas'], ['dissertativas', 'Dissertativas']];
  const IMG = id => `img/temas/${id}.webp`;

  // ---------- ícones (traço, herdam a cor) ----------
  const svg = (d, cls = '') => `<svg class="glifo ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    dir: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 'dir'),
    esq: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', 'esq'),
    copia: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', 'sobe'),
    baixa: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 'sobe'),
    sobe: svg('<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>', 'sobe'),
    gira: svg('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', 'sobe'),
    seta: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    certo: '<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    errado: '<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path pathLength="1" d="M7 7l10 10M17 7L7 17"/></svg>',
    alerta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 10v4M12 17.5v.01"/></svg>',
    conceito: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2zM4 19.5A1.5 1.5 0 0 0 5.5 21H18"/><path d="M8 7.5h6M8 11h4"/></svg>',
    lista: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>',
    caso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5M11 8.5v5"/></svg>'
  };

  // ---------- estado ----------
  const vazio = () => ({ est: {}, ord: {}, mc: {}, ct: {}, tx: {}, rv: {}, pt: {}, sim: null });
  let S;
  try { S = Object.assign(vazio(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = vazio(); }
  const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const semTags = h => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const palavras = t => t && t.trim() ? t.trim().split(/\s+/).length : 0;
  const pct = (x, y) => y ? Math.round(100 * x / y) : 0;
  const tema = id => TEMAS.find(t => t.id === id);
  const embaralha = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const html = s => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild; };

  function numeros(t) {
    const est = t.topicos.filter((_, i) => S.est[`${t.id}:${i}`]).length;
    const sabia = t.cartoes.filter((_, i) => S.ct[`${t.id}:${i}`] === 1).length;
    let resp = 0, certas = 0;
    t.objetivas.forEach((q, i) => { const r = S.mc[`${t.id}:${i}`]; if (r !== undefined) { resp++; if (r === q.c) certas++; } });
    const escritas = t.dissertativas.filter((_, i) => palavras(S.tx[`${t.id}:${i}`]) >= 30).length;
    const preparo = Math.round(30 * est / t.topicos.length + 20 * sabia / t.cartoes.length + 25 * certas / t.objetivas.length + 25 * escritas / t.dissertativas.length);
    return { est, sabia, resp, certas, escritas, preparo };
  }
  const preparoGeral = () => TEMAS.length ? Math.round(TEMAS.reduce((n, t) => n + numeros(t).preparo, 0) / TEMAS.length) : 0;

  // ---------- som: sintetizado na hora (Web Audio), sem arquivo; liga e desliga no topo ----------
  const Som = (() => {
    const CH = 'adm-av2-som';
    let ctx = null, ligado = localStorage.getItem(CH) !== '0';
    const ac = () => {
      if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    };
    function tom(f, t0, dur, tipo = 'sine', vol = .06, fFim) {
      const c = ac(); if (!c) return;
      const t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain();
      o.type = tipo; o.frequency.setValueAtTime(f, t); if (fFim) o.frequency.exponentialRampToValueAtTime(fFim, t + dur);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
    }
    function sopro(dur, de, ate, vol) {
      const c = ac(); if (!c) return;
      const n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.4;
      f.frequency.setValueAtTime(de, c.currentTime); f.frequency.exponentialRampToValueAtTime(ate, c.currentTime + dur);
      g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start();
    }
    const sons = {
      certo() { tom(659.25, 0, .16, 'sine', .07); tom(987.77, .085, .34, 'sine', .06); tom(1975.5, .085, .22, 'sine', .008); },
      errado() { tom(233, 0, .2, 'triangle', .07, 180); tom(174.6, .08, .28, 'sine', .05); },
      vira() { sopro(.2, 2600, 800, .09); },
      passa() { sopro(.28, 900, 3200, .07); },
      marca() { tom(1320, 0, .06, 'sine', .035); }
    };
    return {
      tocar(n) { if (ligado && sons[n]) try { sons[n](); } catch (e) {} },
      get ligado() { return ligado; },
      alterna() { ligado = !ligado; try { localStorage.setItem(CH, ligado ? '1' : '0'); } catch (e) {} if (ligado) sons.marca(); return ligado; }
    };
  })();
  const botaoSom = document.getElementById('som');
  const pintaSom = () => { botaoSom.setAttribute('aria-pressed', Som.ligado); botaoSom.setAttribute('aria-label', Som.ligado ? 'Desligar som' : 'Ligar som'); };
  botaoSom.addEventListener('click', () => { Som.alterna(); pintaSom(); });
  pintaSom();

  // ---------- botão: o preenchimento nasce no ponto do cursor (lib/preenchimento.ts do site) ----------
  function marcarPonto(e) {
    const alvo = e.target.closest && e.target.closest('.btn');
    if (!alvo) return;
    if (e.type === 'pointerover' && e.relatedTarget && alvo.contains(e.relatedTarget)) return;
    const c = alvo.getBoundingClientRect();
    const x = e.clientX - c.left, y = e.clientY - c.top;
    const ra = Math.min(parseFloat(getComputedStyle(alvo).borderTopLeftRadius) || 0, Math.min(c.width, c.height) / 2);
    const centros = [[ra, ra], [c.width - ra, ra], [ra, c.height - ra], [c.width - ra, c.height - ra]];
    const raio = Math.max(...centros.map(([cx, cy]) => Math.hypot(cx - x, cy - y))) + ra;
    alvo.style.setProperty('--x', x + 'px'); alvo.style.setProperty('--y', y + 'px'); alvo.style.setProperty('--r', (raio + 1) + 'px');
  }
  document.addEventListener('pointerover', e => { if (e.pointerType !== 'touch') marcarPonto(e); });
  document.addEventListener('pointerdown', marcarPonto);

  // ---------- controle segmentado: indicador desliza até o ativo, bolha segue o hover ----------
  function poe(alvo, op) {
    alvo.style.width = op.offsetWidth + 'px'; alvo.style.height = op.offsetHeight + 'px';
    alvo.style.transform = `translate(${op.offsetLeft}px, ${op.offsetTop}px)`;
  }
  function seg(el, { animar = true } = {}) {
    if (!el) return;
    let ind = el.querySelector(':scope > .seg-ind'), bolha = el.querySelector(':scope > .seg-bolha');
    if (!ind) { ind = document.createElement('span'); ind.className = 'seg-ind'; ind.setAttribute('aria-hidden', 'true'); el.prepend(ind); }
    if (!bolha) {
      bolha = document.createElement('span'); bolha.className = 'seg-bolha'; bolha.setAttribute('aria-hidden', 'true'); el.prepend(bolha);
      el.addEventListener('pointerover', e => { const op = e.target.closest('.seg-op'); if (!op || e.pointerType === 'touch') return; poe(bolha, op); bolha.setAttribute('data-acesa', ''); });
      el.addEventListener('pointerleave', () => bolha.removeAttribute('data-acesa'));
    }
    const ativo = el.querySelector('.seg-op[aria-current="page"], .seg-op[aria-pressed="true"]');
    if (!ativo) { ind.classList.remove('pronto'); return; }
    ind.classList.toggle('sem-anim', !animar || !ind.classList.contains('pronto'));
    poe(ind, ativo);
    requestAnimationFrame(() => { ind.classList.add('pronto'); ind.classList.remove('sem-anim'); });
    if (el.scrollWidth > el.clientWidth + 2) { const l = ativo.offsetLeft - (el.clientWidth - ativo.offsetWidth) / 2; el.scrollTo({ left: l, behavior: animar && !reduz.matches ? 'smooth' : 'auto' }); }
  }
  const nav = document.getElementById('nav');
  function marcarNav(rota) {
    nav.querySelectorAll('.seg-op').forEach(a => a.dataset.rota === rota ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    seg(nav);
  }
  const resegs = () => document.querySelectorAll('.seg').forEach(s => seg(s, { animar: false }));
  addEventListener('resize', resegs);

  // ---------- entrada em cascata ----------
  function cascata(raiz = app) {
    if (reduz.matches) return;
    let i = 0;
    raiz.querySelectorAll('[data-entra]').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight * 1.3) return;
      el.classList.add('entra'); el.style.setProperty('--i', i++);
    });
  }
  // troca dentro da mesma tela: só o pedaço que mudou entra, o resto fica parado
  function entraSuave(el) { if (!el || reduz.matches) return; el.classList.remove('troca'); void el.offsetWidth; el.classList.add('troca'); }
  const letras = (txt, base = 0) => txt.split(' ').map(p => `<span style="display:inline-block;white-space:nowrap">${[...p].map(ch => `<span class="letra" style="--l:${base++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');

  // ---------- utilidades ----------
  let toastT;
  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }
  const ck = (attr, marcado, label) => `<span class="ck"><input type="checkbox" ${attr} ${marcado ? 'checked' : ''} aria-label="${esc(label)}"><span class="box"></span></span>`;
  const ramo = l => Array.isArray(l) ? `<li>${l[0]}<ul>${l[1].map(x => `<li>${x}</li>`).join('')}</ul></li>` : `<li>${l}</li>`;
  const barra = v => `<span class="barra"><span data-w="${v}"></span></span>`;
  const anel = (v, rot) => `<div class="anel" data-anel="${v}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="gradAnel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2F67FC"/><stop offset="1" stop-color="#A9C4FF"/></linearGradient></defs><circle class="trilho" cx="60" cy="60" r="50"/><circle class="valor" cx="60" cy="60" r="50" pathLength="100"/></svg><div class="num"><b>${v}%</b><small>${rot}</small></div></div>`;
  function animaNumeros(raiz = app) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      raiz.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%');
      raiz.querySelectorAll('[data-anel] .valor').forEach(c => c.style.strokeDashoffset = 100 - c.closest('[data-anel]').dataset.anel);
    }));
  }

  // ---------- início ----------
  function relogioProva() {
    const agora = new Date();
    const prova = new Date(2026, 11, 3, 19, 0, 0);
    const ms = prova - agora;
    if (ms <= 0 || ms > 36 * 3600e3) return '';
    const h = Math.floor(ms / 3600e3), m = Math.floor(ms % 3600e3 / 60e3);
    return `<p class="rel">Aula de hoje às 19h<b data-cont>${h} h ${String(m).padStart(2, '0')} min</b>pra prova</p>`;
  }
  function home() {
    const g = preparoGeral();
    const titulo1 = 'A AV2 em', titulo2 = 'cinco temas';
    app.innerHTML = `
      <section class="hero">
        <div>
          <h1 aria-label="${titulo1} ${titulo2}">${letras(titulo1)} <span class="palavra-realce">${letras(titulo2, titulo1.length)}</span></h1>
          <p class="sub" data-entra>Cinco questões dissertativas, uma por tema. Caso curto, comando direto, e o ponto vem do conceito explicado com o nome técnico.</p>
          <div class="acoes" data-entra>
            <a class="btn" href="#/tema/${TEMAS[0] ? TEMAS[0].id : ''}">Começar a estudar ${I.dir}</a>
            <a class="btn sec" href="#/simulado">Fazer o simulado</a>
          </div>
        </div>
        <div class="hero-lado" data-entra>
          <div class="orbita">
            <div class="orbita-anel" aria-hidden="true"></div>
            <div class="orbita-gira">${TEMAS.map((t, k) => `<a class="orbe" href="#/tema/${t.id}" style="--k:${k};--n:${TEMAS.length}" aria-label="Estudar ${esc(t.nome)}" title="${esc(t.nome)}"><img src="${IMG(t.id)}" alt="" width="72" height="72"></a>`).join('')}</div>
            ${anel(g, 'pronto')}
          </div>
          ${relogioProva()}
        </div>
      </section>

      <section class="secao">
        <h2 data-entra>Os cinco temas</h2>
        <p class="lead" data-entra>Cada tema tem o conteúdo da apostila, cartões pra memorizar, objetivas pra testar e dissertativas no molde da prova.</p>
        <div class="corpo grade-temas">${TEMAS.map(t => {
          const n = numeros(t);
          return `<article class="cartao vivo tema-card" data-entra>
            <div class="tema-card-cab"><div><h3>${esc(t.nome)}</h3><p class="autores">${esc(t.autores)}</p></div><img class="tema-ilustra" src="${IMG(t.id)}" alt="" width="104" height="104" loading="lazy"></div>
            <p class="frase">${t.frase}</p>
            <ul class="metricas">
              <li>Tópicos estudados <b>${n.est}/${t.topicos.length}</b>${barra(pct(n.est, t.topicos.length))}</li>
              <li>Cartões que você sabia <b>${n.sabia}/${t.cartoes.length}</b>${barra(pct(n.sabia, t.cartoes.length))}</li>
              <li>Objetivas certas <b>${n.certas}/${t.objetivas.length}</b>${barra(pct(n.certas, t.objetivas.length))}</li>
              <li>Dissertativas escritas <b>${n.escritas}/${t.dissertativas.length}</b>${barra(pct(n.escritas, t.dissertativas.length))}</li>
            </ul>
            <div class="acoes"><a class="btn mini" href="#/tema/${t.id}">Estudar ${I.dir}</a><a class="btn mini sec" href="#/tema/${t.id}/dissertativas">Treinar a escrita</a></div>
          </article>`; }).join('')}</div>
      </section>

      <section class="secao">
        <h2 data-entra>Como ele corrige</h2>
        <p class="lead" data-entra>Tirado das instruções da prova treino que o professor deixou no Classroom.</p>
        <div class="corpo regras">
          <div class="cartao regra" data-entra>${I.conceito}<h3>Conceito com nome técnico</h3><p>Listar nomes sem explicar não garante o ponto. Cada conceito vem com o que é e o que faz.</p></div>
          <div class="cartao regra" data-entra>${I.lista}<h3>“Para cada” é item por item</h3><p>Se o comando pede marca, atuação e contexto de cada estilo, são as três coisas pra cada um.</p></div>
          <div class="cartao regra" data-entra>${I.caso}<h3>Amarrar no caso</h3><p>A resposta nota 10 fecha aplicando o conceito à situação do enunciado, com o nome das pessoas e do setor.</p></div>
        </div>
      </section>

      <section class="secao">
        <div class="cartao chamada com-ilustra" data-entra>
          <img class="chamada-ilustra" src="img/simulado.webp" alt="" width="150" height="150" loading="lazy">
          <div><h2>Simulado no formato da prova</h2><p>Cinco dissertativas sorteadas, uma de cada tema, com relógio. No fim você corrige pelo checklist do corretor e vê a nota estimada.</p></div>
          <a class="btn" href="#/simulado">Começar o simulado ${I.dir}</a>
        </div>
      </section>`;
  }

  // ---------- tema ----------
  const contAbas = t => ({ cartoes: t.cartoes.length, objetivas: t.objetivas.length, dissertativas: t.dissertativas.length });
  // barra presa no topo: temas à esquerda (o ativo abre o nome), seções do tema à direita
  function barraTema(t, aba) {
    const cont = contAbas(t);
    return `<div class="barra-tema" data-entra>
      <nav class="temas-ic" aria-label="Temas">${TEMAS.map(x => `<a class="tema-op" href="#/tema/${x.id}/${aba}" data-tema="${x.id}" ${x.id === t.id ? 'aria-current="page"' : ''} title="${esc(x.nome)}"><img src="${IMG(x.id)}" alt="" width="30" height="30"><span class="nome"><span>${esc(x.nome)}</span></span></a>`).join('')}</nav>
      <nav class="seg largo abas" aria-label="Seções do tema">${ABAS.map(([id, rot]) => `<a class="seg-op" href="#/tema/${t.id}/${id}" data-aba="${id}" ${id === aba ? 'aria-current="page"' : ''}>${rot}<span class="cont">${cont[id] || ''}</span></a>`).join('')}</nav>
    </div>`;
  }
  function cabTema(t) {
    const n = numeros(t);
    return `<header class="cab-tema">
      <div class="cab-txt">
        <h1 aria-label="${esc(t.nome)}">${letras(t.nome)}</h1>
        <p class="frase-tema" data-entra>${t.frase}</p>
        <p class="autores" data-entra>${esc(t.autores)}</p>
        <div class="cab-prog" data-entra>${barra(n.preparo)}<b>${n.preparo}% pronto</b></div>
      </div>
      <div class="cab-ilustra" data-entra><img src="${IMG(t.id)}" alt="" width="300" height="300"></div>
    </header>`;
  }

  function conteudo(t) {
    return `<div class="topicos">${t.topicos.map((tp, i) => `
      <details class="topico" data-entra ${i === 0 ? 'open' : ''}>
        <summary>${ck(`data-est="${t.id}:${i}"`, S.est[`${t.id}:${i}`], 'Estudei: ' + tp.t)}<div><h3>${tp.t}</h3><small>${tp.s || ''}</small></div>${I.seta}</summary>
        <div class="miolo"><div><ul class="ramos">${tp.itens.map(ramo).join('')}</ul></div></div>
      </details>`).join('')}</div>
      ${t.confunda && t.confunda.length ? `<aside class="confunda" data-entra><h2>${I.alerta}Não confunda</h2><ul>${t.confunda.map(c => `<li>${c}</li>`).join('')}</ul></aside>` : ''}`;
  }

  // cartões: o baralho anda por uma fila; "não sabia" volta pro fim
  let fila = null, filaTema = null;
  function novaFila(t, soErros) {
    const idx = t.cartoes.map((_, i) => i).filter(i => !soErros || S.ct[`${t.id}:${i}`] !== 1);
    fila = embaralha(idx.length).map(k => idx[k]); filaTema = t.id;
  }
  function cartoes(t) {
    if (filaTema !== t.id || !fila) novaFila(t, false);
    const n = numeros(t), total = t.cartoes.length;
    const topo = `<div class="deck-topo"><span><b>${fila.length}</b> na fila</span>${barra(pct(n.sabia, total))}<span><b>${n.sabia}</b> de ${total} você sabia</span></div>`;
    if (!fila.length) return `<div class="deck">${topo}<div class="cartao fim-deck"><img src="${IMG(t.id)}" alt="" width="120" height="120"><h2>Baralho zerado</h2><p>Você marcou ${n.sabia} de ${total} como sabia.</p><div class="acoes"><button class="btn" data-acao="deck-erros">Rever os que errei ${I.gira}</button><button class="btn sec" data-acao="deck-todos">Embaralhar todos</button></div></div></div>`;
    const i = fila[0], c = t.cartoes[i];
    return `<div class="deck">
      ${topo}
      <div class="palco">
        <div class="pilha" aria-hidden="true">${fila.length > 2 ? '<span class="p2"></span>' : ''}${fila.length > 1 ? '<span class="p1"></span>' : ''}</div>
        <div class="carta chega" data-carta="${i}" tabindex="0" role="button" aria-label="Virar o cartão">
          <div class="carta-in">
            <div class="face frente"><img class="face-ilustra" src="${IMG(t.id)}" alt="" width="88" height="88"><span class="qual">Pergunta</span><p>${c.f}</p><span class="toque">Toque pra virar · arraste pro lado pra responder</span></div>
            <div class="face verso"><span class="qual">Resposta</span><p>${c.v}</p></div>
          </div>
          <span class="selo-arr sim" aria-hidden="true">Sabia</span><span class="selo-arr nao" aria-hidden="true">Não sabia</span>
        </div>
      </div>
      <div class="acoes deck-acoes"><button class="btn sec" data-acao="nao-sabia">${I.esq} Não sabia</button><button class="btn" data-acao="sabia">Sabia ${I.dir}</button></div>
      <button class="btn mini mudo" data-acao="deck-todos">Embaralhar de novo</button>
    </div>`;
  }
  function virar(carta) {
    if (!carta || carta.dataset.saindo) return;
    carta.classList.remove('chega'); carta.classList.toggle('virada');
    carta.classList.remove('salta'); void carta.offsetWidth; carta.classList.add('salta');
    Som.tocar('vira');
  }
  let ocupado = false;
  function responderCarta(t, sabia) {
    const carta = app.querySelector('.carta'); if (!carta || ocupado) return;
    ocupado = true;
    const i = +carta.dataset.carta;
    S.ct[`${t.id}:${i}`] = sabia ? 1 : 0; salvar();
    fila.shift(); if (!sabia) fila.push(i);
    Som.tocar('passa');
    const troca = () => {
      const deck = app.querySelector('.deck'); if (deck) { const novo = html(cartoes(t)); deck.replaceWith(novo); animaNumeros(novo); }
      ocupado = false;
    };
    if (reduz.matches) return troca();
    carta.dataset.saindo = '1';
    carta.style.setProperty('--sim', sabia ? 1 : 0); carta.style.setProperty('--nao', sabia ? 0 : 1);
    carta.classList.add('voa');
    carta.style.transform = `translate(${sabia ? 125 : -125}%, -4%) rotate(${sabia ? 16 : -16}deg)`;
    carta.style.opacity = '0';
    setTimeout(troca, 380);
  }
  // arrastar o cartão: direita = sabia, esquerda = não sabia; toque curto vira
  let arrasto = null;
  app.addEventListener('pointerdown', e => {
    const carta = e.target.closest('.carta'); if (!carta || carta.dataset.saindo || e.button > 0) return;
    arrasto = { carta, x0: e.clientX, y0: e.clientY, dx: 0, movendo: false, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    const dx = e.clientX - arrasto.x0, dy = e.clientY - arrasto.y0;
    if (!arrasto.movendo) {
      if (Math.abs(dx) < 8 || Math.abs(dy) > Math.abs(dx)) { if (Math.abs(dy) > 12) arrasto = null; return; }
      arrasto.movendo = true; arrasto.carta.classList.add('arrastando'); arrasto.carta.classList.remove('chega');
      try { arrasto.carta.setPointerCapture(e.pointerId); } catch (er) {}
    }
    arrasto.dx = dx;
    const c = arrasto.carta;
    c.style.transform = `translate(${dx}px, ${Math.abs(dx) * -.04}px) rotate(${dx / 22}deg)`;
    c.style.setProperty('--sim', Math.max(0, Math.min(1, dx / 120)));
    c.style.setProperty('--nao', Math.max(0, Math.min(1, -dx / 120)));
  });
  const soltar = e => {
    if (!arrasto || e.pointerId !== arrasto.id) return;
    const { carta, dx, movendo } = arrasto; arrasto = null;
    if (!movendo) return;
    carta.classList.remove('arrastando');
    carta.dataset.arrastou = '1'; setTimeout(() => delete carta.dataset.arrastou, 60);
    const [, , tid] = location.hash.split('/'); const t = tema(tid) || TEMAS[0];
    if (Math.abs(dx) > 110) return responderCarta(t, dx > 0);
    carta.style.transform = ''; carta.style.setProperty('--sim', 0); carta.style.setProperty('--nao', 0);
  };
  addEventListener('pointerup', soltar);
  addEventListener('pointercancel', soltar);

  function ordem(t, i) {
    const k = `${t.id}:${i}`;
    if (!S.ord[k] || S.ord[k].length !== t.objetivas[i].o.length) { S.ord[k] = embaralha(t.objetivas[i].o.length); salvar(); }
    return S.ord[k];
  }
  function objetivaHTML(t, i, rotulo) {
    const q = t.objetivas[i], k = `${t.id}:${i}`, r = S.mc[k], feita = r !== undefined;
    const ord = ordem(t, i);
    return `<article class="cartao questao" data-entra data-mc="${k}">
      <div class="cab"><span class="qn">${rotulo}</span>${feita ? `<span class="tag ${r === q.c ? 'ok' : 'nao'}">${r === q.c ? 'Acertou' : 'Errou'}</span>` : ''}</div>
      <div class="enun">${q.q}</div>
      <div class="opcoes">${ord.map((orig, pos) => {
        let cls = '';
        if (feita) cls = orig === q.c ? 'certa' : orig === r ? 'errada' : 'apagada';
        return `<button class="opcao ${cls}" data-op="${orig}" ${feita ? 'disabled' : ''}><span class="letra-op">${LETRAS[pos]}</span><span class="txt-op">${q.o[orig]}</span>${cls === 'certa' ? I.certo : cls === 'errada' ? I.errado : ''}</button>`;
      }).join('')}</div>
      ${feita ? `<div class="expl"><div><b>${r === q.c ? 'Isso.' : 'Não é essa.'}</b> ${q.e}</div></div>` : ''}
    </article>`;
  }
  const placarObj = t => { const n = numeros(t); return `<b>${n.certas}</b> certas de <b>${n.resp}</b> respondidas · ${t.objetivas.length} no total`; };
  function objetivas(t) {
    return `<div class="acoes barra-obj" data-entra><p class="placar-obj">${placarObj(t)}</p>
      <div class="acoes"><button class="btn mini sec" data-acao="refazer-erradas">Refazer as erradas</button><button class="btn mini mudo" data-acao="refazer-todas">Zerar e embaralhar</button></div></div>
      <div class="questoes">${t.objetivas.map((_, i) => objetivaHTML(t, i, `Questão ${i + 1}`)).join('')}</div>`;
  }
  // resposta: a cor enche a opção a partir do ponto do toque; na errada, a certa enche logo depois
  function pinta(b, cls, ev) {
    const c = b.getBoundingClientRect();
    const x = ev ? ev.clientX - c.left : 34, y = ev ? ev.clientY - c.top : c.height / 2;
    b.style.setProperty('--x', x + 'px'); b.style.setProperty('--y', y + 'px');
    b.style.setProperty('--r', Math.hypot(Math.max(x, c.width - x), Math.max(y, c.height - y)) + 2 + 'px');
    b.classList.remove('apagada'); b.classList.add(cls, 'anima');
    b.insertAdjacentHTML('beforeend', cls === 'certa' ? I.certo : I.errado);
  }
  function faiscas(b) {
    if (reduz.matches) return;
    const alvo = b.querySelector('.letra-op');
    for (let k = 0; k < 12; k++) {
      const f = document.createElement('i'); f.className = 'faisca' + (k % 3 === 0 ? ' azul' : '');
      f.style.setProperty('--a', (k * 30 + Math.random() * 14) + 'deg'); f.style.setProperty('--d', (26 + Math.random() * 22) + 'px');
      alvo.appendChild(f); setTimeout(() => f.remove(), 800);
    }
  }
  function responderObjetiva(op, ev) {
    const art = op.closest('[data-mc]'), k = art.dataset.mc, [tid, i] = k.split(':');
    const t = tema(tid), q = t.objetivas[+i], r = +op.dataset.op, acertou = r === q.c;
    S.mc[k] = r; salvar();
    const ops = [...art.querySelectorAll('.opcao')];
    ops.forEach(b => { b.disabled = true; if (b !== op && +b.dataset.op !== q.c) b.classList.add('apagada'); });
    pinta(op, acertou ? 'certa' : 'errada', ev);
    if (acertou) { Som.tocar('certo'); faiscas(op); }
    else {
      Som.tocar('errado'); if (navigator.vibrate) navigator.vibrate(30);
      const certa = ops.find(b => +b.dataset.op === q.c);
      setTimeout(() => pinta(certa, 'certa'), reduz.matches ? 0 : 520);
    }
    art.querySelector('.cab').insertAdjacentHTML('beforeend', `<span class="tag ${acertou ? 'ok' : 'nao'} pop">${acertou ? 'Acertou' : 'Errou'}</span>`);
    art.insertAdjacentHTML('beforeend', `<div class="expl abre"><div><b>${acertou ? 'Isso.' : 'Não é essa.'}</b> ${q.e}</div></div>`);
    const pl = app.querySelector('.placar-obj'); if (pl) pl.innerHTML = placarObj(t);
  }

  // dissertativa: escreve primeiro, depois dica → checklist do corretor → resposta modelo
  function dissertHTML(d, k, rotulo, o = {}) {
    const txt = o.txt !== undefined ? o.txt : (S.tx[k] || '');
    const rv = o.rv !== undefined ? o.rv : (S.rv[k] || 0);
    const pts = d.pontos || [];
    const marcados = pts.filter((_, j) => (o.pt || S.pt)[`${k}:${j}`]).length;
    const pw = palavras(txt);
    const trava = !o.semTrava && pw < 30 && rv < 3;
    return `<article class="cartao questao" data-entra data-dis="${k}" ${o.sim ? 'data-sim="1"' : ''}>
      <div class="cab"><span class="qn">${rotulo}</span>${d.origem ? `<span class="tag">${d.origem === 'treino' ? 'Da prova treino' : 'Inédita'}</span>` : ''}</div>
      <div class="enun">${d.q}</div>
      ${o.soLeitura ? `<div class="revela"><h4>Sua resposta</h4><p>${txt ? esc(txt).replace(/\n/g, '<br>') : '<i>Em branco.</i>'}</p></div>` : `<textarea class="resposta" data-tx="${k}" placeholder="Escreva como se fosse a prova. Conceito, nome técnico, e amarre no caso." aria-label="Sua resposta">${esc(txt)}</textarea>
      <div class="acoes" style="justify-content:space-between"><span class="contagem" data-cont="${k}">${pw} palavras</span>
        ${o.semEtapas ? '' : `<div class="acoes">
          ${rv < 1 && d.dica ? `<button class="btn mini mudo" data-rv="1">Quero uma dica</button>` : ''}
          ${rv < 2 ? `<button class="btn mini sec" data-rv="2">O que o corretor cobra</button>` : ''}
          ${rv < 3 ? `<button class="btn mini" data-rv="3" ${trava ? 'data-trava="1"' : ''}>${trava ? 'Escreva 30 palavras pra ver a modelo' : 'Ver resposta modelo'}</button>` : ''}
        </div>`}</div>`}
      <div class="etapas">
        ${rv >= 1 && d.dica ? `<div class="revela"><h4>Dica</h4><p>${d.dica}</p></div>` : ''}
        ${rv >= 2 ? `<div class="revela"><h4>O que o corretor cobra · marque o que você escreveu</h4><ul class="checklist">${pts.map((p, j) => `<li><label>${ck(`data-pt="${k}:${j}"`, (o.pt || S.pt)[`${k}:${j}`], 'Escrevi isso')}<span>${p}</span></label></li>`).join('')}</ul><p class="nota-q" style="margin-top:.8rem">Você cobriu <span data-nota="${k}">${marcados} de ${pts.length}</span></p></div>` : ''}
        ${rv >= 3 ? `<div class="revela"><h4>Resposta modelo</h4><div class="modelo">${d.modelo}</div></div>` : ''}
      </div>
    </article>`;
  }
  function dissertativas(t) {
    return `<p class="aviso-dis" data-entra>Escreva antes de abrir qualquer coisa. A dica não entrega nomes; o checklist é o que o corretor procura; a modelo só abre depois de 30 palavras.</p>
      <div class="questoes">${t.dissertativas.map((d, i) => dissertHTML(d, `${t.id}:${i}`, `Dissertativa ${i + 1}`)).join('')}</div>`;
  }

  const corpoTema = (t, aba) => aba === 'cartoes' ? cartoes(t) : aba === 'objetivas' ? objetivas(t) : aba === 'dissertativas' ? dissertativas(t) : conteudo(t);
  function telaTema(t, aba) {
    app.innerHTML = barraTema(t, aba) + cabTema(t) + `<div class="corpo-tema">${corpoTema(t, aba)}</div>`;
  }
  // navegar entre temas e abas sem recarregar a tela: a barra fica, só o que mudou troca
  function trocaTema(t, aba, antes) {
    const barraEl = app.querySelector('.barra-tema'), cont = contAbas(t);
    barraEl.querySelectorAll('[data-tema]').forEach(a => {
      a.href = `#/tema/${a.dataset.tema}/${aba}`;
      a.dataset.tema === t.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    barraEl.querySelectorAll('[data-aba]').forEach(a => {
      const id = a.dataset.aba; a.href = `#/tema/${t.id}/${id}`;
      id === aba ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      a.querySelector('.cont').textContent = cont[id] || '';
    });
    seg(barraEl.querySelector('.abas'));
    let primeiro;
    if (antes.tema !== t.id) {
      const novo = html(cabTema(t)); app.querySelector('.cab-tema').replaceWith(novo); entraSuave(novo); primeiro = novo;
    }
    const corpo = app.querySelector('.corpo-tema'); corpo.innerHTML = corpoTema(t, aba); entraSuave(corpo);
    animaNumeros();
    const suave = reduz.matches ? 'auto' : 'smooth';
    if (primeiro) { if (scrollY > 0) scrollTo({ top: 0, behavior: suave }); return; }
    const fundo = barraEl.getBoundingClientRect().bottom, topo = corpo.getBoundingClientRect().top;
    if (topo < fundo + 8) scrollTo({ top: scrollY + topo - fundo - 16, behavior: suave });
  }

  // ---------- simulado ----------
  let relT = null;
  function simulado() {
    clearInterval(relT);
    const sim = S.sim;
    if (!sim) {
      app.innerHTML = `<header class="cab-tema"><div class="cab-txt"><h1 aria-label="Simulado">${letras('Simulado')}</h1><p class="frase-tema" data-entra>Cinco dissertativas, uma de cada tema, sorteadas entre as da prova treino e as inéditas.</p></div><div class="cab-ilustra" data-entra><img src="img/simulado.webp" alt="" width="300" height="300"></div></header>
        <div class="cartao chamada" data-entra><div><h2>Como funciona</h2><p>O relógio começa quando você clicar. Escreva sem abrir o conteúdo. Ao entregar, cada questão mostra o checklist do corretor: marque o que você escreveu e a nota sai na hora (2 pontos por questão).</p></div><button class="btn" data-acao="sim-novo">Começar agora ${I.dir}</button></div>`;
      return;
    }
    const qs = sim.qs.map(([tid, i]) => ({ t: tema(tid), i })).filter(x => x.t);
    if (!sim.fim) {
      app.innerHTML = `<header class="cab-tema"><div class="cab-txt"><h1>Simulado</h1></div></header>
        <div class="sim-topo" data-entra><div class="relogio"><span data-relogio>00:00</span><small>tempo de prova</small></div><div class="acoes"><button class="btn" data-acao="sim-entregar">Entregar ${I.sobe}</button><button class="btn mini mudo" data-acao="sim-desistir">Descartar</button></div></div>
        <div class="questoes">${qs.map((x, n) => dissertHTML(x.t.dissertativas[x.i], `sim:${n}`, `Questão ${n + 1} · ${x.t.nome}`, { txt: sim.tx[n] || '', rv: 0, semEtapas: true, sim: true })).join('')}</div>`;
      const tick = () => { const el = app.querySelector('[data-relogio]'); if (!el) return clearInterval(relT); const s = Math.floor((Date.now() - sim.ini) / 1000); el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
      tick(); relT = setInterval(tick, 1000);
      return;
    }
    let total = 0;
    const blocos = qs.map((x, n) => {
      const d = x.t.dissertativas[x.i], pts = d.pontos.length;
      const m = d.pontos.filter((_, j) => sim.pt[`sim:${n}:${j}`]).length;
      total += pts ? 2 * m / pts : 0;
      return dissertHTML(d, `sim:${n}`, `Questão ${n + 1} · ${x.t.nome}`, { txt: sim.tx[n] || '', rv: 3, soLeitura: true, pt: sim.pt });
    });
    const nota = Math.round(total * 10) / 10;
    const min = Math.round((sim.fim - sim.ini) / 60000);
    app.innerHTML = `<header class="cab-tema"><div class="cab-txt"><h1>Simulado entregue</h1></div></header>
      <div class="cartao sim-topo" data-entra><div class="placar-sim">${anel(Math.round(nota * 10), 'da nota')}<div class="relogio"><span data-notasim>${nota.toFixed(1).replace('.', ',')}</span><small>nota estimada de 10 · ${min} min de prova</small></div></div>
        <div class="acoes"><button class="btn" data-acao="sim-novo">Novo simulado ${I.gira}</button><a class="btn sec" href="#/exportar">Mandar pra correção</a></div></div>
      <p style="color:var(--ink-muted-alto);margin:1rem 0" data-entra>Marque em cada questão o que a sua resposta realmente trouxe. Seja duro: o professor desconta conceito sem explicação.</p>
      <div class="questoes">${blocos.join('')}</div>`;
  }
  function novoSimulado() {
    const qs = TEMAS.map(t => [t.id, Math.floor(Math.random() * t.dissertativas.length)]);
    S.sim = { qs, ini: Date.now(), fim: null, tx: {}, pt: {} }; salvar(); render();
    scrollTo({ top: 0, behavior: reduz.matches ? 'auto' : 'smooth' });
  }

  // ---------- exportar ----------
  function gerarTexto(escopo) {
    const L = ['Corrija minhas respostas da revisão da AV2 de Administração de Empresas (CESAR School, prof. Edinaldo Barros).',
      'Critério dele: conceito explicado com terminologia técnica; listar nomes sem explicar não pontua; "para cada" = item por item; amarrar no caso.',
      'Para cada questão: nota de 0 a 2, o que faltou em relação aos pontos esperados, e uma frase de como melhorar. No fim, nota total e os 3 temas pra revisar.', ''];
    const bloco = (rot, d, txt) => { L.push(`## ${rot}`, semTags(d.q), '', 'Minha resposta:', txt && txt.trim() ? txt.trim() : '(em branco)', '', 'Pontos esperados:', ...d.pontos.map(p => '- ' + semTags(p)), ''); };
    if (escopo === 'simulado' && S.sim) {
      S.sim.qs.forEach(([tid, i], n) => { const t = tema(tid); if (t) bloco(`Simulado, questão ${n + 1} (${t.nome})`, t.dissertativas[i], S.sim.tx[n]); });
    } else {
      TEMAS.forEach(t => t.dissertativas.forEach((d, i) => { const tx = S.tx[`${t.id}:${i}`]; if (tx && tx.trim()) bloco(`${t.nome}, dissertativa ${i + 1}`, d, tx); }));
      const erros = [];
      TEMAS.forEach(t => t.objetivas.forEach((q, i) => { const r = S.mc[`${t.id}:${i}`]; if (r !== undefined && r !== q.c) erros.push(`- (${t.nome}) ${semTags(q.q)} → marquei "${semTags(q.o[r])}", certa "${semTags(q.o[q.c])}"`); }));
      if (erros.length) L.push('## Objetivas que errei (explique o conceito por trás de cada)', ...erros, '');
    }
    return L.join('\n');
  }
  function exportar() {
    const temSim = !!S.sim;
    app.innerHTML = `<header class="cab-tema"><div class="cab-txt"><h1 aria-label="Exportar">${letras('Exportar')}</h1><p class="frase-tema" data-entra>Gera um texto com suas respostas e o gabarito do corretor pra colar numa IA e receber a correção.</p></div></header>
      <div class="export">
        <nav class="seg" id="segEsc" aria-label="O que exportar" data-entra><button class="seg-op" data-esc="tudo" aria-pressed="true">Dissertativas e erros</button><button class="seg-op" data-esc="simulado" aria-pressed="false" ${temSim ? '' : 'disabled'}>Último simulado</button></nav>
        <pre id="exTexto" data-entra></pre>
        <div class="acoes" data-entra><button class="btn" id="exCopiar">Copiar texto ${I.copia}</button></div>
        <div class="cartao" data-entra><h2 style="font-size:1.25rem">Backup</h2><p style="color:var(--ink-muted-alto);margin:.4rem 0 1rem">Tudo fica no navegador. Pra levar pro celular ou não perder, baixe o backup e restaure do outro lado.</p>
          <div class="acoes"><button class="btn mini sec" id="bkBaixar">Baixar backup ${I.baixa}</button><label class="btn mini mudo" style="cursor:pointer">Restaurar backup<input type="file" id="bkArq" accept="application/json" hidden></label></div></div>
      </div>`;
    let esc0 = 'tudo';
    const gerar = () => { document.getElementById('exTexto').textContent = gerarTexto(esc0); };
    const sg = document.getElementById('segEsc');
    sg.addEventListener('click', e => { const b = e.target.closest('[data-esc]'); if (!b || b.disabled) return; esc0 = b.dataset.esc; sg.querySelectorAll('[data-esc]').forEach(x => x.setAttribute('aria-pressed', x === b)); seg(sg); gerar(); });
    gerar();
    document.getElementById('exCopiar').onclick = async () => { try { await navigator.clipboard.writeText(gerarTexto(esc0)); toast('Copiado. Cole na IA.'); } catch (e) { toast('Não deu pra copiar. Selecione o texto.'); } };
    document.getElementById('bkBaixar').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'adm-av2-backup.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
    document.getElementById('bkArq').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { S = Object.assign(vazio(), JSON.parse(t)); salvar(); toast('Backup restaurado.'); forcaCheio = true; render(); } catch (er) { toast('Arquivo inválido.'); } }); };
  }

  // ---------- eventos ----------
  app.addEventListener('change', e => {
    const est = e.target.closest('[data-est]');
    if (est) { S.est[est.dataset.est] = est.checked; salvar(); if (est.checked) Som.tocar('marca'); return; }
    const pt = e.target.closest('[data-pt]');
    if (pt) {
      const k = pt.dataset.pt, sim = k.startsWith('sim:');
      (sim ? S.sim.pt : S.pt)[k] = pt.checked; salvar();
      if (pt.checked) Som.tocar('marca');
      if (sim && S.sim.fim) { const y = scrollY; forcaCheio = true; render(); scrollTo(0, y); return; }
      const base = k.split(':').slice(0, -1).join(':'), art = pt.closest('[data-dis]');
      const tot = art.querySelectorAll('[data-pt]').length, m = [...art.querySelectorAll('[data-pt]')].filter(x => x.checked).length;
      const n = art.querySelector(`[data-nota="${base}"]`); if (n) n.textContent = `${m} de ${tot}`;
    }
  });
  app.addEventListener('input', e => {
    const tx = e.target.closest('[data-tx]'); if (!tx) return;
    const k = tx.dataset.tx;
    if (k.startsWith('sim:')) S.sim.tx[+k.split(':')[1]] = tx.value; else S.tx[k] = tx.value;
    salvar();
    const pw = palavras(tx.value), art = tx.closest('[data-dis]');
    const c = art.querySelector(`[data-cont="${k}"]`); if (c) c.textContent = `${pw} palavras`;
    const b = art.querySelector('[data-rv="3"]');
    if (b && b.dataset.trava && pw >= 30) { delete b.dataset.trava; b.textContent = 'Ver resposta modelo'; }
  });
  app.addEventListener('click', e => {
    const carta = e.target.closest('.carta');
    if (carta) { if (!carta.dataset.arrastou) virar(carta); return; }
    const op = e.target.closest('.opcao');
    if (op && !op.disabled) return responderObjetiva(op, e.detail ? e : null);
    const rv = e.target.closest('[data-rv]');
    if (rv) {
      const art = rv.closest('[data-dis]'), k = art.dataset.dis;
      if (rv.dataset.trava) { delete rv.dataset.trava; rv.textContent = 'Abrir mesmo assim'; return; }
      S.rv[k] = Math.max(S.rv[k] || 0, +rv.dataset.rv); salvar();
      const [tid, i] = k.split(':'); const t = tema(tid);
      const el = html(dissertHTML(t.dissertativas[+i], k, art.querySelector('.qn').textContent)); el.removeAttribute('data-entra'); art.replaceWith(el);
      return;
    }
    const ac = e.target.closest('[data-acao]'); if (!ac) return;
    const [, , tid] = location.hash.split('/'); const t = tema(tid) || TEMAS[0];
    const trocaCorpo = aba => { const c = app.querySelector('.corpo-tema'); if (c) { c.innerHTML = corpoTema(t, aba); entraSuave(c); animaNumeros(); } };
    switch (ac.dataset.acao) {
      case 'sabia': return responderCarta(t, true);
      case 'nao-sabia': return responderCarta(t, false);
      case 'deck-todos': novaFila(t, false); return trocaCorpo('cartoes');
      case 'deck-erros': novaFila(t, true); return trocaCorpo('cartoes');
      case 'refazer-erradas': t.objetivas.forEach((q, i) => { const k = `${t.id}:${i}`; if (S.mc[k] !== undefined && S.mc[k] !== q.c) { delete S.mc[k]; delete S.ord[k]; } }); salvar(); return trocaCorpo('objetivas');
      case 'refazer-todas': t.objetivas.forEach((_, i) => { delete S.mc[`${t.id}:${i}`]; delete S.ord[`${t.id}:${i}`]; }); salvar(); return trocaCorpo('objetivas');
      case 'sim-novo': forcaCheio = true; return novoSimulado();
      case 'sim-entregar': S.sim.fim = Date.now(); salvar(); forcaCheio = true; render(); return scrollTo({ top: 0, behavior: reduz.matches ? 'auto' : 'smooth' });
      case 'sim-desistir': S.sim = null; salvar(); forcaCheio = true; return render();
    }
  });
  document.addEventListener('keydown', e => {
    const carta = app.querySelector('.carta'); if (!carta || /textarea|input/i.test(document.activeElement.tagName)) return;
    const [, , tid] = location.hash.split('/'); const t = tema(tid) || TEMAS[0];
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); virar(carta); }
    else if (e.key === 'ArrowRight') responderCarta(t, true);
    else if (e.key === 'ArrowLeft') responderCarta(t, false);
  });

  // ---------- rotas ----------
  let atual = null, forcaCheio = false;
  function render() {
    clearInterval(relT);
    const partes = (location.hash || '#/').slice(2).split('/');
    const rota = partes[0] || 'home';
    if (rota === 'tema') {
      const t = tema(partes[1]) || TEMAS[0];
      if (!t) { app.innerHTML = '<p>Conteúdo ainda não carregou.</p>'; return; }
      let aba = partes[2] || 'conteudo'; if (!ABAS.some(a => a[0] === aba)) aba = 'conteudo';
      const antes = atual; atual = { rota, tema: t.id, aba };
      if (!forcaCheio && antes && antes.rota === 'tema' && app.querySelector('.barra-tema')) { trocaTema(t, aba, antes); marcarNav('tema'); return; }
      telaTema(t, aba);
    } else {
      atual = { rota };
      if (rota === 'simulado') simulado(); else if (rota === 'exportar') exportar(); else home();
    }
    forcaCheio = false;
    marcarNav(['tema', 'simulado', 'exportar'].includes(rota) ? rota : 'home');
    app.querySelectorAll('.seg').forEach(s => seg(s, { animar: false }));
    cascata(); animaNumeros();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', () => { fila = null; render(); });

  // topo ganha fundo só depois de rolar: o texto não aparece no vão entre a pílula e a barra do tema
  const rolou = () => document.documentElement.classList.toggle('rolou', scrollY > 8);
  addEventListener('scroll', rolou, { passive: true }); rolou();
  const pronto = () => document.documentElement.classList.add('pronto');
  render();
  if (document.fonts && document.fonts.ready) { Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => { resegs(); pronto(); }); } else pronto();
})();
