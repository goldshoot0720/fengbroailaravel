const endpoint = 'https://api.assemblyai.com/v2';
const codes = { chinese: 'zh', english: 'en', japanese: 'ja', korean: 'ko' };

export async function recognizeSubtitles(audio, key, language, signal, status) {
    if (!key.trim()) throw new Error('請輸入 AssemblyAI API 金鑰。');
    async function request(path, options = {}) {
        const response = await fetch(endpoint + path, {
            ...options, signal, credentials: 'omit', redirect: 'error', cache: 'no-store',
            headers: { Authorization: key.trim(), ...options.headers },
        });
        if ([401, 403].includes(response.status)) throw new Error('AssemblyAI 拒絕此金鑰，請確認後再試。');
        if (response.status === 429) throw new Error('AssemblyAI 已達用量限制，請稍後再試。');
        if (!response.ok) throw new Error('AssemblyAI 請求失敗（HTTP ' + response.status + '）');
        return response;
    }
    status('正在將音訊上傳至 AssemblyAI…');
    const upload = await (await request('/upload', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: audio })).json();
    if (!upload.upload_url) throw new Error('上傳音訊失敗。');
    const options = language === 'auto' ? { language_detection: true } : { language_code: codes[language] };
    let job = await (await request('/transcript', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audio_url: upload.upload_url, speech_models: ['universal-2'], ...options }) })).json();
    if (!job.id) throw new Error('未取得字幕作業編號。');
    const path = '/transcript/' + encodeURIComponent(job.id);
    while (['queued', 'processing'].includes(job.status)) {
        status(job.status === 'queued' ? 'AssemblyAI 排隊中…' : 'AssemblyAI 辨識中…');
        await new Promise(resolve => setTimeout(resolve, 2500));
        job = await (await request(path)).json();
    }
    if (job.status !== 'completed') throw new Error('字幕辨識失敗，請確認音訊含有語音。');
    const srt = (await (await request(path + '/srt')).text()).trim();
    if (!/\d{2}:\d{2}:\d{2}[,.]\d{3} --> /.test(srt)) throw new Error('這段音訊沒有可用字幕。');
    return srt;
}
