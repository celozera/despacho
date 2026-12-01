/* Despacho — tema e toast */
(function () {
  const { icon, hydrate } = window.DPIcons;
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const raiz = document.documentElement;

  function tema(v) {
    raiz.setAttribute('data-theme', v);
    document.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.tema === v)));
    document.querySelectorAll('[data-alternar-tema]').forEach((b) => {
      b.setAttribute('aria-label', v === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro');
      b.innerHTML = icon(v === 'escuro' ? 'sol' : 'lua');
    });
    guardar('dp-tema', v);
  }
  function iniciar() {
    hydrate();
    const q = new URLSearchParams(location.search).get('tema');
    tema(q === 'escuro' || q === 'claro' ? q : ler('dp-tema') || 'claro');
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tema]'); if (t) tema(t.dataset.tema);
      const a = e.target.closest('[data-alternar-tema]'); if (a) tema(raiz.dataset.theme === 'escuro' ? 'claro' : 'escuro');
    });
  }

  /** Toast por 6 s. acao = { rotulo, fn } opcional (ex.: Desfazer). */
  function toast(texto, { tipo = 'sucesso', acao = null, area = document.getElementById('toasts') } = {}) {
    if (!area) return;
    const el = document.createElement('div');
    el.className = 'dp-toast dp-toast--' + tipo;
    el.setAttribute('role', 'status');
    el.innerHTML = icon(tipo === 'erro' ? 'erro' : tipo === 'info' ? 'info' : 'sucesso') + '<span class="dp-toast__texto"></span>';
    el.querySelector('.dp-toast__texto').textContent = texto;
    let fechar;
    if (acao) {
      const b = document.createElement('button');
      b.className = 'dp-toast__acao'; b.type = 'button'; b.textContent = acao.rotulo;
      b.addEventListener('click', () => { acao.fn(); fechar(); });
      el.appendChild(b);
    }
    area.appendChild(el);
    fechar = () => { el.classList.add('is-saindo'); setTimeout(() => el.remove(), 200); };
    setTimeout(fechar, 6000);
  }

  window.DP = { tema, iniciar, toast, icon, hydrate };
})();
