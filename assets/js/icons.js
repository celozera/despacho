/* Despacho — ícones do Figma (24 × 24, traço 1,75, cor do texto) */
(function () {
  const P = {
    painel: ['M4 3h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M15 3h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M15 12h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z', 'M4 16h5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z'],
    caixa: ['M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z', 'M3.3 7 12 12l8.7-5', 'M12 22V12', 'M7.5 4.2l9 5.2'],
    caminhao: ['M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2', 'M15 18H9', 'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14', 'M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0z', 'M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'],
    pino: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
    rota: ['M9 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0z', 'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15', 'M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
    usuarios: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
    grafico: ['M3 3v18h18', 'M18 17V9', 'M13 17V5', 'M8 17v-3'],
    ajustes: ['M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6'],
    sino: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.94 1.94 0 0 0 3.4 0'],
    busca: ['M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z', 'M20 20l-3.5-3.5'],
    filtro: ['M22 3H2l8 9.46V19l4 2v-8.54L22 3z'],
    mais: ['M5 12h14M12 5v14'],
    check: ['M20 6 9 17l-5-5'],
    fechar: ['M18 6 6 18M6 6l12 12'],
    'chevron-baixo': ['M6 9l6 6 6-6'],
    'chevron-direita': ['M9 18l6-6-6-6'],
    'chevron-esquerda': ['M15 18l-6-6 6-6'],
    'chevron-cima': ['M18 15l-6-6-6 6'],
    'tendencia-alta': ['M22 7l-8.5 8.5-5-5L2 17', 'M16 7h6v6'],
    'tendencia-baixa': ['M22 17l-8.5-8.5-5 5L2 7', 'M16 17h6v-6'],
    estavel: ['M4 12h16'],
    calendario: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4M8 2v4M3 10h18'],
    relogio: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z', 'M12 6v6l4 2'],
    download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
    'mais-opcoes': ['M13 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z', 'M13 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0z', 'M13 19a1 1 0 1 1-2 0 1 1 0 0 1 2 0z'],
    alerta: ['M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z', 'M12 9v4M12 17h.01'],
    info: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z', 'M12 16v-4M12 8h.01'],
    sucesso: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z', 'M9 12l2 2 4-4'],
    erro: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z', 'M15 9l-6 6M9 9l6 6'],
    atualizar: ['M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5', 'M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16', 'M16 16h5v5'],
    telefone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'],
    mensagem: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
    editar: ['M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z'],
    lixeira: ['M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2'],
    olho: ['M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
    sair: ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'M16 17l5-5-5-5', 'M21 12H9'],
    ajuda: ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01'],
    colunas: ['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M9 3v18M15 3v18'],
    lua: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'],
    sol: ['M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z', 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'],
    menu: ['M4 6h16M4 12h16M4 18h16'],
    copiar: ['M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z', 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'],
    abrir: ['M21 9V3h-6M21 3 10 14M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'],
    arquivo: ['M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z', 'M14 2v6h6'],
    cadeado: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4'],
    ordenar: ['M13 16l4 4 4-4M17 20V4M11 8 7 4 3 8M7 4v16'],
    armazem: ['M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35a2 2 0 0 1 1.26-1.85l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35z', 'M6 18h12M6 14h12M6 22V10h12v12'],
    raio: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
    escudo: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
    teclado: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10'],
  };
  const NOMES = { painel: 'painel', caixa: 'caixa', caminhao: 'caminhão', pino: 'pino', rota: 'rota', usuarios: 'usuários', grafico: 'gráfico', ajustes: 'ajustes', sino: 'sino', busca: 'busca', filtro: 'filtro', mais: 'mais', check: 'check', fechar: 'fechar', 'chevron-baixo': 'chevron-baixo', 'chevron-direita': 'chevron-direita', 'chevron-esquerda': 'chevron-esquerda', 'chevron-cima': 'chevron-cima', 'tendencia-alta': 'tendência-alta', 'tendencia-baixa': 'tendência-baixa', calendario: 'calendário', relogio: 'relógio', download: 'download', 'mais-opcoes': 'mais-opções', alerta: 'alerta', info: 'info', sucesso: 'sucesso', erro: 'erro', atualizar: 'atualizar', telefone: 'telefone', mensagem: 'mensagem', editar: 'editar', lixeira: 'lixeira', olho: 'olho', sair: 'sair', ajuda: 'ajuda', colunas: 'colunas', lua: 'lua', menu: 'menu', copiar: 'copiar', abrir: 'abrir', arquivo: 'arquivo', cadeado: 'cadeado', ordenar: 'ordenar', armazem: 'armazém', raio: 'raio', escudo: 'escudo', teclado: 'teclado' };
  function icon(nome, tam = 20) {
    const d = P[nome] || P.info;
    return `<svg class="dp-icon" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d.map((x) => `<path d="${x}"/>`).join('')}</svg>`;
  }
  function hydrate(raiz = document) {
    raiz.querySelectorAll('[data-icon]').forEach((el) => {
      if (el.dataset.iconOk) return;
      el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon, Number(el.dataset.iconTam) || 20));
      el.dataset.iconOk = '1';
    });
  }
  window.DPIcons = { P, NOMES, icon, hydrate };
})();
