const root = document.getElementById('ytbiliTool');
const get = name => root.querySelector('[data-' + name + ']');
const fields = [...get('inputs').querySelectorAll('input')];
const inputsVisible = () => fields.slice(0, Number(get('count').value));
const prefix = 'fengbro.tools.ytbili.';
const progress = root.querySelector('progress');
let converting = false;
let available = false;
let localJob;
let resultUrl;

function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
    catch { return fallback; }
}
function write(key, value) {
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); } catch { /* Storage is optional. */ }
}
function normalized(value) {
    try {
        const url = new URL(value);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
            !/(^|\.)(youtube\.com|bilibili\.com|b23\.tv|youtu\.be)$/i.test(url.hostname)) return '';
        if (/(^|\.)(bilibili\.com|b23\.tv)$/.test(url.hostname)) {
            for (const key of [...url.searchParams.keys()]) {
                if (/^(spm_id_from|from_spmid|vd_source|share_source|share_medium|share_plat|share_session_id|unique_k)$/.test(key)) url.searchParams.delete(key);
            }
        }
        return url.href;
    } catch { return ''; }
}
const savedHistory = read('history', []);
let history = Array.isArray(savedHistory) ? [...new Set(savedHistory.map(normalized).filter(Boolean))].slice(0, 20) : [];
function button(text, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'btn btn-sm';
    el.textContent = text;
    el.addEventListener('click', action);
    return el;
}
function renderHistory() {
    const list = get('history');
    list.replaceChildren();
    if (!history.length) list.textContent = '目前沒有瀏覽紀錄。';
    get('clear-history').disabled = !history.length;
    for (const url of history) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = url;
        link.setAttribute('aria-label', '開啟原影片：' + url);
        const fill = button('填入', () => {
            const field = fields[Number(get('target').value)];
            field.value = url;
            field.focus();
            saveSettings();
        });
        fill.setAttribute('aria-label', '填入網址 ' + (Number(get('target').value) + 1) + '：' + url);
        const remove = button('移除', () => updateHistory(history.filter(item => item !== url)));
        row.append(link, fill, remove);
        list.append(row);
    }
}
function updateHistory(items) {
    history = [...new Set(items)].slice(0, 20);
    write('history', history);
    renderHistory();
}
function remember(values) {
    updateHistory([...values.map(normalized).filter(Boolean), ...history]);
}
function saveSettings() {
    write('settings', { count: get('count').value, format: get('format').value, quality: get('quality').value, urls: fields.map(field => field.value) });
}
function updateInputs() {
    const count = Number(get('count').value);
    const current = Math.min(Number(get('target').value), count - 1);
    fields.forEach((field, i) => { field.parentElement.hidden = i >= count; });
    get('target').replaceChildren(...inputsVisible().map((_, i) => new Option('網址 ' + (i + 1), String(i))));
    get('target').value = String(current);
    get('quality-wrap').hidden = get('format').value !== 'mp4';
    get('convert').textContent = '轉成 ' + get('format').value.toUpperCase();
    renderHistory();
}
function download(blob, name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
async function refresh() {
    get('env').textContent = '正在檢查伺服器…';
    try {
        const response = await fetch('media_tools_api.php?action=status');
        const env = await response.json();
        available = !!env.available;
        get('env').textContent = available ? '伺服器已就緒' : (env.installHint || ['伺服器缺少轉檔元件']).join(' ');
    } catch {
        available = false;
        get('env').textContent = '無法檢查伺服器，請重試。';
    }
    get('convert').disabled = converting || !available;
}
async function receive(response) {
    let remainder = '', info, bytes = 0, done = false;
    const chunks = [];
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    function event(data) {
        if (data.type === 'error') throw new Error(data.message);
        if (data.type === 'log') get('log').textContent = (get('log').textContent + data.line + '\n').slice(-32000);
        if (data.type === 'status') {
            get('status').textContent = data.message;
            if (Number.isFinite(data.percent)) progress.value = data.percent;
            else progress.removeAttribute('value');
        }
        if (data.type === 'file_start') {
            info = data;
            progress.value = 0;
            get('status').textContent = '正在接收 ' + info.filename;
        }
        if (data.type === 'file_chunk') {
            const chunk = Uint8Array.from(atob(data.data), char => char.charCodeAt(0));
            chunks.push(chunk);
            bytes += chunk.byteLength;
            progress.value = bytes / info.size * 100;
        }
        if (data.type === 'done') done = true;
    }
    try {
        while (true) {
            const next = await reader.read();
            if (next.done) break;
            const lines = (remainder + next.value).split('\n');
            remainder = lines.pop();
            for (const line of lines) if (line.trim()) event(JSON.parse(line));
        }
        if (remainder.trim()) event(JSON.parse(remainder));
    } finally { await reader.cancel(); }
    if (!done || !info || !bytes || bytes !== info.size) throw new Error('下載中斷，請重新轉檔。');
    download(new Blob(chunks), info.filename);
    get('status').textContent = '已下載 ' + info.filename + '（成功 ' + info.success + ' / ' + info.total + '）';
}
async function convert() {
    if (converting) return;
    const urls = inputsVisible().map(field => field.value.trim()).filter(Boolean);
    get('error').textContent = '';
    if (!urls.length || urls.some(url => !normalized(url))) {
        get('error').textContent = '請輸入有效的 YouTube 或 Bilibili 網址。';
        return;
    }
    converting = true;
    remember(urls);
    get('convert').disabled = true;
    progress.hidden = false;
    progress.removeAttribute('value');
    get('status').textContent = '準備轉檔…';
    get('log').textContent = '';
    try {
        const response = await fetch('media_tools_api.php?action=ytbili_convert', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/x-ndjson' },
            body: JSON.stringify({ urls, format: get('format').value, mp4Quality: get('quality').value, cookies: get('cookies').value }),
        });
        if (!response.ok || !response.headers.get('Content-Type')?.includes('application/x-ndjson')) {
            const problem = await response.json().catch(() => ({}));
            throw new Error(problem.error || '伺服器無法轉檔（HTTP ' + response.status + '）');
        }
        await receive(response);
    } catch (error) {
        get('error').textContent = error.message;
        get('status').textContent = '';
    } finally {
        converting = false;
        progress.hidden = true;
        get('convert').disabled = !available;
    }
}
const settings = read('settings', {}) || {};
if (['1','3','7'].includes(settings.count)) get('count').value = settings.count;
if (settings.format === 'mp4') get('format').value = 'mp4';
if (settings.quality === '720p') get('quality').value = '720p';
fields.forEach((field, i) => {
    field.value = typeof settings.urls?.[i] === 'string' ? settings.urls[i] : '';
    field.addEventListener('input', saveSettings);
    field.addEventListener('blur', () => remember([field.value]));
    field.addEventListener('paste', event => {
        const lines = event.clipboardData.getData('text').trim().split(/\r?\n/);
        if (lines.length <= 1) return;
        event.preventDefault();
        lines.slice(0, 7 - i).forEach((line, offset) => fields[i + offset].value = line.trim());
        get('count').value = String(i + lines.length <= 3 ? 3 : 7);
        updateInputs();
        remember(lines);
        saveSettings();
    });
});
for (const name of ['count', 'format', 'quality']) get(name).onchange = () => { updateInputs(); saveSettings(); };
get('target').onchange = renderHistory;
get('clear-history').onclick = () => updateHistory([]);
get('clear-inputs').onclick = () => { fields.forEach(field => field.value = ''); saveSettings(); };
try { get('cookies').value = localStorage.getItem(prefix + 'cookies') || ''; } catch { /* Optional storage. */ }
get('cookies').oninput = () => {
    try { localStorage.setItem(prefix + 'cookies', get('cookies').value); } catch { /* Optional storage. */ }
};
get('cookie-file').onchange = async () => {
    const file = get('cookie-file').files[0];
    if (file) { get('cookies').value = await file.text(); get('cookies').oninput(); }
};
get('clear-cookies').onclick = () => { get('cookies').value = ''; get('cookie-file').value = ''; get('cookies').oninput(); };
get('refresh').onclick = refresh;
get('convert').onclick = convert;
root.querySelectorAll('[data-source]').forEach(tab => tab.onclick = () => {
    root.querySelectorAll('[data-source]').forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    root.querySelectorAll('[data-panel]').forEach(panel => panel.hidden = panel.dataset.panel !== tab.dataset.source);
});
function clearLocalResult() {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = null;
    get('local-result').hidden = true;
}
get('local-file').onchange = () => {
    clearLocalResult();
    get('local-start').disabled = !get('local-file').files.length;
    get('local-status').textContent = '';
};
get('local-start').onclick = async () => {
    const file = get('local-file').files[0];
    if (!file || localJob) return;
    localJob = new AbortController();
    get('local-file').disabled = get('local-start').disabled = true;
    get('local-cancel').hidden = false;
    get('local-status').textContent = '載入本機轉檔元件…';
    clearLocalResult();
    try {
        const { processMedia } = await import('./browser-media.js');
        const blob = await processMedia(file, { signal: localJob.signal, onProgress: n => get('local-status').textContent = '轉檔中 ' + n + '%' });
        resultUrl = URL.createObjectURL(blob);
        const link = get('local-result');
        link.href = resultUrl;
        link.download = file.name.replace(/\.[^.]+$/, '') + '.mp3';
        link.hidden = false;
        link.click();
        get('local-status').textContent = '已完成轉檔並開始下載。';
    } catch (error) { get('local-status').textContent = error.message; }
    finally {
        localJob = null;
        get('local-start').disabled = get('local-file').disabled = false;
        get('local-cancel').hidden = true;
    }
};
get('local-cancel').onclick = () => localJob?.abort();
updateInputs();
refresh();
