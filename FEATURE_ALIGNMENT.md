# 功能對齊清單（fengbroaiappwrite → fengbroailaravel）

### 2026-12-09 工作區、下載與字幕

對照 [Appwrite 94a5797](https://github.com/goldshoot0720/fengbroaiappwrite/commit/94a5797)。Laravel 工作區沿用陶土與暖紙色，統一標題、頁寬、間距和操作按鈕。文件的本機附件透過下載端點傳送，離線與找不到頁面時也提供返回操作。

影音轉檔可切換 1、3、7 組網址，從本機紀錄填回指定欄位，並查看來源與檔案接收進度。本機影音可在瀏覽器轉成 MP3。影片合併支援 Whisper 與 AssemblyAI 字幕，後者可預覽、辨識完整音軌、下載 SRT 及嵌入 MP4 字幕軌。AssemblyAI 需要使用者在頁面上提供金鑰。新聞標題欄每次開啟時留白，已搜尋的詞可從紀錄重新查詢。

### 2026-11-27 鋒兄購物清單

對照 [Appwrite 購物清單](https://github.com/goldshoot0720/fengbroaiappwrite/blob/6c6c899f65808c4cdafd48292d8ef617d51e5966/components/modules/ShoppingListManagement.tsx)。手機與平板用卡片，寬版用欄位清單。兩種版面共用新增、編輯與複製表單，可選擇裝置照片或貼上圖片網址，並套用既有商品名稱、商店與取貨方式。

「今天要買」與「未來 3 天」分開計數，重新整理保留搜尋及狀態，批次選取只保留畫面上的商品。台幣預算以外幣單價乘上數量後換算。CSV 預覽支援含逗號、引號及多行備註的匯入與匯出。

### 2026-11-27 鋒兄食品

對照 [Appwrite 食品模組](https://github.com/goldshoot0720/fengbroaiappwrite/blob/6c6c899f65808c4cdafd48292d8ef617d51e5966/components/modules/FoodManagement.tsx)。視窗未滿 1100 像素時顯示卡片，較寬時顯示表格。兩者共用同一筆食品資料與選取狀態，縮放時可接續操作。桌面可直接修改列內欄位，手機可開啟編輯表單。

點選庫存摘要可篩出已過期、今天到期、三天內到期或剩一件以下的食品。搜尋與日期篩選會保存在網址，批次操作只選取目前顯示的項目。調整數量會同步更新估值與低庫存統計，快速新增依台北日曆計算到期日。食品與商店欄位可選用既有名稱，月份選單僅列出所選年份有資料的月份，匯出選單提供 Appwrite 格式 CSV。

### 2026-11-27 鋒兄例行

對照 [Appwrite 版 6c6c899](https://github.com/goldshoot0720/fengbroaiappwrite/tree/6c6c899f65808c4cdafd48292d8ef617d51e5966)。桌面與手機共用新增、編輯表單。清單可搜尋名稱與備註、依日期／連結／圖片篩選及切換列表或卡片。搜尋與檢視條件可隨網址保存。

本週紀錄按台北時間從週一計算，包含每項最近三次的完成日期。日期遞移會先確認，並核對資料庫中的三個日期；同時操作或重複送出時不會再次搬動紀錄。

### 2026-11-27 操作與行情

本次比對 [Appwrite 版 826655a](https://github.com/goldshoot0720/fengbroaiappwrite/tree/826655ae4ddb1a40c4d3c4129c17fe250b2c9502)。

- 共用導覽支援搜尋分類、名稱與用途，桌面可按 Ctrl／⌘ K，手機由「更多」進入。
- 筆記圖庫與清單依顯示寬度、換行判斷展開按鈕，複製時保留完整內容。
- 金融報價採用交易時段的昨收與漲跌，區分交易市場的漲跌色，並以既有週線計算近 26 個已結束日曆週的收盤高低。自訂 CNBC 指數、期貨及加密貨幣可對應 Yahoo 圖表代碼。

### 2026-09-06 補齊項目

- **底部分頁分類記憶上次子選單**：手機底欄「生活／媒體／工具」分頁改記住各分類最後一次點進去的頁面（`fengbro_last_group_*`），不再永遠跳回分類第一項（對齊 Appwrite `lib/menuSubmenuHistory.ts` 的分類級記憶，PHP 版無 SPA 分頁殼層，改實作在 `includes/mobile-nav.php` + `includes/sidebar.php` 的 `handleGroupTabNav`）
- **鋒兄常用搜尋式網站選取器**：新增／編輯常用帳號時，網站欄位改成單一文字輸入框＋`<datalist>`（`fengbroSiteNames`），輸入時可原生搜尋既有網站名稱，不必再從落落長的下拉選單裡找；同時移除舊的「選擇網站／自行輸入」雙欄位切換邏輯（對齊 Appwrite `components/ui/site-name-picker.tsx` 的可搜尋選取器，PHP 版以原生 `datalist` 達到等效體驗）

## 核心業務模組

| Appwrite 模組 | PHP 頁面 | 狀態 |
|---|---|---|
| Home（含精簡／完整儀表） | `pages/home.php` | 完成（合併儀表、記住上次視圖、tube/金融今日關閉） |
| Dashboard | `pages/dashboard.php` | 完成（做為首頁「完整儀表」片段載入；獨立選單已移除） |
| Subscription | `pages/subscription.php` | 完成 |
| Trial / first purchase | `pages/trialpurchase.php` | 完成（服務分組、狀態篩選、CSV） |
| Reinstall | `pages/reinstall.php` | 完成（Win／Mac、序號遮罩、查看密碼、訂閱週期與費用、CSV） |
| Quota | `pages/quota.php` | 完成 |
| Shopping list | `pages/shoppinglist.php` | 完成（CRUD、複製、刪除確認、篩選、CSV、3 天內到期窗口） |
| Udemy | `pages/udemy.php` | 完成（依講師／課程名稱／語言／框架／技術／收看狀態分類、群組觀看比重、CRUD、複製、多選刪除、CSV、一鍵備份） |
| Food | `pages/food.php` | 完成 |
| Notes / Article | `pages/notes.php` | 完成 |
| Common accounts | `pages/favorites.php` | 完成 |
| Images | `pages/images.php` | 完成（批次快取） |
| Videos | `pages/videos.php` | 完成（批次快取、播放器截圖） |
| Music + lyrics | `pages/music.php` | 完成 |
| Documents | `pages/documents.php` | 完成（批次快取） |
| Podcast | `pages/podcast.php` | 完成 |
| Bank | `pages/bank.php` | 完成（刪除確認字串） |
| Routine | `pages/routine.php` | 完成 |
| Settings | `pages/settings.php` | 完成（通知自檢、離線快取、區段摺疊、選單 CSV／ZIP 一鍵備份還原） |
| About | `pages/about.php` | 完成 |

## 工具模組（Tools）

| Appwrite 工具 | PHP 入口 `?tool=` | 狀態 |
|---|---|---|
| 鋒兄比價 BigGo | `price` | 完成 |
| ManualPriceTracker | `manual` | 完成（**伺服器 manualprice 表為準**，跨瀏覽器同步；localStorage 降為離線快取與首次遷移來源 + CSV + 商品／紀錄全選刪除） |
| 手機比價 landtop+jyes | `phone` | 完成（獨立分頁、快照、歷史 CSV 匯出/匯入） |
| 鋒兄Tube | `tube` | 完成（頻道 CSV；**tubechannel 表取代 JSON**，舊 JSON 首次自動遷移；CSV 匯入無有效頻道會明確報錯；頻道全選刪除） |
| 鋒兄金融 | `finance` | 完成（1Y/5Y/10Y、自訂 CSV、解析名稱、**精選焦點最多 9**、連結圖片、YouTube/Bilibili/自訂網址；**financeinstrument 表以 imageUrl1..3／linkUrl1..3 同步**；自訂標的全選刪除） |
| 鋒兄新聞 + 便當 | `news` | 完成 |
| PNG/JPEG 轉換 | `image-convert` | 完成 |
| ImageVoiceVideo | `image-voice` | 完成（多語 TTS、翻譯、人臉選聲、一鍵 MP4） |
| VideoMerge + Whisper | `video-merge` | 完成（ffmpeg 合併、抽音、Whisper 多語、字幕燒錄） |
| YT/Bilibili 轉檔 | `yt-bili` | 完成（yt-dlp + ffmpeg） |

## 通知 / PWA / 語音

| 功能 | 狀態 |
|---|---|
| Resend 到期通知 | 完成 |
| 通知設定密碼 | 完成（可選通知密碼，儲存／變更 RESEND／BigGo 金鑰需驗證；對齊 notification-settings，Cron 不受阻擋） |
| Resend 設定 CSV | 完成（支援 21 組金鑰＋收件 Email 的儲存、匯入、匯出及通知；匯入先預覽並依收件 Email 合併：同 Email 覆蓋、新 Email 補位；需通知密碼） |
| Web Push | 完成 |
| 通知自檢 notif_diag | 完成 |
| 到期提醒窗口 | 完成（訂閱/試用首購/購物清單/額度非 AI 剩 0~3 天、食品 0~7 天、額度 AI 一週/一月前一天與當天；完整儀表每日本機通知 + 推播彙總） |
| PWA / Service Worker | 完成 |
| 語音導航與表單填寫 | 完成（含工具子頁導向） |
| 主題 system/light/dark | 完成 |
| 選單備份／還原 | 完成（設定頁一鍵匯出／匯入所有 CSV，或連同媒體 ZIP；新聞來源從本機 localStorage 一併打包） |
| 搜尋列 Enter／提交 | 完成（`role="search"` 表單，Enter 與提交按鈕同一條路徑，略過 IME composing） |

## 網站統計 / 關於頁

| 功能 | 狀態 |
|---|---|
| 進站人次（每 session 一次） | 完成（sitevisit 表、`stats_api.php?action=site_visit`） |
| 連續進站天數（台北日曆日） | 完成（斷一天重算，顯示今天／昨天才保留） |
| 選單使用 Top 5 | 完成（menuusage 表，點選選單時累加） |
| 銀行總存款歷史極值與比上次比對 | 完成（localStorage 快照，對齊 useBankSessionCompare） |
| 網站營運天數（2025-09-28 起算） | 完成 |
| 關於頁統計 banner 與統計區 | 完成 |
| 設定頁初始化 sitevisit / menuusage | 完成 |

## 刻意不移植（架構專屬）

- Appwrite 帳號動態切換、create-table SSE
- PlumberTycoon / CatShowcase / CEOProfile
- Appwrite Storage SDK / multipart 雲端影片管線
- React/shadcn 一比一 UI
- Vercel 上自動下載 yt-dlp 的 serverless 特化
- **鋒兄額度自動同步**（2026-09-05／09-06 新增）：Appwrite 版陸續加上從 Claude Code CLI 憑證檔、ChatGPT accessToken（PIN 保護）、OiiOii/LitMedia/MindVideo 等作者自有服務的公開 GitHub Actions 報表自動回填額度。這些讀取路徑綁定作者本人的本機憑證與私有 Actions 產物網址，換一台機器或另一個使用者就失去意義，PHP 版維持手動輸入＋CSV 匯入匯出（`pages/quota.php`）
- **播客 Spotify 版型切換**（2026-09-04 新增）：Appwrite 版新增可切換的 Spotify 節目版面（`SpotifyPodcastShow.tsx`，366 行元件＋版型切換器），屬視覺骨架級改動；PHP 版播客頁維持既有卡片版型，未跟進切換兩種版型

## 執行環境依賴

| 能力 | 需求 |
|---|---|
| YT 轉檔 / 合併 / 抽音 / 圖+語音合成 | `ffmpeg`（`FFMPEG_PATH`） |
| YT/B 站下載 | `yt-dlp`（`YT_DLP_PATH`） |
| Google 多語 TTS / 翻譯 | 外網 |
| SAPI 備援 TTS | Windows 語音套件 |
| Whisper | 瀏覽器 WASM + 可選伺服器抽音 |
| 人臉選聲 | 瀏覽器 CDN face-api |

## 結論

**狀態：完成（DONE）**

在「PHP + MySQL 個人作業中橞」範圍內，可移植的 Appwrite 功能模組已對齊完成，含 2026-09-06 的底部分頁分類記憶上次子選單與鋒兄常用可搜尋式網站選取器。  
刻意不移植項目見上表；其餘缺口屬執行環境或第三方服務限制，不屬功能未做。
