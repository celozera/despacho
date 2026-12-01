/* Despacho — pesquisa simulada: dados fictícios e gráficos */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pct = (n, d) => Math.round((n / d) * 100);

  /* ---------- Dados ---------- */
  const PESSOAS = [
    { id: 'D1', quem: 'coord., 41' }, { id: 'D2', quem: 'coord., 35' }, { id: 'D3', quem: 'noite, 29' }, { id: 'D4', quem: 'coord., 47' }, { id: 'D5', quem: 'coord., 38' },
    { id: 'M1', quem: 'van, 33' }, { id: 'M2', quem: 'van, 45' }, { id: 'M3', quem: 'moto, 27' }, { id: 'M4', quem: 'VUC, 52' },
  ];
  const DORES = [
    { dor: 'Planilha e WhatsApp ao mesmo tempo', quem: ['D1', 'D2', 'D3', 'D4', 'D5', 'M1', 'M3'] },
    { dor: 'Descobre o atraso tarde demais', quem: ['D1', 'D2', 'D3', 'D5', 'M2', 'M4'] },
    { dor: 'Reatribuir uma entrega por vez', quem: ['D1', 'D2', 'D4', 'D5', 'M3'] },
    { dor: 'Endereço ou contato errado', quem: ['D3', 'M1', 'M2', 'M3', 'M4'] },
    { dor: 'Alerta para tudo, ninguém lê', quem: ['D2', 'D4', 'D5'] },
  ];
  const QUESTIONARIO = {
    total: 52,
    perguntas: [
      { p: 'Onde você acompanha as entregas do dia?', r: [['Planilha', 23], ['Sistema da empresa', 15], ['WhatsApp', 9], ['Outro', 5]] },
      { p: 'Quanto tempo por dia vai em reatribuir entregas?', r: [['Menos de 30 min', 12], ['De 30 min a 1 h', 21], ['Mais de 1 h', 19]] },
      { p: 'O que precisa ver primeiro ao abrir o sistema?', obs: 'Mais de uma resposta por pessoa.', r: [['Entregas atrasadas', 44], ['Motoristas sem rota', 31], ['Ocupação da frota', 20], ['Custo por entrega', 12]] },
      { p: 'Usa o sistema com tela escura?', r: [['Sempre', 14], ['À noite', 18], ['Nunca', 20]] },
    ],
  };
  const NIVEIS = ['Aliviada', 'Tranquila', 'Preocupada', 'Frustrada'];
  const JORNADA = [
    { passo: 'Abrir o turno', sente: 'Tranquila', pensa: '1.200 pedidos. Dá para fechar antes das 9h.' },
    { passo: 'Montar as rotas', sente: 'Preocupada', pensa: 'Três motoristas faltaram. Cadê a planilha de ontem?' },
    { passo: 'Acompanhar as saídas', sente: 'Tranquila', pensa: 'Saiu tudo. Agora é olhar o WhatsApp.' },
    { passo: 'Saber do atraso', sente: 'Frustrada', pensa: 'Quem me avisou foi o cliente, não o sistema.' },
    { passo: 'Fechar o dia', sente: 'Aliviada', pensa: '94% no prazo. Amanhã começa tudo de novo.' },
  ];
  const TAREFAS = [
    ['Achar as entregas atrasadas da Zona Oeste', 3, 5],
    ['Reatribuir duas entregas a outro motorista', 2, 5],
    ['Reagendar uma entrega atrasada', 3, 4],
    ['Exportar o relatório do mês', 4, 5],
  ];
  const SUS = [64, 86];
  const DECISOES = [
    ['"Eu fico com a planilha aberta do lado."', 'D2, coordenadora, 35', 'O sistema atual não mostra o dia numa tela só.', 'Tabela com abas por status, filtros e busca no /.'],
    ['"Quem me avisa do atraso é o cliente."', 'D1, coordenadora, 41', 'O atraso só aparece depois que a janela fecha.', 'Aviso no topo do painel e contador na barra lateral.'],
    ['"Reatribuir 20 entregas é clicar 60 vezes."', 'D4, coordenador, 47', 'Uma por vez toma mais de 1 h por dia para 37% das pessoas.', 'Seleção em massa com Reatribuir e Reagendar.'],
    ['"Quando tudo é vermelho, nada é."', 'D5, coordenadora, 38', 'Alerta demais vira ruído.', 'Cor só para status. O resto é asfalto e concreto.'],
    ['"Eu ligo pro cliente do meu celular."', 'M2, motorista, 45', 'O contato fica fora do sistema.', 'Telefone e mensagem na gaveta de detalhe.'],
    ['"De noite a tela branca cansa."', 'D3, turno da noite, 29', '62% usam tela escura em algum momento.', 'Tema escuro com tokens próprios.'],
  ];

  const tabela = (cab, linhas) => '<details class="dados"><summary>Ver os dados em tabela</summary><div class="rolagem"><table><thead><tr>' +
    cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('') + '</tr></thead><tbody>' +
    linhas.map((l) => '<tr>' + l.map((c) => `<td>${esc(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div></details>';

  /* ---------- Matriz de dores ---------- */
  const n = PESSOAS.length;
  $('#matriz').innerHTML =
    '<div class="rolagem"><table class="matriz-dores"><caption class="sr">Dores citadas por participante</caption><thead><tr><th scope="col"></th>' +
    PESSOAS.map((p, i) => `<th scope="col"${i === 5 ? ' class="sep"' : ''}>${p.id}<small>${esc(p.quem)}</small></th>`).join('') +
    '<th scope="col" class="total">Total</th></tr></thead><tbody>' +
    DORES.map((d) => `<tr><th scope="row">${esc(d.dor)}</th>` +
      PESSOAS.map((p, i) => {
        const sim = d.quem.includes(p.id);
        return `<td${i === 5 ? ' class="sep"' : ''}><span class="ponto${sim ? ' sim' : ''}" role="img" aria-label="${p.id} ${sim ? 'citou' : 'não citou'}" tabindex="0" data-dica="<b>${p.id}, ${esc(p.quem)}</b>${sim ? 'Citou' : 'Não citou'}: ${esc(d.dor.toLowerCase())}"></span></td>`;
      }).join('') +
      `<td class="total"><div><span class="trilho trilho--fino"><i style="--v:${pct(d.quem.length, n)}%"></i></span><span class="valor">${d.quem.length}<span>/${n}</span></span></div></td></tr>`
    ).join('') + '</tbody></table></div>';

  /* ---------- Questionário ---------- */
  const T = QUESTIONARIO.total;
  $('#questionario').innerHTML = QUESTIONARIO.perguntas.map((q) =>
    `<div class="grafico"><h3>${esc(q.p)}${q.obs ? `<small>${esc(q.obs)}</small>` : ''}</h3><dl class="barras">` +
    q.r.map(([r, v]) => `<dt>${esc(r)}</dt><dd><span class="trilho" tabindex="0" data-dica="<b>${esc(r)}</b>${v} de ${T} pessoas (${pct(v, T)}%)"><i style="--v:${pct(v, T)}%"></i></span><span class="valor">${pct(v, T)}%<span> · ${v}</span></span></dd>`).join('') +
    '</dl>' + tabela(['Resposta', 'Pessoas', '%'], q.r.map(([r, v]) => [r, v, pct(v, T) + '%'])) + '</div>'
  ).join('');

  /* ---------- Jornada ---------- */
  const xs = JORNADA.map((_, i) => 10 + i * 20);
  const ys = JORNADA.map((j) => 32 + NIVEIS.indexOf(j.sente) * 64);
  const pior = ys.indexOf(Math.max(...ys));
  $('#jornada').innerHTML =
    '<div class="rolagem"><div class="jornada"><div class="niveis" aria-hidden="true">' + NIVEIS.map((nv) => `<span>${nv}</span>`).join('') + '</div>' +
    '<div class="plano"><svg viewBox="0 0 100 256" preserveAspectRatio="none" aria-hidden="true"><polyline points="' +
    xs.map((x, i) => `${x},${ys[i]}`).join(' ') + '"/></svg>' +
    JORNADA.map((j, i) => `<button type="button" class="marco${i === pior ? ' baixo' : ''}" style="left:${xs[i]}%;top:${ys[i]}px" aria-label="${i + 1}. ${esc(j.passo)}: ${j.sente}. ${esc(j.pensa)}" data-dica="<b>${i + 1}. ${esc(j.passo)} · ${j.sente}</b>&quot;${esc(j.pensa)}&quot;"></button>`).join('') +
    '</div><ol class="passos-j" aria-hidden="true">' + JORNADA.map((j, i) => `<li><b>${i + 1}</b><span>${esc(j.passo)}</span></li>`).join('') + '</ol></div></div>' +
    tabela(['Etapa', 'Sente', 'Pensa'], JORNADA.map((j, i) => [`${i + 1}. ${j.passo}`, j.sente, j.pensa]));

  /* ---------- Teste ---------- */
  $('#tarefas').innerHTML = TAREFAS.map(([t, a, b]) =>
    `<div class="tarefa"><b>${esc(t)}</b><dl class="barras">` +
    [['1ª rodada', a, 'ctx'], ['2ª rodada', b, '']].map(([r, v, c]) =>
      `<dt>${r}</dt><dd><span class="trilho ${c}" tabindex="0" data-dica="<b>${r}</b>${v} de 5 pessoas concluíram"><i style="--v:${pct(v, 5)}%"></i></span><span class="valor">${pct(v, 5)}%</span></dd>`).join('') +
    '</dl></div>').join('') +
    tabela(['Tarefa', '1ª rodada', '2ª rodada'], TAREFAS.map(([t, a, b]) => [t, `${a} de 5`, `${b} de 5`]));
  $('#sus').innerHTML =
    '<div class="escala"><div class="linha"></div><div class="ref" style="left:68%"><span>média 68</span></div>' +
    SUS.map((v, i) => `<div class="nota-sus${i ? '' : ' ctx'}" style="left:${v}%" tabindex="0" data-dica="<b>${i + 1}ª rodada</b>SUS ${v}"><em>${i + 1}ª · ${v}</em><i></i></div>`).join('') +
    '</div><div class="extremos" aria-hidden="true"><span>0</span><span>100</span></div>';

  /* ---------- Decisões ---------- */
  $('#decisoes').innerHTML = '<thead><tr><th scope="col">Fala</th><th scope="col">Achado</th><th scope="col">Decisão</th></tr></thead><tbody>' +
    DECISOES.map(([f, q, a, d]) => `<tr><td>${esc(f)}<small>${esc(q)} · participante fictício</small></td><td>${esc(a)}</td><td>${esc(d)}</td></tr>`).join('') + '</tbody>';

  /* ---------- Dica ---------- */
  const dica = document.createElement('div');
  dica.className = 'dica'; dica.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dica);
  const mostrar = (el) => {
    dica.innerHTML = el.dataset.dica; dica.classList.add('on');
    const r = el.getBoundingClientRect(); const w = dica.offsetWidth, h = dica.offsetHeight;
    let y = r.top - h - 12; if (y < 8) y = r.bottom + 12;
    dica.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px'; dica.style.top = y + 'px';
  };
  const esconder = () => dica.classList.remove('on');
  document.addEventListener('pointerover', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrar(el) : esconder(); });
  document.addEventListener('focusin', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrar(el) : esconder(); });
  document.addEventListener('focusout', esconder);
  addEventListener('scroll', esconder, { passive: true });
})();
