// Página falsa do teste de personalidade, GERADA NA HORA a partir do jogo espelhado (tests/.game). Nada do jogo fica
// no repositório (2026-11-27, pedido do André): as telas de entrar/teste/resultado/escolha vêm do index.html do espelho,
// e as perguntas, os pesos e os iniciais (com os traços) vêm do próprio jogo carregado do espelho. O script de baixo
// (instrumentação __log/__chosen/__via/__tie e a regra do resultado reescrita) é da Sobrevida; a cada geração a regra é
// conferida contra a função do próprio jogo. Se faltar algo no espelho, gerarSite() lança erro com o motivo.
// Uso: const dir = await require('./site-teste.cjs').gerarSite(GAME)  → pasta temporária com index.html (apagada no exit)
const fs = require('fs'), os = require('os'), path = require('path');
const { chromium } = require('playwright');
const jl = require('./espelhar-jogo.cjs');

const TELAS = ['scr-login', 'scr-test', 'scr-result', 'scr-starters'];
const MENU = '<section id="scr-menu" class="scr hidden"><div class="box"><h2>Menu</h2><p id="menu-partner"></p></div></section>';
// script da página (Sobrevida): telas, instrumentação do teste e a regra reescrita
const SCRIPT = "const $=id=>document.getElementById(id);\nconst show=id=>{for(const s of document.querySelectorAll('.scr'))s.classList.add('hidden');$(id).classList.remove('hidden');};\nlet idx=0,scores={},result=null,picked=null;\nwindow.__log=[];\nfunction personalityResult(sc){const trait=Object.keys(sc).sort((a,b)=>sc[b]-sc[a])[0];let best=[],top=-1;for(const s of ST){const v=2*(sc[s.traits[0]]||0)+(sc[s.traits[1]]||0);if(v>top){top=v;best=[s]}else if(v===top)best.push(s)}window.__tie=best.map(s=>s.dex);return{trait,dex:best[Math.floor(Math.random()*best.length)].dex}}\nfunction start(){idx=0;scores={};result=null;show('scr-test');render()}\nfunction render(){const q=Q[idx];$('test-bar').style.width=(idx/Q.length*100)+'%';$('test-count').textContent=`${idx+1} / ${Q.length}`;$('test-q').textContent=q.q;const box=$('test-a');box.innerHTML='';(location.hash.includes('shuffle')?q.a.slice().reverse():q.a).forEach(a=>{const b=document.createElement('button');b.className='answer';b.textContent=a.t;b.onclick=()=>answer(a);box.appendChild(b)})}\nfunction answer(a){__log.push(a.t);for(const k in a.p)scores[k]=(scores[k]||0)+a.p[k];idx++;if(idx<Q.length)render();else showResult()}\nfunction showResult(){result=personalityResult(scores);const m=ST.find(s=>s.dex===result.dex);$('res-trait').textContent=result.trait;$('res-name').textContent=m.name;show('scr-result')}\nfunction openStarters(){picked=null;$('starter-ok').disabled=true;const g=$('starter-grid');g.innerHTML='';for(const s of ST){const c=document.createElement('div');c.className='cell'+(result&&s.dex===result.dex?' on':'');const cv=document.createElement('canvas');cv.width=92;cv.height=80;c.appendChild(cv);c.insertAdjacentHTML('beforeend','<b>'+s.name+'</b>');c.onclick=()=>{g.querySelectorAll('.cell').forEach(x=>x.classList.remove('on'));c.classList.add('on');picked=s.dex;$('starter-ok').disabled=false};if(result&&s.dex===result.dex){picked=s.dex;$('starter-ok').disabled=false}g.appendChild(c)}show('scr-starters')}\nfunction choose(dex){window.__chosen=dex;window.__via=$('scr-result').classList.contains('hidden')?'grade':'teste';$('menu-partner').textContent='partner '+dex;show('scr-menu')}\n$('res-ok').onclick=()=>choose(result.dex);$('res-other').onclick=openStarters;$('starter-back').onclick=()=>show('scr-result');$('starter-ok').onclick=()=>{if(picked)choose(picked)};\n$('btn-guest').onclick=start;\nfor(const t of document.querySelectorAll('#scr-login .tab'))t.onclick=()=>{document.querySelectorAll('#scr-login .tab').forEach(x=>x.classList.toggle('on',x===t));$('btn-auth').textContent=t.textContent};\n$('login-form').onsubmit=e=>{e.preventDefault();start()};\nshow('scr-login');\n";

async function lerDoJogo(GAME) {
  const b = await chromium.launch({ args: ['--mute-audio'] });
  try {
    const ctx = await b.newContext({ viewport: { width: 1366, height: 768 }, locale: 'es-ES' });
    await jl.servirJogo(ctx, GAME, { espelhar: process.env.ESPELHAR === '1' });
    const p = await ctx.newPage();
    p.on('pageerror', () => {});
    await p.addInitScript(jl.nsInit());
    await p.goto('https://pokesurvivor.com/');
    await p.waitForFunction(() => window.__NSRAW && window.__NS && window.__NS.DEX_BY, null, { timeout: 20000 }).catch(() => {});
    return await p.evaluate((regra) => {
      const R = window.__NSRAW, N = window.__NS;
      if (!R || !N || !N.DEX_BY) return { erro: 'o objeto do jogo não apareceu (mapa)' };
      const ks = Object.keys(R), val = (k) => { try { return R[k]; } catch (_) { return undefined; } };
      // pela forma: 8 perguntas {q, a:[{t, p}]} e os iniciais {dex, start, traits:[a, b]}
      const quiz = ks.map(val).filter((v) => Array.isArray(v) && v.length >= 4 && v.every((x) => x && typeof x.q === 'string' && Array.isArray(x.a) && x.a.every((y) => y && typeof y.t === 'string' && y.p && typeof y.p === 'object')));
      const ini = ks.filter((k) => { const v = val(k); return Array.isArray(v) && v.length >= 10 && v.every((x) => x && typeof x.dex === 'number' && Array.isArray(x.traits) && x.traits.length === 2); });
      if (quiz.length !== 1) return { erro: `perguntas do teste: ${quiz.length} candidatos (esperado 1)` };
      if (ini.length !== 1) return { erro: `iniciais com traços: ${ini.length} candidatos (esperado 1)` };
      const Q = quiz[0].map((x) => ({ q: x.q, a: x.a.map((y) => ({ t: y.t, p: { ...y.p } })) }));
      const ST = val(ini[0]).map((x) => ({ dex: x.dex, name: (N.DEX_BY[x.dex] || {}).name || String(x.dex), traits: x.traits.slice() }));
      // a regra do jogo: a função solta que lê os traços dos iniciais (só lê; o sorteio de empate usa U.pick)
      const fs_ = ks.filter((k) => { const v = val(k); if (typeof v !== 'function' || v.length !== 1) return false; try { const s = Function.prototype.toString.call(v); return s.includes(ini[0]) && /traits/.test(s) && /trait/.test(s); } catch (_) { return false; } });
      if (fs_.length !== 1) return { erro: `regra do teste no jogo: ${fs_.length} candidatos (esperado 1)` };
      const doJogo = val(fs_[0]);
      const nossa = new Function('ST', regra + '; return personalityResult;')(ST);
      // confere a regra reescrita contra a do jogo em 400 respostas sorteadas (traço igual; o Pokémon do jogo está no empate)
      const tracos = [...new Set(ST.flatMap((s) => s.traits).concat(Q.flatMap((q) => q.a.flatMap((a) => Object.keys(a.p)))))];
      for (let i = 0; i < 400; i++) {
        const sc = {}; for (const t of tracos) if (Math.random() < 0.6) sc[t] = Math.floor(Math.random() * 7);
        if (!Object.keys(sc).length) sc[tracos[0]] = 1;
        let g; try { g = doJogo({ ...sc }); } catch (e) { return { erro: 'a regra do jogo falhou: ' + e.message }; }
        const n = nossa({ ...sc });
        if (!g || g.trait !== n.trait || !window.__tie.includes(g.dex)) return { erro: `a regra reescrita difere da do jogo: ${JSON.stringify(sc)} → jogo ${JSON.stringify(g)}, nossa ${JSON.stringify(n)} empate ${JSON.stringify(window.__tie)}` };
      }
      return { Q, ST };
    }, regraDoScript());
  } finally { await b.close(); }
}

// a regra reescrita (a mesma função que vai na página), para conferir contra a do jogo
function regraDoScript() {
  const i = SCRIPT.indexOf('function personalityResult'), j = SCRIPT.indexOf('\nfunction start');
  return 'window.__tie=[];' + SCRIPT.slice(i, j);
}

function telasDoIndex(GAME) {
  const f = path.join(GAME, 'index.html');
  if (!fs.existsSync(f)) throw new Error('site-teste: falta ' + f + ' (rode tests/espelhar-jogo.cjs)');
  const html = fs.readFileSync(f, 'utf8');
  return TELAS.map((id) => {
    const a = html.search(new RegExp('<section\\b[^>]*\\bid="' + id + '"'));
    if (a < 0) throw new Error(`site-teste: o index.html do espelho não tem <section id="${id}">`);
    // fim da seção, contando <section> aninhadas
    let prof = 0, re = /<\/?section\b[^>]*>/g; re.lastIndex = a;
    for (let m; (m = re.exec(html));) { prof += m[0][1] === '/' ? -1 : 1; if (prof === 0) return html.slice(a, re.lastIndex); }
    throw new Error(`site-teste: <section id="${id}"> sem fim no index.html do espelho`);
  });
}

async function gerarSite(GAME = jl.PADRAO) {
  const telas = telasDoIndex(GAME);
  const d = await lerDoJogo(GAME);
  if (!d || d.erro) throw new Error('site-teste: ' + (d ? d.erro : 'sem resposta do jogo'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sv-site-'));
  process.on('exit', () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (_) {} });   // REGRA 13
  const pagina = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>PokéSurvivor (página de teste gerada)</title>\n'
    + '<link rel="stylesheet" href="css/style.css"><style>body{background:#0d1a3a} #game{background:radial-gradient(circle at 40% 30%,#3a6b3a,#1d3b22 60%,#0b1a10)}</style></head>\n'
    + '<body><canvas id="game"></canvas>\n' + telas.join('\n') + '\n' + MENU + '\n<script>\n'
    + 'const Q=' + JSON.stringify(d.Q) + ';\nconst ST=' + JSON.stringify(d.ST) + ';\n' + SCRIPT + '</script></body></html>\n';
  fs.writeFileSync(path.join(dir, 'index.html'), pagina);
  return { dir, perguntas: d.Q.length, iniciais: d.ST.length };
}

module.exports = { gerarSite };
