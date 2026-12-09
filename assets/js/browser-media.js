export function processMedia(file, { srt, signal, onProgress } = {}) {
    return new Promise((resolve, reject) => {
        if (!file?.size) throw new Error('檔案是空的，請重新選擇。');
        signal?.throwIfAborted();
        const worker = new Worker(new URL('./local-media-worker.js', import.meta.url));
        function finish(action, value) {
            signal?.removeEventListener('abort', abort);
            worker.terminate();
            action(value);
        }
        const abort = () => finish(reject, new DOMException('已取消轉檔。', 'AbortError'));
        signal?.addEventListener('abort', abort, { once: true });
        worker.onerror = () => finish(reject, new Error('無法載入轉檔元件，請確認網路連線後重試。'));
        worker.onmessage = ({ data }) => {
            if (data.error) finish(reject, new Error(data.error));
            else if (data.bytes) finish(resolve, new Blob([data.bytes], { type: srt ? 'video/mp4' : 'audio/mpeg' }));
            else onProgress?.(data.percent);
        };
        worker.postMessage({ file, srt });
    });
}
