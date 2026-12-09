<section id="ytbiliTool" class="card workspace-fields" aria-labelledby="ytbiliHeading">
    <h2 id="ytbiliHeading" class="card-title">影音轉檔</h2>
    <div class="workspace-row" aria-label="轉檔來源" role="group">
        <button class="btn" type="button" data-source="url" aria-pressed="true">影片網址</button>
        <button class="btn" type="button" data-source="file" aria-pressed="false">本機檔案</button>
    </div>
    <section data-panel="url" class="workspace-fields">
        <div class="workspace-columns">
            <div class="workspace-fields">
                <h3>YouTube / Bilibili</h3>
                <label class="workspace-field">網址組數
                    <select class="form-control" data-count><option value="1">1 組</option><option value="3">3 組</option><option value="7">7 組</option></select>
                </label>
                <div data-inputs class="workspace-fields">
                    <?php for ($i = 0; $i < 7; $i++): ?>
                    <label class="workspace-field" <?= $i ? 'hidden' : '' ?>>影片網址<?= $i ? ' ' . ($i + 1) : '' ?>
                        <input class="form-control" type="url" inputmode="url" placeholder="https://…" autocomplete="off">
                    </label>
                    <?php endfor; ?>
                </div>
                <button type="button" class="btn btn-ghost" data-clear-inputs>清除網址</button>
            </div>
            <div class="workspace-fields">
                <h3>輸出與下載</h3>
                <label class="workspace-field">輸出格式<select class="form-control" data-format><option value="mp3">MP3 音訊</option><option value="mp4">MP4 影片</option></select></label>
                <label class="workspace-field" data-quality-wrap hidden>影片畫質<select class="form-control" data-quality><option>1080p</option><option>720p</option></select></label>
                <details><summary>YouTube Cookies（選填）</summary>
                    <label class="workspace-field">Netscape cookies.txt<textarea data-cookies class="form-control" rows="3" spellcheck="false"></textarea></label>
                    <label class="workspace-field">從檔案讀取<input type="file" accept=".txt,text/plain" data-cookie-file></label>
                    <button type="button" class="btn btn-ghost" data-clear-cookies>清除 Cookies</button>
                </details>
                <button type="button" class="btn btn-primary" data-convert>轉成 MP3</button>
                <div class="workspace-row"><span data-env class="workspace-muted"></span><button type="button" class="btn btn-sm" data-refresh>重新檢查</button></div>
            </div>
        </div>
        <p role="status" data-status></p>
        <progress aria-label="下載進度" max="100" hidden></progress>
        <p class="workspace-error" data-error role="alert"></p>
        <details><summary>記錄</summary><pre data-log></pre></details>
        <details><summary>最近瀏覽紀錄</summary>
            <label class="workspace-field">填入位置<select class="form-control" data-target></select></label>
            <ul class="workspace-history" data-history></ul>
            <button type="button" class="btn btn-ghost" data-clear-history>清空瀏覽紀錄</button>
        </details>
    </section>
    <section data-panel="file" class="workspace-fields" hidden>
        <h3>本機影音轉 MP3</h3>
        <p class="workspace-muted">檔案在這台裝置上轉換。首次使用會載入轉檔元件。</p>
        <label class="workspace-field">選擇檔案<input class="form-control" type="file" accept="audio/*,video/*,.mkv,.mov,.avi,.flac,.opus,.aac,.m4v" data-local-file></label>
        <div class="workspace-row">
            <button type="button" class="btn btn-primary" data-local-start disabled>轉成 MP3 並下載</button>
            <button type="button" class="btn btn-ghost" data-local-cancel hidden>取消</button>
            <a class="btn" data-local-result hidden>再次下載 MP3</a>
        </div>
        <p role="status" data-local-status></p>
    </section>
</section>
<script type="module" src="assets/js/tool-ytbili.js?v=20261209"></script>
