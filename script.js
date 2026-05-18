const revealItems = document.querySelectorAll('[data-reveal]');
const telegramSearchForm = document.querySelector('[data-telegram-search]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
    rootMargin: '0px 0px -48px 0px'
  });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

if (telegramSearchForm) {
  const botUrl = 'https://t.me/TicketRailwayBot';
  const fromSelect = telegramSearchForm.elements.from;
  const toSelect = telegramSearchForm.elements.to;
  const dateInput = telegramSearchForm.elements.date;
  const status = telegramSearchForm.querySelector('[data-search-status]');
  const swapButton = telegramSearchForm.querySelector('[data-swap-route]');

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const compactDate = (value) => value.replaceAll('-', '');
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 6);

  dateInput.min = formatDate(new Date());
  dateInput.value = formatDate(defaultDate);

  swapButton.addEventListener('click', () => {
    const previousFrom = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;
    status.textContent = '';
  });

  telegramSearchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (fromSelect.value === toSelect.value) {
      status.textContent = 'Qayerdan va qayerga bir xil bo‘lmasin.';
      return;
    }

    if (!dateInput.value) {
      status.textContent = 'Sanani tanlang.';
      return;
    }

    const payload = `search_${fromSelect.value}_${toSelect.value}_${compactDate(dateInput.value)}`;
    const deepLink = `${botUrl}?start=${encodeURIComponent(payload)}`;

    status.textContent = '';
    window.open(deepLink, '_blank', 'noopener,noreferrer');
  });
}
