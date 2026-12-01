/* Despacho — página do design system */
(function () {
  const { icon, toast, hydrate } = window.DP;
  const { P, NOMES } = window.DPIcons;
  const $ = (s) => document.querySelector(s);
  const copiar = (t) => { try { navigator.clipboard.writeText(t); } catch (e) { /* sem área de transferência */ } toast(`${t} copiado.`, { tipo: 'info' }); };

  /* Cor */
  $('#sinais').innerHTML = [['Faixa', '#FFC629', 'Ação principal, seleção, foco no escuro', '#16181b'], ['Asfalto', '#16181B', 'Texto, barra lateral, gráfico principal', '#fff'], ['Verde', '#167A43', 'Entregue, no prazo', '#fff'], ['Vermelho', '#D2382C', 'Atrasada, erro, ação destrutiva', '#fff'], ['Azul', '#2B66D9', 'Em rota, informação, foco no claro', '#fff']]
    .map(([n, h, u, t]) => `<div class="sinal" style="background:${h};color:${t}"><b>${n}</b><span>${h}</span><span style="font-family:var(--dp-font)">${u}</span></div>`).join('');
  $('#rampa').innerHTML = [['branco', '#FFFFFF'], ['concreto', '#F1F2F3'], ['poeira', '#DADDE0'], ['cimento', '#80878F'], ['chumbo', '#565D66'], ['piche', '#3A4047'], ['grafite', '#24282D'], ['asfalto', '#16181B'], ['breu', '#0E1012']]
    .map(([n, h], i) => `<button type="button" style="--c:${h};--t:${i < 4 ? '#16181b' : '#f1f2f3'}" data-copiar="${h}" aria-label="Copiar ${n} ${h}">${n}<br>${h}</button>`).join('');
  const TK = [['bg/canvas', '#F1F2F3', '#0E1012', 'Fundo da página'], ['bg/surface', '#FFFFFF', '#16181B', 'Cards e tabela'], ['bg/sidebar', '#16181B', '#0E1012', 'Barra lateral'], ['bg/brand', '#FFC629', '#FFC629', 'Botão principal'], ['bg/row-selected', 'rgba(255,198,41,.18)', 'rgba(255,198,41,.18)', 'Linha selecionada'], ['text/primary', '#16181B', '#F1F2F3', 'Texto'], ['text/secondary', '#565D66', '#80878F', 'Texto de apoio'], ['border/default', '#DADDE0', '#3A4047', 'Divisórias'], ['border/strong', '#80878F', '#80878F', 'Borda de campo (3:1)'], ['border/focus', '#2B66D9', '#FFC629', 'Anel de foco'], ['status/success/fg', '#167A43', '#5BD08D', 'Entregue'], ['status/danger/fg', '#D2382C', '#FF8176', 'Atrasada'], ['status/info/fg', '#2B66D9', '#86ADFF', 'Em rota'], ['viz/1', '#16181B', '#FFC629', 'Série principal']];
  $('#tokens').innerHTML = TK.map(([t, c, e, u]) => `<tr><td>${t}</td><td><span class="amostra"><i style="--c:${c}"></i>${c.startsWith('#') ? c : 'faixa 18%'}</span></td><td><span class="amostra"><i style="--c:${e}"></i>${e.startsWith('#') ? e : 'faixa 18%'}</span></td><td>${u}</td></tr>`).join('');

  /* Tipografia */
  $('#tipos').innerHTML = [['Display/L', 'Archivo ExtraBold · 48/56', 't-display-l', 'Rota otimizada para 9 paradas'], ['Título/H1', 'Archivo Bold · 28/36', 't-h1', 'Rota otimizada para 9 paradas'], ['Título/H2', 'Archivo Bold · 24/32', 't-h2', 'Rota otimizada para 9 paradas'], ['Título/H3', 'Archivo Bold · 18/24', 't-h3', 'Rota otimizada para 9 paradas'], ['Corpo/M', 'Archivo Regular · 14/20', 't-corpo-m', 'Atribua as entregas antes das 9h para cumprir o prazo.'], ['Corpo/S', 'Archivo Regular · 12/16', 't-corpo-s', 'Conferida por Ana P. · 2 volumes'], ['Rótulo/M', 'Archivo Medium · 14/20', 't-rotulo-m', 'Reatribuir'], ['Dado/KPI', 'Archivo Narrow Bold · 40/48', 't-kpi', '1.284'], ['Dado/M', 'JetBrains Mono Medium · 14/20', 't-dado-m', 'RM-2051-03 · 14:00'], ['Dado/S', 'JetBrains Mono Regular · 12/16', 't-dado-s', 'RM-2051-03 · 14:00']]
    .map(([n, m, c, t]) => `<div class="tipo"><div class="meta"><b>${n}</b>${m}</div><div class="${c}" contenteditable="true" spellcheck="false" aria-label="Exemplo de ${n}">${t}</div></div>`).join('');
  $('#regua').innerHTML = [4, 8, 16, 24, 32, 40, 48, 64, 80].map((v) => `<div><span>${v}</span><i style="width:${v * 3}px"></i></div>`).join('');

  /* Ícones */
  $('#lista-icones').innerHTML = Object.keys(NOMES).map((k) => `<button type="button" data-copiar="${NOMES[k]}" aria-label="Copiar ícone ${NOMES[k]}">${icon(k, 24)}${NOMES[k]}</button>`).join('');

  /* Botões */
  const est = [['Padrão', ''], ['Passar o mouse', 'hover'], ['Pressionado', 'is-pressionado'], ['Foco', 'foco'], ['Desabilitado', 'dis']];
  const tip = [['Primário', ''], ['Secundário', 'dp-btn--secundario'], ['Fantasma', 'dp-btn--fantasma'], ['Perigo', 'dp-btn--perigo']];
  let m = '<span></span>' + tip.map(([t]) => `<span class="cab cab--col">${t}</span>`).join('');
  est.forEach(([e, k]) => {
    m += `<span class="cab cab--lin">${e}</span>`;
    tip.forEach(([, c]) => {
      const hov = k === 'hover' ? `style="background:var(--_bg-h)${c.includes('secundario') ? ';border-color:var(--dp-border-strong)' : ''}"` : '';
      const foc = k === 'foco' ? 'style="outline:2px solid var(--dp-border-focus);outline-offset:2px"' : '';
      m += `<button class="dp-btn ${c} ${k === 'is-pressionado' ? k : ''}" type="button" ${k === 'dis' ? 'disabled' : ''} ${hov} ${foc} tabindex="-1" aria-hidden="true">${icon('mais', 16)}<span>Nova entrega</span></button>`;
    });
  });
  $('#matriz-botoes').innerHTML = m;
  $('#demo-salvar').addEventListener('click', (e) => {
    const b = e.currentTarget; if (b.classList.contains('is-carregando')) return;
    b.classList.add('is-carregando'); b.setAttribute('aria-busy', 'true');
    setTimeout(() => { b.classList.remove('is-carregando'); b.removeAttribute('aria-busy'); toast('Rota otimizada · −18 km.', { area: $('#toasts-botao'), acao: { rotulo: 'Desfazer', fn: () => toast('Rota anterior restaurada.', { tipo: 'info', area: $('#toasts-botao') }) } }); }, 1200);
  });

  /* Seleção */
  $('#demo-checks').innerHTML = [['Marcado', 'checked'], ['Vazio', ''], ['Parcial', 'data-parcial'], ['Desabilitado', 'disabled']].map(([t, a], i) => `<label style="display:inline-flex;align-items:center;gap:8px;font-size:14px"><span class="dp-check"><input type="checkbox" ${a} id="ck${i}"><i>${icon('check', 12)}</i></span>${t}</label>`).join('');
  document.querySelector('[data-parcial]').indeterminate = true;
  $('#demo-chips').innerHTML = [['Região: Zona Oeste', true], ['Atrasadas', false], ['Hoje', false]].map(([t, on]) => `<button class="dp-chip" type="button" aria-pressed="${on}">${t}${on ? icon('fechar', 14) : ''}</button>`).join('');
  $('#demo-chips').addEventListener('click', (e) => { const c = e.target.closest('.dp-chip'); if (!c) return; const on = c.getAttribute('aria-pressed') !== 'true'; c.setAttribute('aria-pressed', on); const t = c.textContent; c.innerHTML = t + (on ? icon('fechar', 14) : ''); });
  $('#demo-abas').innerHTML = [['Todas', '1.284'], ['Em rota', '412'], ['Pendentes', '96'], ['Atrasadas', '37']].map(([t, n], i) => `<button class="dp-aba" type="button" role="tab" aria-selected="${i === 0}">${t}<b>${n}</b></button>`).join('');
  $('#demo-abas').addEventListener('click', (e) => { const a = e.target.closest('.dp-aba'); if (!a) return; document.querySelectorAll('#demo-abas .dp-aba').forEach((x) => x.setAttribute('aria-selected', String(x === a))); });
  $('#demo-periodo').innerHTML = ['Hoje', '7 dias', '30 dias', 'Trimestre'].map((t, i) => `<button type="button" role="radio" aria-checked="${i === 1}">${t}</button>`).join('');
  $('#demo-periodo').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#demo-periodo button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); });

  /* Status */
  $('#demo-selos').innerHTML = [['rota', 'Em rota'], ['atrasada', 'Atrasada'], ['entregue', 'Entregue'], ['pendente', 'Pendente'], ['neutro', 'Coletada'], ['cancelada', 'Cancelada']].map(([c, t]) => `<span class="dp-selo dp-selo--${c}">${t}</span>`).join('');
  $('#demo-avisos').innerHTML = [['atencao', 'alerta', '3 motoristas sem rota', 'Atribua as entregas antes das 9h.'], ['erro', 'erro', '52 min além da janela', 'Nova tentativa marcada para 14:30.'], ['sucesso', 'sucesso', 'Rota concluída', 'Van 11 · 9 de 9 paradas.'], ['', 'info', 'Importação em andamento', '248 pedidos da loja online.']]
    .map(([c, ic, b, p]) => `<div class="dp-aviso ${c ? 'dp-aviso--' + c : ''}">${icon(ic)}<b>${b}</b><p style="grid-column:2">${p}</p></div>`).join('');
  $('#demo-toast').addEventListener('click', () => toast('2 entregas reatribuídas a Rafael Costa.', { area: $('#toasts-status'), acao: { rotulo: 'Desfazer', fn: () => toast('Alteração desfeita.', { tipo: 'info', area: $('#toasts-status') }) } }));

  /* Menu e navegação */
  $('#demo-menu').innerHTML = [['olho', 'Ver detalhes'], ['usuarios', 'Reatribuir'], ['calendario', 'Reagendar'], ['copiar', 'Copiar código']].map(([i, t]) => `<button type="button" role="menuitem">${icon(i, 16)}${t}</button>`).join('') + `<hr><button type="button" role="menuitem" class="is-perigo">${icon('lixeira', 16)}Cancelar entrega</button>`;
  $('#demo-lateral').innerHTML = '<p class="dp-lateral__secao" style="margin-top:0">Operação</p>' + [['painel', 'Painel', ''], ['caixa', 'Entregas', '12', true], ['rota', 'Rotas', '3'], ['caminhao', 'Frota', ''], ['usuarios', 'Motoristas', '']].map(([i, t, n, at]) => `<a class="dp-item" href="#navegacao" ${at ? 'aria-current="page"' : ''}>${icon(i)}<span>${t}</span>${n ? `<b>${n}</b>` : ''}</a>`).join('');
  $('#demo-pag').innerHTML = `<button type="button" aria-label="Página anterior" disabled>${icon('chevron-esquerda', 16)}</button><button type="button" aria-current="page">1</button><button type="button">2</button><button type="button">3</button><span>…</span><button type="button">52</button><button type="button" aria-label="Próxima página">${icon('chevron-direita', 16)}</button>`;
  $('#demo-pag').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.getAttribute('aria-label')) return; document.querySelectorAll('#demo-pag button').forEach((x) => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'page'); });

  /* Dados */
  const sp = (v, c = '') => { const mx = Math.max(...v), mn = Math.min(...v); return `<svg class="dp-spark ${c}" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${v.map((y, i) => `${(i / (v.length - 1)) * 100},${28 - ((y - mn) / (mx - mn || 1)) * 24}`).join(' ')}"/></svg>`; };
  $('#demo-kpis').innerHTML = [['Entregas hoje', '1.284', 'bom', 'tendencia-alta', '+8,2%', 'vs. terça passada', [4, 5, 4, 6, 6, 7, 7, 8], ''], ['Atrasadas', '37', 'ruim', 'tendencia-alta', '+12', 'vs. ontem', [6, 6, 6, 5, 5, 4, 4, 3], 'dp-spark--ruim'], ['Custo por entrega', 'R$ 6,84', 'neutro', 'chevron-direita', '−0,3%', 'vs. média 30 dias', [5, 5, 5, 5, 5, 5, 5, 5], 'dp-spark--neutro']]
    .map(([r, v, t, ic, d, c, s, sc]) => `<div class="dp-kpi"><span class="dp-kpi__topo">${r}${icon('info', 16)}</span><span class="dp-kpi__valor">${v}</span><span class="dp-kpi__delta"><span class="dp-delta dp-delta--${t}">${icon(ic, 14)}${d}</span>${c}</span>${sp(s, sc)}</div>`).join('');
  $('#demo-cap').innerHTML = [['Van 07 · Fiorino', 98, 'is-cheia'], ['Caminhão 2 · VUC', 86, ''], ['Van 09 · Kangoo', 41, 'is-ok']].map(([n, v, c]) => `<div class="dp-capacidade"><div class="dp-capacidade__topo"><span>${n}</span><b>${v}%</b></div><div class="dp-trilha ${c}" role="meter" aria-label="${n}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><i style="--v:${v}%"></i></div></div>`).join('');

  /* Tabela */
  const LIN = [['RM-2048-77', 'Padaria Flor de Lis', 'Rua Cardeal Arcoverde, 1200 · Pinheiros', 'JS', 'João Silva', 'rota', 'Em rota', '14:00–16:00', 32.9], ['RM-2051-03', 'Ótica Visão Clara', 'Av. Rebouças, 3970 · Pinheiros', 'AL', 'Ana Lima', 'atrasada', 'Atrasada', '11:00–13:00', 18.5], ['RM-2049-12', 'Farmácia Bem Viver', 'Rua Augusta, 2203 · Jardins', 'RC', 'Rafael Costa', 'entregue', 'Entregue', '09:00–11:00', 24]];
  let ordem = 1; const sel = new Set(['RM-2048-77']);
  function tabela() {
    const l = [...LIN].sort((a, b) => (a[8] - b[8]) * ordem);
    $('#demo-tabela').innerHTML = `<caption class="sr">Exemplo de tabela de entregas</caption><thead><tr><th class="col-check"><span class="sr">Selecionar</span></th><th>Código</th><th>Cliente</th><th>Motorista</th><th>Status</th><th>Janela</th><th style="text-align:right" aria-sort="${ordem > 0 ? 'ascending' : 'descending'}"><button type="button" id="ord-valor">Valor${icon(ordem > 0 ? 'chevron-cima' : 'chevron-baixo', 14)}</button></th></tr></thead><tbody>` +
      l.map((r) => `<tr class="${sel.has(r[0]) ? 'is-selecionada' : ''}"><td class="col-check"><span class="dp-check"><input type="checkbox" data-l="${r[0]}" ${sel.has(r[0]) ? 'checked' : ''} aria-label="Selecionar ${r[0]}"><i>${icon('check', 12)}</i></span></td><td class="mono">${r[0]}</td><td>${r[1]}<span class="sub">${r[2]}</span></td><td><span class="dp-pessoa"><span class="dp-avatar dp-avatar--p">${r[3]}</span>${r[4]}</span></td><td><span class="dp-selo dp-selo--${r[5]}">${r[6]}</span></td><td class="mono ${r[5] === 'atrasada' ? 'atraso' : ''}" style="font-weight:400;font-size:12px">${r[7]}</td><td class="num">R$ ${r[8].toFixed(2).replace('.', ',')}</td></tr>`).join('') + '</tbody>';
  }
  tabela();
  $('#demo-tabela').addEventListener('click', (e) => {
    if (e.target.closest('#ord-valor')) { ordem = -ordem; tabela(); $('#ord-valor').focus(); return; }
    const c = e.target.closest('[data-l]'); const tr = e.target.closest('tbody tr');
    if (c) { c.checked ? sel.add(c.dataset.l) : sel.delete(c.dataset.l); tabela(); $(`[data-l="${c.dataset.l}"]`).focus(); } else if (tr) { const k = tr.querySelector('[data-l]').dataset.l; sel.has(k) ? sel.delete(k) : sel.add(k); tabela(); }
  });

  /* Histórico */
  $('#demo-tempo').innerHTML = [['', 'Coletada no CD Barra Funda', 'Conferida por Ana P. · 2 volumes', '08:12'], ['', 'Saiu para entrega', 'Parada 6 de 11', '10:05'], ['falha', 'Tentativa sem sucesso', 'Cliente ausente. Foto da fachada anexada.', '11:05'], ['futura', 'Nova tentativa', 'Marcada para 14:30', '']]
    .map(([t, b, p, h]) => `<li class="dp-etapa ${t ? 'dp-etapa--' + t : ''}"><span class="dp-etapa__marca">${t === '' ? icon('check', 14) : t === 'falha' ? icon('alerta', 14) : ''}</span><b>${b}</b><time>${h}</time><p>${p}</p></li>`).join('');

  document.addEventListener('click', (e) => { const c = e.target.closest('[data-copiar]'); if (c) copiar(c.dataset.copiar); });

  /* Índice que acompanha a rolagem */
  const links = [...document.querySelectorAll('.indice a')];
  const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-atual', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));

  DP.iniciar();
})();
