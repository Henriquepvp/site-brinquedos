(() => {
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const categories = Array.isArray(window.PRODUCT_CATEGORIES) ? window.PRODUCT_CATEGORIES : [];
  const config = window.SITE_CONFIG || {};
  const grid = document.querySelector('#product-grid');
  const filters = document.querySelector('#catalog-filters');
  const count = document.querySelector('#result-count');
  let activeCategory = 'todos';

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const categoryName = (id) => categories.find((item) => item.id === id)?.label || 'Atração';
  const configuredPhone = String(config.whatsappNumber || '').replace(/\D/g, '');
  const toWa = (message) => `https://wa.me/${configuredPhone}?text=${encodeURIComponent(message)}`;

  function quoteHref(message) {
    return configuredPhone ? toWa(message) : '#contato';
  }

  function renderFilters() {
    if (!filters) return;
    filters.innerHTML = categories.map((category) => `<button class="filter-button" type="button" data-filter="${escapeHtml(category.id)}" aria-pressed="${category.id === activeCategory}">${escapeHtml(category.label)}</button>`).join('');
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      activeCategory = button.dataset.filter;
      filters.querySelectorAll('[data-filter]').forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
      renderProducts();
    });
  }

  function renderProducts() {
    if (!grid) return;
    const filtered = activeCategory === 'todos' ? products : products.filter((product) => product.category === activeCategory);
    grid.innerHTML = filtered.map((product) => {
      const message = (config.productMessage || 'Olá! Tenho interesse em {product}.').replace('{product}', product.name);
      return `<article class="product-card">
        <div class="product-image"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}" loading="lazy" decoding="async"><span class="product-category">${escapeHtml(categoryName(product.category))}</span></div>
        <div class="product-body"><h3>${escapeHtml(product.name)}</h3><p class="product-description">${escapeHtml(product.description)}</p><div class="product-foot"><span class="product-price">Consulte disponibilidade e orçamento</span><a class="product-link" data-product-quote href="${escapeHtml(quoteHref(message))}" ${configuredPhone ? 'target="_blank" rel="noopener noreferrer"' : `aria-label="${escapeHtml(product.name)}: consulte a seção de contato; WhatsApp aguardando confirmação"`}>Consultar <span aria-hidden="true">↗</span></a></div></div>
      </article>`;
    }).join('');
    if (count) count.textContent = `${filtered.length} ${filtered.length === 1 ? 'atração' : 'atrações'}`;
  }

  function configureQuoteLinks() {
    const status = document.querySelector('#contact-status');
    document.querySelectorAll('[data-quote]').forEach((link) => {
      if (configuredPhone) {
        link.href = toWa(config.whatsappMessage || 'Olá! Gostaria de solicitar um orçamento.');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.removeAttribute('aria-describedby');
      } else {
        link.href = '#contato';
        link.setAttribute('aria-describedby', 'contact-status');
      }
    });
    if (status) {
      if (configuredPhone) {
        status.textContent = 'Você será direcionado ao WhatsApp para conversar sobre seu evento.';
      } else {
        status.textContent = 'Canal de WhatsApp aguardando confirmação do número público de atendimento.';
      }
    }
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('[data-category-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.categoryFilter;
      renderFilters();
      renderProducts();
      document.querySelector('#atracoes')?.scrollIntoView({behavior: 'smooth'});
    });
  });

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());
  configureQuoteLinks();
  renderFilters();
  renderProducts();
})();
