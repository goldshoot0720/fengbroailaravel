/* @ffmpeg/core single-thread build. The selected File stays in this worker. */
self.onmessage = async ({ data }) => {
    try {
        const core = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd/ffmpeg-core';
        importScripts(core + '.js');
        const ffmpeg = await self.createFFmpegCore({
            mainScriptUrlOrBlob: core + '.js#' + btoa(JSON.stringify({ wasmURL: core + '.wasm' })),
        });
        let missingAudio = false;
        ffmpeg.setLogger(({ message }) => {
            if (/matches no streams|does not contain any stream/i.test(message)) missingAudio = true;
        });
        ffmpeg.setProgress(({ progress }) => {
            if (Number.isFinite(progress)) self.postMessage({ percent: Math.max(0, Math.min(99, Math.round(progress * 100))) });
        });
        ffmpeg.FS.mkdir('/media');
        const blobs = [{ name: 'source', data: data.file }];
        let args = ['-i', '/media/source', '-map', '0:a:0', '-vn', '-c:a', 'libmp3lame', '-q:a', '2', 'output.mp3'];
        let output = 'output.mp3';
        if (data.srt) {
            blobs.push({ name: 'subtitles.srt', data: new Blob([data.srt]) });
            args = ['-i', '/media/source', '-i', '/media/subtitles.srt', '-map', '0:v:0', '-map', '0:a?', '-map', '1:s:0', '-c', 'copy', '-c:s', 'mov_text', '-movflags', '+faststart', 'output.mp4'];
            output = 'output.mp4';
        }
        ffmpeg.FS.mount(ffmpeg.FS.filesystems.WORKERFS, { blobs }, '/media');
        ffmpeg.exec(...args);
        if (ffmpeg.ret !== 0) throw new Error(missingAudio ? '這個檔案沒有音軌。' : '無法處理這個影音檔案。');
        const bytes = ffmpeg.FS.readFile(output);
        if (!bytes.length) throw new Error('沒有產生輸出檔。');
        self.postMessage({ bytes }, [bytes.buffer]);
    } catch (error) {
        self.postMessage({ error: error.message || '無法載入轉檔元件。' });
    }
};
