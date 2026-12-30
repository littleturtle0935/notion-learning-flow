async function showVisits() {
  const panel = document.querySelector('#visitStats');
  const endpoint = panel.dataset.endpoint;
  if (!endpoint || location.origin !== 'https://littleturtle0935.github.io') return;

  const url = new URL(location.href);
  const preference = url.searchParams.get('count-me');
  const key = 'notion-learning-flow:exclude-visit';
  let excluded = preference === 'no';
  try {
    if (preference === 'no') localStorage.setItem(key, '1');
    else if (preference === 'yes') localStorage.removeItem(key);
    excluded = localStorage.getItem(key) === '1';
    if (preference === 'no' || preference === 'yes') {
      url.searchParams.delete('count-me');
      history.replaceState(history.state, '', url);
    }
  } catch {
    // The link still excludes this visit when browser storage is unavailable.
  }

  try {
    const response = await fetch(endpoint, {method: excluded ? 'GET' : 'POST', credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!response.ok) throw new Error('Counter unavailable');
    const data = await response.json();
    const format = new Intl.NumberFormat('zh-TW');
    panel.querySelector('#viewsToday').textContent = format.format(data.today);
    panel.querySelector('#viewsTotal').textContent = format.format(data.total);
  } catch {
    panel.querySelector('#viewsStatus').textContent = '瀏覽統計暫時無法載入';
  }
  panel.hidden = false;
}

showVisits();
