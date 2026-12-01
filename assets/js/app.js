/* Despacho — protótipo navegável */
(function () {
  const { icon, toast, hydrate } = window.DP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
  const num = (v) => v.toLocaleString('pt-BR');

  /* ---------------- Dados ---------------- */
  const MOTORISTAS = {
    JS: { nome: 'João Silva', veiculo: 'Van 07 (Fiorino)' }, AL: { nome: 'Ana Lima', veiculo: 'Van 03 (Kangoo)' },
    RC: { nome: 'Rafael Costa', veiculo: 'Van 11 (Fiorino)' }, PM: { nome: 'Paula Mendes', veiculo: 'Moto 05' },
    DA: { nome: 'Diego Alves', veiculo: 'Van 09 (Kangoo)' }, LT: { nome: 'Luana Torres', veiculo: 'Caminhão 2 (VUC)' },
  };
  const STATUS = { rota: 'Em rota', atrasada: 'Atrasada', entregue: 'Entregue', pendente: 'Pendente', coletada: 'Coletada', cancelada: 'Cancelada' };
  const ZONA = { Pinheiros: 'oeste', 'Vila Madalena': 'oeste', Lapa: 'oeste', Perdizes: 'oeste', Jardins: 'centro', 'Bela Vista': 'centro', Moema: 'sul', 'Vila Mariana': 'sul', Mooca: 'leste', Tatuapé: 'leste', Santana: 'norte' };
  const E = [
    ['RM-2048-77', 'Padaria Flor de Lis', 'Rua Cardeal Arcoverde, 1200', 'Pinheiros', 'JS', 'rota', '14:00–16:00', 32.9, '3 caixas · 6,1 kg', '(11) 9 8123-4410'],
    ['RM-2051-03', 'Ótica Visão Clara', 'Av. Rebouças, 3970', 'Pinheiros', 'AL', 'atrasada', '11:00–13:00', 18.5, '2 caixas · 3,4 kg', '(11) 9 8765-4321'],
    ['RM-2049-12', 'Farmácia Bem Viver', 'Rua Augusta, 2203', 'Jardins', 'RC', 'entregue', '09:00–11:00', 24.0, '1 caixa · 1,2 kg', '(11) 9 7001-2290'],
    ['RM-2052-88', 'Mercadinho São Jorge', 'Rua Teodoro Sampaio, 744', 'Pinheiros', 'JS', 'rota', '14:00–16:00', 41.2, '6 caixas · 18 kg', '(11) 9 9310-7788'],
    ['RM-2053-41', 'Livraria Página Um', 'Rua Fradique Coutinho, 380', 'Vila Madalena', 'PM', 'pendente', '16:00–18:00', 15.9, '1 pacote · 0,8 kg', '(11) 9 8002-1144'],
    ['RM-2047-09', 'Ateliê Ponto Cruz', 'Rua Harmonia, 120', 'Vila Madalena', 'DA', 'coletada', '15:00–17:00', 22.3, '2 caixas · 2,9 kg', '(11) 9 7450-3321'],
    ['RM-2054-17', 'Pet Shop Amigo Fiel', 'Rua Mourato Coelho, 1010', 'Pinheiros', 'PM', 'pendente', '16:00–18:00', 27.4, '4 caixas · 12 kg', '(11) 9 9123-0098'],
    ['RM-2046-55', 'Café do Largo', 'Largo da Batata, 45', 'Pinheiros', 'RC', 'entregue', '08:00–10:00', 12.0, '1 caixa · 2,0 kg', '(11) 9 8211-6620'],
    ['RM-2055-30', 'Studio Yoga Leve', 'Rua Wisard, 298', 'Vila Madalena', 'DA', 'cancelada', '', 0, '1 pacote · 0,5 kg', '(11) 9 9555-1203'],
    ['RM-2050-64', 'Floricultura Jardim', 'Rua dos Pinheiros, 1501', 'Pinheiros', 'AL', 'atrasada', '11:00–13:00', 36.8, '3 caixas · 4,6 kg', '(11) 9 8340-7712'],
    ['RM-2056-02', 'Empório Lapa', 'Rua Doze de Outubro, 210', 'Lapa', 'LT', 'rota', '13:00–15:00', 58.0, '9 caixas · 41 kg', '(11) 9 9002-4471'],
    ['RM-2057-19', 'Doceria Perdizes', 'Rua Cardoso de Almeida, 860', 'Perdizes', 'LT', 'pendente', '15:00–17:00', 21.5, '2 caixas · 3,0 kg', '(11) 9 7311-0880'],
    ['RM-2058-44', 'Bike Center Moema', 'Av. Ibirapuera, 2120', 'Moema', 'RC', 'rota', '13:00–15:00', 44.9, '1 volume · 14 kg', '(11) 9 9887-2201'],
    ['RM-2059-73', 'Papelaria Mooca', 'Rua da Mooca, 2550', 'Mooca', 'DA', 'atrasada', '10:00–12:00', 19.9, '3 pacotes · 2,2 kg', '(11) 9 8890-1312'],
    ['RM-2060-28', 'Clínica Santana', 'Rua Voluntários da Pátria, 3100', 'Santana', 'PM', 'entregue', '09:00–11:00', 29.0, '2 caixas · 5,5 kg', '(11) 9 7012-9934'],
    ['RM-2061-90', 'Adega Bela Vista', 'Rua Treze de Maio, 740', 'Bela Vista', 'JS', 'pendente', '17:00–19:00', 33.4, '4 caixas · 16 kg', '(11) 9 9654-0021'],
    ['RM-2062-15', 'Brechó Vila Mariana', 'Rua Domingos de Morais, 1800', 'Vila Mariana', 'AL', 'coletada', '15:00–17:00', 17.8, '2 pacotes · 1,6 kg', '(11) 9 8123-7765'],
    ['RM-2063-37', 'Hortifruti Tatuapé', 'Rua Tuiuti, 1430', 'Tatuapé', 'LT', 'entregue', '08:00–10:00', 39.0, '7 caixas · 28 kg', '(11) 9 9440-1188'],
  ].map(([cod, cli, end, bairro, mot, st, jan, val, vol, tel]) => ({ cod, cli, end, bairro, mot, st, jan, val, vol, tel }));
  const TOTAIS = { todas: 1284, rota: 412, pendente: 96, atrasada: 37, entregue: 739 };

  const PERIODOS = {
    hoje: { sub: 'atualizado há 1 min', k: [['Entregas', '1.284', '+8,2%', 'bom', 'vs. terça passada'], ['No prazo', '94,1%', '+1,2 p.p.', 'bom', 'meta: 95%'], ['Atrasadas', '37', '+12', 'ruim', 'vs. ontem'], ['Custo por entrega', 'R$ 6,84', '−0,3%', 'neutro', 'vs. média 30 dias']] },
    '7d': { sub: '8 a 14 de outubro', k: [['Entregas', '8.912', '+5,4%', 'bom', 'vs. 7 dias antes'], ['No prazo', '93,6%', '+0,8 p.p.', 'bom', 'meta: 95%'], ['Atrasadas', '214', '−18', 'bom', 'vs. 7 dias antes'], ['Custo por entrega', 'R$ 6,91', '−1,1%', 'bom', 'vs. 7 dias antes']] },
    '30d': { sub: '15 de setembro a 14 de outubro', k: [['Entregas', '37.540', '+3,1%', 'bom', 'vs. 30 dias antes'], ['No prazo', '94,1%', '+1,2 p.p.', 'bom', 'meta: 95%'], ['Atrasadas', '812', '−46', 'bom', 'vs. 30 dias antes'], ['Custo por entrega', 'R$ 6,95', '+0,4%', 'ruim', 'vs. 30 dias antes']] },
    tri: { sub: 'julho a outubro', k: [['Entregas', '108.233', '+9,7%', 'bom', 'vs. trimestre anterior'], ['No prazo', '93,2%', '+2,0 p.p.', 'bom', 'meta: 95%'], ['Atrasadas', '2.604', '−310', 'bom', 'vs. trimestre anterior'], ['Custo por entrega', 'R$ 7,02', '−2,3%', 'bom', 'vs. trimestre anterior']] },
  };
  const SPARK = [[4, 5, 4, 6, 6, 7, 7, 8], [5, 5, 4, 6, 5, 7, 7, 8], [6, 6, 6, 5, 5, 4, 4, 3], [5, 5, 5, 5, 5, 5, 5, 5]];
  const HORAS = ['07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'];
  const FEITAS = [38, 82, 114, 131, 118, 104, 61, 0, 0, 0, 0, 0, 0];
  const PREVISTAS = [40, 85, 120, 140, 130, 110, 95, 105, 125, 135, 110, 70, 30];
  const FROTA = [['Van 07 · Fiorino', 98], ['Van 03 · Kangoo', 91], ['Caminhão 2 · VUC', 86], ['Van 11 · Fiorino', 72], ['Moto 05', 64], ['Van 09 · Kangoo', 41]];
  const REGIOES = [['Zona Oeste', 12], ['Centro', 9], ['Zona Sul', 7], ['Zona Norte', 5], ['Zona Leste', 4]];
  const EVENTOS = [['erro', 'alerta', 'RM-2051-03 · tentativa sem sucesso (cliente ausente)', '13:52'], ['ok', 'sucesso', 'Van 11 concluiu a rota Pinheiros · 9 de 9 paradas', '13:47'], ['info', 'rota', 'Rota Zona Sul reotimizada · −18 km', '13:40'], ['', 'caixa', '248 pedidos importados da loja online', '13:31']];
  const MOTIVOS = [['Cliente ausente', 38, 'var(--dp-viz-1)'], ['Trânsito', 27, 'var(--dp-viz-2)'], ['Endereço incorreto', 18, 'var(--dp-viz-3)'], ['Avaria ou extravio', 9, 'var(--dp-viz-4)'], ['Outros', 8, 'var(--dp-viz-6)']];
  const DESEMPENHO = [['RC', 412, 98.1, 4.9], ['PM', 388, 96.4, 4.8], ['JS', 405, 94.6, 4.7], ['DA', 351, 92.3, 4.6], ['AL', 366, 89.7, 4.5]];

  /* ---------------- Estado ---------------- */
  const S = { vista: 'painel', periodo: 'hoje', periodoRel: '30d', aviso: true, aba: 'todas', busca: '', status: 'todos', motorista: 'todos', regiao: 'oeste', ordem: ['jan', 1], sel: new Set(), aberta: null };

  /* ---------------- Utilidades ---------------- */
  const selo = (st) => `<span class="dp-selo dp-selo--${st === 'coletada' ? 'neutro' : st}">${STATUS[st]}</span>`;
  const spark = (v, tipo) => { const max = Math.max(...v), min = Math.min(...v); const pts = v.map((y, i) => `${(i / (v.length - 1)) * 100},${28 - ((y - min) / (max - min || 1)) * 24}`).join(' '); return `<svg class="dp-spark dp-spark--${tipo}" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>`; };
  const deltaIc = (t, v) => (t === 'neutro' ? 'chevron-direita' : v.startsWith('−') ? 'tendencia-baixa' : 'tendencia-alta');

  /* ---------------- Dica flutuante ---------------- */
  const dica = document.createElement('div'); dica.className = 'dp-dica'; dica.style.cssText = 'position:fixed;z-index:95;pointer-events:none;opacity:0;transition:opacity 120ms'; document.body.appendChild(dica);
  function mostrarDica(el, html) { dica.innerHTML = html; dica.style.opacity = 1; const r = el.getBoundingClientRect(); const w = dica.offsetWidth, h = dica.offsetHeight; let y = r.top - h - 8; if (y < 8) y = r.bottom + 8; dica.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px'; dica.style.top = y + 'px'; }
  const esconderDica = () => { dica.style.opacity = 0; };
  document.addEventListener('pointerover', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrarDica(el, el.dataset.dica) : esconderDica(); });
  document.addEventListener('focusin', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrarDica(el, el.dataset.dica) : esconderDica(); });
  addEventListener('scroll', esconderDica, { passive: true, capture: true });

  /* ---------------- Popover (menus) ---------------- */
  const pop = $('#popover'); let popDono = null;
  function abrirPop(dono, html, aoEscolher) {
    if (popDono === dono) { fecharPop(); return; }
    pop.innerHTML = `<div class="dp-menu" role="menu">${html}</div>`; pop.hidden = false; popDono = dono; dono.setAttribute('aria-expanded', 'true');
    const r = dono.getBoundingClientRect(); const w = pop.offsetWidth, h = pop.offsetHeight;
    let x = r.right - w; if (x < 8) x = r.left; let y = r.bottom + 4; if (y + h > innerHeight - 8) y = r.top - h - 4;
    pop.style.left = Math.max(8, x) + 'px'; pop.style.top = Math.max(8, y) + 'px';
    pop.onclick = (e) => { const b = e.target.closest('button[data-v]'); if (!b) return; const v = b.dataset.v; fecharPop(); aoEscolher(v); };
    const itens = $$('button', pop); itens[0] && itens[0].focus();
    pop.onkeydown = (e) => { const i = itens.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); itens[(i + 1) % itens.length].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); itens[(i - 1 + itens.length) % itens.length].focus(); } };
  }
  function fecharPop(devolver = true) { if (!popDono) return; pop.hidden = true; popDono.setAttribute('aria-expanded', 'false'); if (devolver) popDono.focus(); popDono = null; }
  document.addEventListener('pointerdown', (e) => { if (popDono && !pop.contains(e.target) && !popDono.contains(e.target)) fecharPop(false); });
  const itemMenu = (v, ic, t, cls = '') => `<button type="button" role="menuitem" data-v="${v}" class="${cls}">${icon(ic, 16)}${esc(t)}</button>`;
  const menuMotoristas = (excluir) => Object.entries(MOTORISTAS).filter(([k]) => k !== excluir).map(([k, m]) => itemMenu(k, 'usuarios', `${m.nome} · ${m.veiculo.split(' (')[0]}`)).join('');
  const JANELAS = ['14:00–16:00', '16:00–18:00', '18:00–20:00', 'Amanhã, 09:00–11:00'];
  const menuJanelas = () => JANELAS.map((j) => itemMenu(j, 'calendario', j)).join('');

  /* ---------------- Rotas ---------------- */
  const NOMES = { painel: ['Operação', 'Painel'], entregas: ['Operação', 'Entregas'], rotas: ['Operação', 'Rotas'], frota: ['Operação', 'Frota'], motoristas: ['Operação', 'Motoristas'], armazens: ['Operação', 'Armazéns'], relatorios: ['Análise', 'Relatórios'], configuracoes: ['Conta', 'Configurações'] };
  function rota() {
    const [v, cod] = (location.hash.slice(1) || 'painel').split('/');
    const vista = NOMES[v] ? v : 'painel';
    S.vista = vista;
    $$('.dp-item[data-vista]').forEach((a) => (a.dataset.vista === vista ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const [n1, n2] = NOMES[vista];
    $('#trilha').lastElementChild.textContent = n2; $('#trilha').firstElementChild.textContent = n1;
    document.title = `${n2} · Despacho`;
    $$('.vista').forEach((s) => (s.hidden = true));
    const alvo = ['painel', 'entregas', 'relatorios'].includes(vista) ? vista : 'fora';
    $('#v-' + alvo).hidden = false;
    ({ painel: renderPainel, entregas: renderEntregas, relatorios: renderRelatorios, fora: renderFora })[alvo]();
    $('#app').classList.remove('menu-aberto'); $('#abrir-menu').setAttribute('aria-expanded', 'false');
    if (vista === 'entregas' && cod) abrirGaveta(cod, false); else if (!$('#gaveta').hidden) fecharGaveta(false);
  }
  addEventListener('hashchange', rota);
  const ir = (h) => { if (location.hash === '#' + h) rota(); else location.hash = h; };

  /* ---------------- Painel ---------------- */
  function renderPainel() {
    const P = PERIODOS[S.periodo];
    const max = 150;
    $('#v-painel').innerHTML = `
      <div style="display:grid;gap:24px">
      <header class="cab-pagina"><div><h1 id="t-painel">Bom dia, Marina</h1><p>Terça, 14 de outubro · ${P.sub}</p></div>
        <div class="cab-pagina__acoes"><div class="dp-segmento" role="radiogroup" aria-label="Período">${[['hoje', 'Hoje'], ['7d', '7 dias'], ['30d', '30 dias'], ['tri', 'Trimestre']].map(([k, t]) => `<button type="button" role="radio" aria-checked="${S.periodo === k}" data-periodo="${k}">${t}</button>`).join('')}</div>
        <button class="dp-btn dp-btn--secundario" type="button" data-acao="exportar-painel">${icon('download')}Exportar</button></div></header>
      ${S.aviso ? `<div class="dp-aviso dp-aviso--atencao" role="status">${icon('alerta')}<b>3 motoristas sem rota</b><button class="dp-icon-btn dp-aviso__fechar" type="button" aria-label="Dispensar aviso" data-acao="fechar-aviso">${icon('fechar', 16)}</button><p style="grid-column:2">Atribua as entregas antes das 9h para cumprir o prazo.</p><button class="dp-link" style="grid-column:2;justify-self:start" type="button" data-acao="ver-pendentes">Ver entregas pendentes</button></div>` : ''}
      <div class="kpis">${P.k.map(([r, v, d, t, c], i) => `<button type="button" class="dp-kpi" data-acao="kpi" data-i="${i}"><span class="dp-kpi__topo">${r}<span data-dica="${esc(['Entregas concluídas e em andamento no período.', 'Entregas feitas dentro da janela combinada.', 'Entregas fora da janela ou com tentativa sem sucesso.', 'Frete, combustível e motorista divididos pelas entregas.'][i])}" tabindex="0" aria-label="Sobre ${r}">${icon('info', 16)}</span></span><span class="dp-kpi__valor">${v}</span><span class="dp-kpi__delta"><span class="dp-delta dp-delta--${t}">${icon(deltaIc(t, d), 14)}${d}</span>${c}</span>${spark(SPARK[i], i === 2 ? (t === 'ruim' ? 'ruim' : 'bom') : i === 3 ? 'neutro' : 'bom')}</button>`).join('')}</div>
      <div class="grade-painel">
        <section class="dp-card" aria-labelledby="t-hora"><div class="dp-card__cab"><div><h2 id="t-hora">Entregas por hora</h2><p>Concluídas até agora e previstas para o resto do dia</p></div><div class="legenda"><span><i style="--c:var(--dp-viz-1)"></i>Concluídas</span><span><i style="--c:var(--dp-viz-6)"></i>Previstas</span></div></div>
          <div class="barras-hora"><div class="barras-hora__eixo" aria-hidden="true"><span>0</span><span>50</span><span>100</span><span>150</span></div>
          <div class="barras-hora__plano" role="img" aria-label="Entregas por hora: pico às 10h com 131 concluídas de 140 previstas.">${HORAS.map((h, i) => `<span class="hora" tabindex="0" data-dica="<b>${h}h</b>${FEITAS[i] ? `${FEITAS[i]} concluídas de ${PREVISTAS[i]} previstas` : `${PREVISTAS[i]} previstas`}"><i style="height:${(PREVISTAS[i] / max) * 100}%"></i>${FEITAS[i] ? `<i class="feita" style="height:${(FEITAS[i] / max) * 100}%"></i>` : ''}<span>${h}</span></span>`).join('')}</div></div></section>
        <section class="dp-card" aria-labelledby="t-frota"><div class="dp-card__cab"><div><h2 id="t-frota">Ocupação da frota</h2><p>23 veículos em rota agora</p></div></div>
          <div style="display:grid;gap:16px">${FROTA.map(([n, v]) => `<div class="dp-capacidade"><div class="dp-capacidade__topo"><span>${n}</span><b>${v}%</b></div><div class="dp-trilha ${v >= 95 ? 'is-cheia' : ''}" role="meter" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-label="${n}"><i style="--v:${v}%"></i></div></div>`).join('')}</div></section>
      </div>
      <div class="grade-meio">
        <section class="dp-card" aria-labelledby="t-regiao"><div class="dp-card__cab"><div><h2 id="t-regiao">Atrasos por região</h2><p>Hoje, 37 no total</p></div></div>
          <dl class="lista-barras">${REGIOES.map(([r, v], i) => `<dt>${r}</dt><dd><div class="dp-trilha ${i ? 'is-neutra' : 'is-cheia'}" tabindex="0" data-dica="<b>${r}</b>${v} atrasos"><i style="--v:${(v / 12) * 100}%"></i></div><b>${v}</b></dd>`).join('')}</dl></section>
        <section class="dp-card" aria-labelledby="t-eventos"><div class="dp-card__cab"><div><h2 id="t-eventos">Eventos recentes</h2><p>Tempo real</p></div><button class="dp-link" type="button" data-acao="ver-entregas">Ver todos</button></div>
          <ul class="eventos">${EVENTOS.map(([t, ic, txt, h]) => `<li><span class="ic ${t ? 'ic--' + t : ''}">${icon(ic)}</span><span>${esc(txt)}</span><time>${h}</time></li>`).join('')}</ul></section>
      </div></div>`;
  }

  /* ---------------- Entregas ---------------- */
  function filtradas() {
    let l = E.filter((e) => (S.aba === 'todas' || e.st === S.aba) && (S.status === 'todos' || e.st === S.status) && (S.motorista === 'todos' || e.mot === S.motorista) && (!S.regiao || ZONA[e.bairro] === S.regiao));
    if (S.busca) { const q = S.busca.toLowerCase(); l = l.filter((e) => [e.cod, e.cli, MOTORISTAS[e.mot].nome, e.bairro].join(' ').toLowerCase().includes(q)); }
    const [k, d] = S.ordem;
    return l.sort((a, b) => (k === 'val' ? a.val - b.val : String(a[k] || 'zz').localeCompare(String(b[k] || 'zz'), 'pt-BR')) * d);
  }
  function renderEntregas() {
    const v = $('#v-entregas');
    if (!v.dataset.ok) {
      v.innerHTML = `<div style="display:grid;gap:16px">
        <header class="cab-pagina"><div><h1 id="t-entregas">Entregas</h1><p>Terça, 14 de outubro · 1.284 entregas em 23 rotas</p></div>
          <div class="cab-pagina__acoes"><button class="dp-btn dp-btn--secundario" type="button" data-acao="importar">${icon('arquivo')}Importar planilha</button><button class="dp-btn" type="button" data-acao="nova">${icon('mais')}Nova entrega</button></div></header>
        <div class="dp-abas" role="tablist" aria-label="Status">${[['todas', 'Todas'], ['rota', 'Em rota'], ['pendente', 'Pendentes'], ['atrasada', 'Atrasadas'], ['entregue', 'Entregues']].map(([k, t]) => `<button class="dp-aba" type="button" role="tab" data-aba="${k}" aria-selected="false">${t}<b>${num(TOTAIS[k])}</b></button>`).join('')}</div>
        <div class="filtros" id="filtros">
          <label class="dp-entrada">${icon('busca', 16)}<span class="sr">Buscar entregas</span><input id="busca-entregas" type="search" placeholder="Pedido, cliente ou motorista" autocomplete="off"></label>
          <label class="dp-entrada dp-entrada--sel"><span class="dp-entrada__rotulo">Status:</span><select id="f-status"><option value="todos">Todos</option>${Object.entries(STATUS).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>${icon('chevron-baixo', 16)}</label>
          <label class="dp-entrada dp-entrada--sel"><span class="dp-entrada__rotulo">Motorista:</span><select id="f-mot"><option value="todos">Todos</option>${Object.entries(MOTORISTAS).map(([k, m]) => `<option value="${k}">${m.nome}</option>`).join('')}</select>${icon('chevron-baixo', 16)}</label>
          <span id="chip-regiao"></span>
          <button class="dp-btn dp-btn--fantasma" type="button" data-acao="limpar">Limpar</button>
          <div class="filtros__fim"><button class="dp-icon-btn" type="button" aria-label="Escolher colunas" data-dica="Colunas" data-acao="em-breve">${icon('colunas')}</button></div>
        </div>
        <div class="acoes-massa" id="acoes-massa" hidden role="region" aria-label="Ações em massa">
          <b id="n-sel" aria-live="polite"></b>
          <button class="dp-btn dp-btn--fantasma" type="button" data-acao="massa-reatribuir" aria-haspopup="true" aria-expanded="false">${icon('usuarios')}Reatribuir</button>
          <button class="dp-btn dp-btn--fantasma" type="button" data-acao="massa-reagendar" aria-haspopup="true" aria-expanded="false">${icon('calendario')}Reagendar</button>
          <button class="dp-btn dp-btn--fantasma" type="button" data-acao="massa-exportar">${icon('download')}Exportar</button>
          <button class="dp-btn dp-btn--perigo" type="button" data-acao="massa-cancelar">${icon('lixeira')}Cancelar entregas</button>
          <button class="dp-icon-btn" style="color:inherit" type="button" aria-label="Limpar seleção" data-acao="limpar-sel">${icon('fechar')}</button>
        </div>
        <div class="dp-tabela-caixa"><div class="dp-tabela-rolagem"><table class="dp-tabela"><caption class="sr">Entregas</caption>
          <thead><tr><th class="col-check"><span class="dp-check"><input type="checkbox" id="sel-todas" aria-label="Selecionar todas"><i>${icon('check', 12)}</i></span></th>
          ${[['cod', 'Código'], ['cli', 'Cliente'], ['mot', 'Motorista'], ['st', 'Status'], ['jan', 'Janela'], ['val', 'Valor']].map(([k, t]) => `<th data-col="${k}" ${k === 'val' ? 'style="text-align:right"' : ''}><button type="button" data-ordem="${k}">${t}<span class="seta"></span></button></th>`).join('')}<th class="col-acao"><span class="sr">Ações</span></th></tr></thead>
          <tbody id="linhas"></tbody></table></div>
          <div class="dp-paginacao"><span id="mostrando"></span><div class="dp-paginacao__nums"><button type="button" aria-label="Página anterior" disabled>${icon('chevron-esquerda', 16)}</button><button type="button" aria-current="page">1</button><button type="button" data-acao="em-breve">2</button><button type="button" data-acao="em-breve">3</button><span>…</span><button type="button" data-acao="em-breve">52</button><button type="button" aria-label="Próxima página" data-acao="em-breve">${icon('chevron-direita', 16)}</button></div></div>
        </div></div>`;
      v.dataset.ok = '1';
      $('#busca-entregas').addEventListener('input', (e) => { S.busca = e.target.value; linhas(); });
      $('#f-status').addEventListener('change', (e) => { S.status = e.target.value; linhas(); });
      $('#f-mot').addEventListener('change', (e) => { S.motorista = e.target.value; linhas(); });
      $('#sel-todas').addEventListener('change', (e) => { filtradas().forEach((x) => (e.target.checked ? S.sel.add(x.cod) : S.sel.delete(x.cod))); linhas(); });
    }
    $('#busca-entregas').value = S.busca; $('#f-status').value = S.status; $('#f-mot').value = S.motorista;
    linhas();
  }
  function linhas() {
    $$('.dp-aba', $('#v-entregas')).forEach((b) => b.setAttribute('aria-selected', String(b.dataset.aba === S.aba)));
    $('#chip-regiao').innerHTML = S.regiao ? `<button class="dp-chip" type="button" aria-pressed="true" data-acao="tirar-regiao" aria-label="Tirar filtro Região: Zona Oeste">Região: Zona Oeste${icon('fechar', 14)}</button>` : `<button class="dp-chip" type="button" aria-pressed="false" data-acao="por-regiao">${icon('filtro', 14)}Região</button>`;
    const l = filtradas();
    $$('th[data-col]').forEach((th) => { const k = th.dataset.col; const on = S.ordem[0] === k; on ? th.setAttribute('aria-sort', S.ordem[1] > 0 ? 'ascending' : 'descending') : th.removeAttribute('aria-sort'); th.querySelector('.seta').innerHTML = icon(on ? (S.ordem[1] > 0 ? 'chevron-cima' : 'chevron-baixo') : 'ordenar', 14); });
    $('#linhas').innerHTML = l.length ? l.map((e) => { const m = MOTORISTAS[e.mot]; const sel = S.sel.has(e.cod); return `<tr data-cod="${e.cod}" class="${sel ? 'is-selecionada' : ''}">
      <td class="col-check"><span class="dp-check"><input type="checkbox" ${sel ? 'checked' : ''} aria-label="Selecionar ${e.cod}" data-sel="${e.cod}"><i>${icon('check', 12)}</i></span></td>
      <td class="mono">${e.cod}</td><td><button class="dp-link" style="text-decoration:none;font-weight:400;text-align:left" type="button" data-abrir="${e.cod}">${esc(e.cli)}</button><span class="sub">${esc(e.end)} · ${esc(e.bairro)}</span></td>
      <td><span class="dp-pessoa"><span class="dp-avatar dp-avatar--p">${e.mot}</span>${m.nome}</span></td><td>${selo(e.st)}</td>
      <td class="mono ${e.st === 'atrasada' ? 'atraso' : ''}" style="font-weight:400;font-size:12px">${e.jan || '—'}</td><td class="num">${brl(e.val)}</td>
      <td class="col-acao"><button class="dp-icon-btn" type="button" aria-label="Ações de ${e.cod}" aria-haspopup="true" aria-expanded="false" data-menu-linha="${e.cod}">${icon('mais-opcoes')}</button></td></tr>`; }).join('')
      : `<tr><td colspan="8" style="cursor:default"><div class="dp-vazio"><span class="dp-vazio__icone">${icon('busca')}</span><b>Nenhuma entrega encontrada</b><p>Mude a busca ou os filtros.</p><button class="dp-btn dp-btn--secundario" type="button" data-acao="limpar">Limpar filtros</button></div></td></tr>`;
    const tot = S.aba === 'todas' && !S.busca && S.status === 'todos' && S.motorista === 'todos' && !S.regiao ? TOTAIS.todas : l.length;
    $('#mostrando').textContent = l.length ? `Mostrando 1–${l.length} de ${num(tot)}` : '';
    const n = S.sel.size; $('#acoes-massa').hidden = !n; $('#filtros').hidden = !!n;
    $('#n-sel').textContent = n === 1 ? '1 entrega selecionada' : `${n} entregas selecionadas`;
    const todas = $('#sel-todas'); const vis = l.filter((x) => S.sel.has(x.cod)).length; todas.checked = l.length > 0 && vis === l.length; todas.indeterminate = vis > 0 && vis < l.length;
    $('#cont-entregas').textContent = E.filter((x) => x.st === 'pendente' || x.st === 'atrasada').length;
  }

  /* ---------------- Mudanças com desfazer ---------------- */
  function mudar(cods, campo, valor, msg) {
    const antes = cods.map((c) => { const e = E.find((x) => x.cod === c); return [e, { ...e }]; });
    antes.forEach(([e]) => { Object.assign(e, typeof campo === 'function' ? campo(e) : { [campo]: valor }); });
    atualizar();
    toast(msg, { acao: { rotulo: 'Desfazer', fn: () => { antes.forEach(([e, a]) => Object.assign(e, a)); atualizar(); toast('Alteração desfeita.', { tipo: 'info' }); } } });
  }
  function atualizar() { if (S.vista === 'entregas') linhas(); if (S.aberta) preencherGaveta(S.aberta); }

  /* ---------------- Gaveta ---------------- */
  let voltarFoco = null;
  function abrirGaveta(cod, mudarHash = true) {
    const e = E.find((x) => x.cod === cod); if (!e) return;
    if (mudarHash) { history.replaceState(null, '', '#entregas/' + cod); }
    voltarFoco = voltarFoco || document.activeElement;
    S.aberta = cod; preencherGaveta(cod);
    $('#gaveta').hidden = false; $('#veu').hidden = false; document.body.style.overflow = 'hidden';
    $('#g-fechar').focus();
  }
  function fecharGaveta(mudarHash = true) {
    if ($('#gaveta').hidden) return;
    $('#gaveta').hidden = true; $('#veu').hidden = true; document.body.style.overflow = ''; S.aberta = null; fecharPop(false);
    if (mudarHash) history.replaceState(null, '', '#entregas');
    if (voltarFoco && document.contains(voltarFoco)) voltarFoco.focus(); voltarFoco = null;
  }
  function preencherGaveta(cod) {
    const e = E.find((x) => x.cod === cod); const m = MOTORISTAS[e.mot];
    const hist = [['ok', 'Coletada no CD Barra Funda', 'Conferida por Ana P. · ' + e.vol.split(' · ')[0], '08:12']];
    if (['rota', 'atrasada', 'entregue'].includes(e.st)) hist.push(['ok', 'Saiu para entrega', 'Parada 6 de 11', '10:05']);
    if (e.st === 'atrasada') hist.push(['falha', 'Tentativa sem sucesso', 'Cliente ausente. Foto da fachada anexada.', '11:05'], ['futura', 'Nova tentativa', e.jan === '11:00–13:00' ? 'Marcada para 14:30' : 'Janela ' + e.jan, '']);
    if (e.st === 'entregue') hist.push(['ok', 'Entregue', 'Recebido por funcionário · assinatura digital', '10:41']);
    if (e.st === 'rota') hist.push(['futura', 'Entrega prevista', 'Janela ' + e.jan, '']);
    if (e.st === 'pendente' || e.st === 'coletada') hist.push(['futura', 'Aguardando rota', 'Janela ' + e.jan, '']);
    if (e.st === 'cancelada') hist.push(['falha', 'Cancelada', 'Pedido cancelado pela loja', '09:30']);
    const g = $('#gaveta');
    g.innerHTML = `<header class="gaveta__cab"><div class="gaveta__linha"><span class="mono">${e.cod}</span>${selo(e.st)}<div class="acoes"><button class="dp-icon-btn" type="button" aria-label="Abrir em nova aba" data-acao="em-breve" data-dica="Abrir em nova aba">${icon('abrir')}</button><button class="dp-icon-btn" type="button" aria-label="Mais ações" aria-haspopup="true" aria-expanded="false" data-menu-linha="${e.cod}">${icon('mais-opcoes')}</button><button class="dp-icon-btn" type="button" id="g-fechar" aria-label="Fechar detalhe" data-acao="fechar-gaveta">${icon('fechar')}</button></div></div>
      <h2 id="g-titulo">${esc(e.cli)}</h2><p>${esc(e.end)} · ${esc(e.bairro)} · São Paulo</p></header>
      <div class="gaveta__corpo">
        ${e.st === 'atrasada' ? `<div class="dp-aviso dp-aviso--erro" role="status">${icon('erro')}<b>52 min além da janela</b><p style="grid-column:2">Cliente ausente às 11:05. Nova tentativa marcada para 14:30.</p></div>` : ''}
        <dl class="ficha-dl"><dt>Janela</dt><dd class="mono">${e.jan || '—'}</dd><dt>Motorista</dt><dd>${m.nome} · ${m.veiculo}</dd><dt>Volumes</dt><dd>${e.vol}</dd><dt>Valor do frete</dt><dd class="mono">${brl(e.val)}</dd><dt>Contato</dt><dd class="mono">${e.tel}</dd></dl>
        ${['rota', 'atrasada'].includes(e.st) ? `<div class="mapa"><svg viewBox="0 0 432 184" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="rua" d="M0 150 L120 40 M60 0 L90 184 M0 70 L432 80 M0 120 L432 110 M170 0 L160 184 M290 0 L300 184 M380 0 L410 184"/><path class="trajeto" d="M70 150 L86 120 L172 116 L175 62 L300 74"/><circle cx="70" cy="150" r="6" fill="var(--dp-sinal-faixa)" stroke="var(--dp-bg-surface)" stroke-width="2"/><circle cx="300" cy="74" r="5" fill="var(--dp-status-danger-solid)" stroke="var(--dp-bg-surface)" stroke-width="2"/></svg><span class="mapa__selo">${m.veiculo.split(' (')[0]} a 2,1 km · chega 14:25</span></div>` : ''}
        <section><h3>Histórico</h3><ol class="dp-linha-tempo" style="margin-top:16px">${hist.map(([t, b, p, h]) => `<li class="dp-etapa ${t === 'ok' ? '' : 'dp-etapa--' + t}"><span class="dp-etapa__marca">${t === 'ok' ? icon('check', 14) : t === 'falha' ? icon('alerta', 14) : ''}</span><b>${b}</b><time>${h}</time><p>${esc(p)}</p></li>`).join('')}</ol></section>
      </div>
      <footer class="gaveta__rodape"><button class="dp-icon-btn" type="button" aria-label="Ligar para o cliente" data-dica="${e.tel}" data-acao="ligar">${icon('telefone')}</button><button class="dp-icon-btn" type="button" aria-label="Mandar mensagem ao motorista" data-dica="Mensagem ao motorista" data-acao="mensagem">${icon('mensagem')}</button>
        <button class="dp-btn dp-btn--secundario" type="button" data-acao="reagendar" data-cod="${e.cod}" aria-haspopup="true" aria-expanded="false" ${e.st === 'cancelada' || e.st === 'entregue' ? 'disabled' : ''}>${icon('calendario')}Reagendar</button>
        <button class="dp-btn" type="button" data-acao="reatribuir" data-cod="${e.cod}" aria-haspopup="true" aria-expanded="false" ${e.st === 'cancelada' || e.st === 'entregue' ? 'disabled' : ''}>${icon('usuarios')}Reatribuir</button></footer>`;
  }
  $('#veu').addEventListener('click', () => fecharGaveta());
  $('#gaveta').addEventListener('keydown', (ev) => {
    if (ev.key !== 'Tab') return; const f = $$('button:not([disabled]), [href], input, [tabindex="0"]', $('#gaveta')); const a = f[0], z = f[f.length - 1];
    if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); } else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
  });

  /* ---------------- Relatórios ---------------- */
  function serie(n, seed) { const s = []; let x = seed; for (let i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; s.push(+(92.6 + Math.sin(i / 2.3 + seed) * 2.4 + (x / 233280) * 1.6 - (i === Math.floor(n * 0.45) ? 4 : 0)).toFixed(1)); } return s; }
  const REL = {
    hoje: { sub: '14 de outubro · SP Capital', n: 13, rot: (i) => HORAS[i] + 'h', x: ['07h', '10h', '13h', '16h', '19h'], seed: 3 },
    '7d': { sub: '8 a 14 de outubro · SP Capital', n: 7, rot: (i) => ['Qua', 'Qui', 'Sex', 'Sáb', 'Dom', 'Seg', 'Ter'][i] + ', ' + (8 + i) + '/10', x: ['08/10', '11/10', '14/10'], seed: 5 },
    '30d': { sub: '15 de setembro a 14 de outubro · SP Capital', n: 30, rot: (i) => { const d = new Date(2026, 8, 15 + i); return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', ''); }, x: ['15/09', '22/09', '29/09', '06/10', '14/10'], seed: 1 },
    tri: { sub: 'julho a outubro · SP Capital', n: 15, rot: (i) => 'Semana ' + (i + 1), x: ['jul', 'ago', 'set', 'out'], seed: 8 },
  };
  function renderRelatorios() {
    const R = REL[S.periodoRel]; const d = serie(R.n, R.seed);
    const y = (v) => ((100 - v) / 14) * 100; // 86% a 100%
    const pts = d.map((v, i) => `${(i / (d.length - 1)) * 100},${y(v)}`).join(' ');
    let acc = 0; const C = 2 * Math.PI * 46;
    $('#v-relatorios').innerHTML = `<div style="display:grid;gap:24px">
      <header class="cab-pagina"><div><h1 id="t-relatorios">Relatórios</h1><p>${R.sub}</p></div>
        <div class="cab-pagina__acoes"><div class="dp-segmento" role="radiogroup" aria-label="Período">${[['hoje', 'Hoje'], ['7d', '7 dias'], ['30d', '30 dias'], ['tri', 'Trimestre']].map(([k, t]) => `<button type="button" role="radio" aria-checked="${S.periodoRel === k}" data-periodo-rel="${k}">${t}</button>`).join('')}</div>
        <button class="dp-btn dp-btn--secundario" type="button" data-acao="exportar-pdf">${icon('download')}Exportar PDF</button></div></header>
      <div class="kpis">${[['Entregas no prazo', '94,1%', '+1,2 p.p.', 'bom', SPARK[0]], ['Tempo médio por parada', '6 min 40 s', '+25 s', 'ruim', SPARK[2]], ['Km por entrega', '2,3 km', '−0,4 km', 'bom', SPARK[1]], ['Avaliação dos clientes', '4,7', '0,0', 'neutro', SPARK[3]]].map(([r, v, dd, t, sp], i) => `<div class="dp-kpi"><span class="dp-kpi__topo">${r}</span><span class="dp-kpi__valor">${v}</span><span class="dp-kpi__delta"><span class="dp-delta dp-delta--${t}">${icon(t === 'neutro' ? 'chevron-direita' : dd.startsWith('−') ? 'tendencia-baixa' : 'tendencia-alta', 14)}${dd}</span>${i === 3 ? 'de 5 · 2.913 avaliações' : 'vs. período anterior'}</span>${spark(sp, t === 'ruim' ? 'ruim' : t)}</div>`).join('')}</div>
      <section class="dp-card" aria-labelledby="t-linha"><div class="dp-card__cab"><div><h2 id="t-linha">Entregas no prazo</h2><p>${{ hoje: 'Por hora', '7d': 'Por dia', '30d': 'Por dia', tri: 'Por semana' }[S.periodoRel]}</p></div><div class="legenda"><span><i style="--c:var(--dp-viz-1);height:2px"></i>No prazo</span><span><i class="tracejado"></i>Meta 95%</span></div></div>
        <div class="linha-grafico" style="margin-bottom:24px"><div class="linha-grafico__eixo" aria-hidden="true">${[100, 95, 90, 86].map((v) => `<span style="top:${y(v)}%">${v}%</span>`).join('')}</div>
        <div class="linha-grafico__plano" id="plano" tabindex="0" role="img" aria-label="Entregas no prazo por período. Menor valor ${Math.min(...d).toString().replace('.', ',')}%, maior ${Math.max(...d).toString().replace('.', ',')}%. Use as setas para percorrer.">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g class="grade">${[100, 90, 86].map((v) => `<line x1="0" x2="100" y1="${y(v)}" y2="${y(v)}"/>`).join('')}</g><line class="meta" x1="0" x2="100" y1="${y(95)}" y2="${y(95)}"/><polyline class="serie" points="${pts}"/></svg>
          <div class="mira" id="mira" hidden><i></i></div><div class="dica-flutuante dp-dica" id="dica-linha" hidden></div>
          <div class="linha-grafico__x" aria-hidden="true">${R.x.map((t) => `<span>${t}</span>`).join('')}</div></div></div></section>
      <div class="grade-meio">
        <section class="dp-card" aria-labelledby="t-motivos"><div class="dp-card__cab"><div><h2 id="t-motivos">Motivos de atraso</h2><p>214 ocorrências no período</p></div></div>
          <div class="rosca" id="rosca"><div class="rosca__centro"><svg viewBox="0 0 120 120" aria-hidden="true">${MOTIVOS.map(([, p, c], i) => { const len = (p / 100) * C; const s = `<circle cx="60" cy="60" r="46" stroke="${c}" stroke-dasharray="${Math.max(len - 2, 0)} ${C}" stroke-dashoffset="${-acc}" data-i="${i}"/>`; acc += len; return s; }).join('')}</svg><div><b>214</b><span>atrasos</span></div></div>
          <ul>${MOTIVOS.map(([t, p, c], i) => `<li><button type="button" data-motivo="${i}"><i style="--c:${c}"></i><span>${t}</span><b>${p}% · ${Math.round(214 * p / 100)}</b></button></li>`).join('')}</ul></div></section>
        <section class="dp-card" aria-labelledby="t-desemp"><div class="dp-card__cab"><div><h2 id="t-desemp">Desempenho por motorista</h2><p>Ordenado por entregas no prazo</p></div><button class="dp-link" type="button" data-acao="em-breve">Ver todos</button></div>
          <div class="dp-tabela-rolagem"><table class="dp-tabela desempenho"><thead><tr><th>Motorista</th><th style="text-align:right">Entregas</th><th>No prazo</th><th style="text-align:right">Nota</th></tr></thead><tbody>${DESEMPENHO.map(([k, n, p, nota]) => `<tr style="cursor:default"><td><span class="dp-pessoa"><span class="dp-avatar dp-avatar--p">${k}</span>${MOTORISTAS[k].nome}</span></td><td class="num">${n}</td><td style="white-space:nowrap"><span class="dp-trilha ${p >= 95 ? 'is-ok' : p >= 90 ? 'is-neutra' : ''}"><i style="--v:${p}%"></i></span><span class="mono" style="font-size:12px">${p.toString().replace('.', ',')}%</span></td><td class="num">${nota.toString().replace('.', ',')}</td></tr>`).join('')}</tbody></table></div></section>
      </div></div>`;
    // Mira e dica da linha
    const plano = $('#plano'), mira = $('#mira'), dl = $('#dica-linha');
    const marcar = (i) => { i = Math.max(0, Math.min(d.length - 1, i)); plano.dataset.i = i; const x = (i / (d.length - 1)) * plano.clientWidth; mira.hidden = false; mira.style.left = x + 'px'; mira.firstElementChild.style.top = `calc(${y(d[i])}% - 5px)`; dl.hidden = false; dl.innerHTML = `<b>${R.rot(i)}</b>${d[i].toString().replace('.', ',')}% no prazo${d[i] < 90 ? ' · chuva forte' : ''}`; const w = dl.offsetWidth; dl.style.left = Math.max(0, Math.min(x + 12, plano.clientWidth - w)) + 'px'; dl.style.top = '0px'; if (x + 12 + w > plano.clientWidth) dl.style.left = Math.max(0, x - w - 12) + 'px'; };
    plano.addEventListener('pointermove', (ev) => { const r = plano.getBoundingClientRect(); marcar(Math.round(((ev.clientX - r.left) / r.width) * (d.length - 1))); });
    plano.addEventListener('pointerleave', () => { if (document.activeElement !== plano) { mira.hidden = true; dl.hidden = true; } });
    plano.addEventListener('focus', () => marcar(+(plano.dataset.i || d.indexOf(Math.min(...d)))));
    plano.addEventListener('blur', () => { mira.hidden = true; dl.hidden = true; });
    plano.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); marcar(+(plano.dataset.i || 0) + (ev.key === 'ArrowRight' ? 1 : -1)); } });
    const rosca = $('#rosca');
    const foco = (i) => { rosca.classList.toggle('is-foco', i !== null); $$('circle', rosca).forEach((c) => c.classList.toggle('is-ativo', +c.dataset.i === i)); };
    $$('[data-motivo]', rosca).forEach((b) => { b.addEventListener('pointerenter', () => foco(+b.dataset.motivo)); b.addEventListener('focus', () => foco(+b.dataset.motivo)); b.addEventListener('pointerleave', () => foco(null)); b.addEventListener('blur', () => foco(null)); });
  }

  /* ---------------- Fora do protótipo ---------------- */
  function renderFora() {
    const ic = { rotas: 'rota', frota: 'caminhao', motoristas: 'usuarios', armazens: 'armazem', configuracoes: 'ajustes' }[S.vista] || 'info';
    $('#v-fora').innerHTML = `<header class="cab-pagina" style="margin-bottom:24px"><div><h1>${NOMES[S.vista][1]}</h1></div></header><div class="dp-card"><div class="dp-vazio"><span class="dp-vazio__icone">${icon(ic, 24)}</span><b>Fora do protótipo</b><p>Painel, Entregas e Relatórios estão navegáveis.</p><button class="dp-btn" type="button" data-acao="ver-entregas">Ir para Entregas</button></div></div>`;
  }

  /* ---------------- Eventos ---------------- */
  document.addEventListener('click', (ev) => {
    const t = ev.target;
    const per = t.closest('[data-periodo]'); if (per) { S.periodo = per.dataset.periodo; renderPainel(); $(`[data-periodo="${S.periodo}"]`).focus(); return; }
    const perR = t.closest('[data-periodo-rel]'); if (perR) { S.periodoRel = perR.dataset.periodoRel; renderRelatorios(); $(`[data-periodo-rel="${S.periodoRel}"]`).focus(); return; }
    const aba = t.closest('[data-aba]'); if (aba) { S.aba = aba.dataset.aba; S.sel.clear(); linhas(); return; }
    const ord = t.closest('[data-ordem]'); if (ord) { const k = ord.dataset.ordem; S.ordem = [k, S.ordem[0] === k ? -S.ordem[1] : 1]; linhas(); return; }
    const sel = t.closest('[data-sel]'); if (sel) { sel.checked ? S.sel.add(sel.dataset.sel) : S.sel.delete(sel.dataset.sel); linhas(); $(`[data-sel="${sel.dataset.sel}"]`).focus(); return; }
    const menuL = t.closest('[data-menu-linha]'); if (menuL) { const cod = menuL.dataset.menuLinha; const e = E.find((x) => x.cod === cod); const fechada = e.st === 'cancelada' || e.st === 'entregue';
      abrirPop(menuL, (S.aberta ? '' : itemMenu('ver', 'olho', 'Ver detalhes')) + (fechada ? '' : itemMenu('reatribuir', 'usuarios', 'Reatribuir') + itemMenu('reagendar', 'calendario', 'Reagendar')) + itemMenu('copiar', 'copiar', 'Copiar código') + (fechada ? '' : '<hr>' + itemMenu('cancelar', 'lixeira', 'Cancelar entrega', 'is-perigo')), (v) => {
        if (v === 'ver') abrirGaveta(cod);
        if (v === 'copiar') { try { navigator.clipboard.writeText(cod); } catch (er) { /* sem área de transferência */ } toast(`${cod} copiado.`, { tipo: 'info' }); }
        if (v === 'cancelar') mudar([cod], 'st', 'cancelada', `${cod} cancelada.`);
        if (v === 'reatribuir') setTimeout(() => abrirPop(menuL, menuMotoristas(e.mot), (k) => mudar([cod], 'mot', k, `${cod} reatribuída a ${MOTORISTAS[k].nome}.`)), 0);
        if (v === 'reagendar') setTimeout(() => abrirPop(menuL, menuJanelas(), (j) => mudar([cod], (x) => ({ jan: j, st: x.st === 'atrasada' ? 'pendente' : x.st }), null, `${cod} reagendada para ${j}.`)), 0);
      }); return; }
    const abrir = t.closest('[data-abrir]'); if (abrir) { abrirGaveta(abrir.dataset.abrir); return; }
    const tr = t.closest('#linhas tr[data-cod]'); if (tr && !t.closest('button, input, .dp-check')) { abrirGaveta(tr.dataset.cod); return; }
    const a = t.closest('[data-acao]'); if (!a) return;
    const cods = [...S.sel];
    switch (a.dataset.acao) {
      case 'kpi': S.aba = ['todas', 'todas', 'atrasada', 'todas'][+a.dataset.i]; S.regiao = null; ir('entregas'); break;
      case 'fechar-aviso': S.aviso = false; renderPainel(); toast('Aviso dispensado.', { tipo: 'info', acao: { rotulo: 'Desfazer', fn: () => { S.aviso = true; if (S.vista === 'painel') renderPainel(); } } }); $('.kpis .dp-kpi').focus(); break;
      case 'ver-pendentes': S.aba = 'pendente'; S.regiao = null; ir('entregas'); break;
      case 'ver-entregas': S.aba = 'todas'; ir('entregas'); break;
      case 'exportar-painel': a.classList.add('is-carregando'); a.disabled = true; setTimeout(() => { a.classList.remove('is-carregando'); a.disabled = false; toast('Painel exportado em PDF.'); }, 900); break;
      case 'exportar-pdf': a.classList.add('is-carregando'); a.disabled = true; setTimeout(() => { a.classList.remove('is-carregando'); a.disabled = false; toast('Relatório exportado em PDF.'); }, 900); break;
      case 'limpar': S.busca = ''; S.status = 'todos'; S.motorista = 'todos'; S.regiao = null; S.aba = 'todas'; renderEntregas(); break;
      case 'tirar-regiao': S.regiao = null; linhas(); $('#chip-regiao button').focus(); break;
      case 'por-regiao': S.regiao = 'oeste'; linhas(); $('#chip-regiao button').focus(); break;
      case 'limpar-sel': S.sel.clear(); linhas(); $('#busca-entregas').focus(); break;
      case 'massa-exportar': toast(cods.length === 1 ? '1 entrega exportada em CSV.' : `${cods.length} entregas exportadas em CSV.`); break;
      case 'massa-cancelar': S.sel.clear(); mudar(cods, 'st', 'cancelada', cods.length === 1 ? `${cods[0]} cancelada.` : `${cods.length} entregas canceladas.`); break;
      case 'massa-reatribuir': abrirPop(a, menuMotoristas(), (k) => { S.sel.clear(); mudar(cods, 'mot', k, cods.length === 1 ? `${cods[0]} reatribuída a ${MOTORISTAS[k].nome}.` : `${cods.length} entregas reatribuídas a ${MOTORISTAS[k].nome}.`); }); break;
      case 'massa-reagendar': abrirPop(a, menuJanelas(), (j) => { S.sel.clear(); mudar(cods, (x) => ({ jan: j, st: x.st === 'atrasada' ? 'pendente' : x.st }), null, cods.length === 1 ? `${cods[0]} reagendada para ${j}.` : `${cods.length} entregas reagendadas para ${j}.`); }); break;
      case 'reatribuir': { const e = E.find((x) => x.cod === a.dataset.cod); abrirPop(a, menuMotoristas(e.mot), (k) => mudar([e.cod], 'mot', k, `${e.cod} reatribuída a ${MOTORISTAS[k].nome}.`)); break; }
      case 'reagendar': { const e = E.find((x) => x.cod === a.dataset.cod); abrirPop(a, menuJanelas(), (j) => mudar([e.cod], (x) => ({ jan: j, st: x.st === 'atrasada' ? 'pendente' : x.st }), null, `${e.cod} reagendada para ${j}.`)); break; }
      case 'fechar-gaveta': fecharGaveta(); break;
      case 'ligar': toast('Ligando para o cliente…', { tipo: 'info' }); break;
      case 'mensagem': toast('Mensagem enviada ao motorista.'); break;
      case 'importar': toast('248 pedidos importados da planilha.'); break;
      case 'nova': toast('Cadastro de entrega fora do protótipo.', { tipo: 'info' }); break;
      case 'em-breve': toast('Fora do protótipo.', { tipo: 'info' }); break;
    }
  });
  $('#btn-notif').addEventListener('click', (ev) => { ev.stopPropagation(); abrirPop($('#btn-notif'), EVENTOS.slice(0, 3).map(([, ic, txt, h], i) => itemMenu(i, ic, `${h} · ${txt}`)).join(''), (i) => { if (+i === 0) { location.hash = 'entregas/RM-2051-03'; } else toast('Fora do protótipo.', { tipo: 'info' }); }); });
  $('#abrir-menu').addEventListener('click', () => { const ab = $('#app').classList.toggle('menu-aberto'); $('#abrir-menu').setAttribute('aria-expanded', String(ab)); });
  $('#busca-global').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { S.busca = ev.target.value; S.regiao = null; S.aba = 'todas'; ev.target.value = ''; ir('entregas'); setTimeout(() => $('#busca-entregas').focus(), 0); } });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { if (popDono) { fecharPop(); return; } if (!$('#gaveta').hidden) { fecharGaveta(); return; } if ($('#app').classList.contains('menu-aberto')) { $('#app').classList.remove('menu-aberto'); } }
    if (ev.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { ev.preventDefault(); const b = getComputedStyle($('#busca-global').parentElement).display !== 'none' ? $('#busca-global') : $('#busca-entregas'); if (b) b.focus(); }
  });
  document.addEventListener('keydown', (ev) => { const tr = ev.target.closest && ev.target.closest('.hora'); if (tr && ev.key === 'Enter') mostrarDica(tr, tr.dataset.dica); });

  DP.iniciar();
  $('#cont-entregas').textContent = E.filter((x) => x.st === 'pendente' || x.st === 'atrasada').length;
  rota();
})();
