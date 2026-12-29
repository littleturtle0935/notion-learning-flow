async function showVisits() {
  const panel = document.querySelector('#visitStats');
  const endpoint = panel.dataset.endpoint;
  if (!endpoint || location.origin !== 'https://littleturtle0935.github.io') return;

  try {
    const response = await fetch(endpoint, {method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!response.ok) throw new Error('Counter unavailable');
    const data = await response.json();
    const format = new Intl.NumberFormat('zh-TW');
    const tbody = panel.querySelector('tbody');
    for (const {date, views} of data.days) {
      const row = tbody.insertRow();
      row.insertCell().textContent = date;
      row.insertCell().textContent = format.format(views);
    }
    panel.querySelector('#viewsToday').textContent = format.format(data.today);
    panel.querySelector('#viewsTotal').textContent = format.format(data.total);
  } catch {
    panel.querySelector('#viewsStatus').textContent = '瀏覽統計暫時無法載入';
  }
  panel.hidden = false;
}

showVisits();
