/*
 * Bilingual dictionary for the landing page (LP2).
 *
 * The copy is FROZEN by the workorder (docs/workorders/LP2-lite-landing-page-copy-layout.md
 * §2, which replaces LP1 §2) — both languages are final marketing copy in the Taiwanese
 * corporate register Billy asked for, not placeholders. Do not "improve" a string here
 * without a new ruling.
 *
 * Three attribute hooks, all applied by `applyTranslations` — every one of them writes
 * text, never markup, so no dictionary string can turn into HTML:
 *   data-i18n       -> textContent (also works on SVG <text>)
 *   data-i18n-alt   -> alt attribute
 *   data-i18n-aria  -> aria-label attribute
 * plus <title>, <meta name="description"> and <html lang>.
 *
 * The page furniture that is NOT in here is the furniture §3 leaves untranslated: the
 * language buttons' own labels are keyed but identical in both, the hero chips, the
 * seven mono section captions, the Email label and the copyright line.
 *
 * `translations` is exported so a check script can diff the two key sets.
 */

export const translations = {
  'zh-TW': {
    'page.title': 'VersaDesk Lite｜私有部署的容器運算平台',
    'page.desc': 'VersaDesk Lite 安裝在企業自有的伺服器上，將 AI 訓練、資料處理、Web 服務等容器工作負載集中管理。透過工作單定義任務、由派送器送往 Docker 執行，服務啟動後即可在瀏覽器桌面中以獨立視窗操作，資料全程留在企業內部。',

    'nav.aria': '主要導覽',

    'nav.skip': '跳至主要內容',
    'nav.brand.aria': 'VersaDesk Lite 首頁',
    'nav.lang.aria': '切換語言',
    'nav.lang.zh': '中文',
    'nav.lang.en': 'EN',
    'index.aria': '頁面章節',
    'cta.desktop': '進入桌面版',
    'cta.web': '進入傳統版',

    'hero.eyebrow': 'VersaDesk Lite｜私有化容器運算平台',
    'hero.title.1': '私有部署的',
    'hero.title.2': '容器運算工作平台',
    'hero.sub': 'VersaDesk Lite 安裝在企業自有的伺服器上，將 AI 訓練、資料處理、Web 服務等容器工作負載集中管理。透過工作單定義任務、由派送器送往 Docker 執行，服務啟動後即可在瀏覽器桌面中以獨立視窗操作，資料全程留在企業內部。',
    'hero.figure.alt': 'VersaDesk Lite 桌面畫面示意：終端機、GPU 監控與代理服務視窗',

    'ben.1.title': '私有部署',
    'ben.1.desc': '系統安裝於企業自有主機，資料全程不外流',
    'ben.2.title': '模組化擴充',
    'ben.2.desc': '依需求安裝模組，不影響平台運作',
    'ben.3.title': '直覺操作',
    'ben.3.desc': '桌面式多視窗介面，無需額外訓練',
    'ben.4.title': '權限分級',
    'ben.4.desc': '平台、套件、專案三層權限控管',

    'how.title': '運作流程',
    'how.sum': '從任務定義到服務上線，四個步驟',
    'how.s1.title': '建立套件與工作單',
    'how.s1.desc': '以 YAML 逐步描述任務內容，套件將其包裝成含參數表單的執行介面，使用者填寫表單即可執行。',
    'how.s2.title': '派送器分派任務',
    'how.s2.desc': '派送器以模組的形式安裝，將同一份工作單送往對應的運算環境；目前支援 Docker，Kubernetes 規劃中。',
    'how.s3.title': '容器執行與資源配置',
    'how.s3.desc': '依專案配置 GPU，可指定獨佔，或加入共享池（MPS / MIG）共同使用；用量依專案逐筆記錄。',
    'how.s4.title': '服務代理至桌面',
    'how.s4.desc': '啟動的服務透過子網域或 Port 代理，成為桌面上的獨立視窗，並可產生分享連結供其他成員存取。',

    'platform.title': '四層架構，各自獨立擴充',
    'platform.sum': '調整任何一層，都不影響其他層的運作',
    'platform.l1.title': '專案 Project',
    'platform.l1.tag': '資源管理層',
    'platform.l1.desc': '統一管理成員、資料檔案、權限、任務結果與 GPU 配置，每個專案都是獨立的工作空間。',
    'platform.l2.title': '套件 Package',
    'platform.l2.tag': '任務封裝層',
    'platform.l2.desc': '將工作單包裝成易於使用的執行介面，提供參數表單、頁面、匯入匯出與 .vdpkg 套件封裝。',
    'platform.l3.title': '工作單 Runbook',
    'platform.l3.tag': '工作流程層',
    'platform.l3.desc': '以步驟式 YAML 定義任務，支援參數插值、步驟間資料傳遞與多服務並行；只描述任務內容，不綁定執行環境。',
    'platform.l4.title': '派送器 Dispatcher',
    'platform.l4.tag': '基礎設施層',
    'platform.l4.desc': '以模組銜接運算後端，更換派送器即可切換執行環境，無需修改平台本身。',

    'modules.title': '模組化擴充，隨需安裝',
    'modules.sum': '所有模組皆由原廠提供，安裝與移除不影響平台運作',
    'modules.m1.title': '派送器 Dispatcher',
    'modules.m1.desc': '負責將工作單轉換為 docker run 指令執行；Kubernetes 版本規劃中。',
    'modules.m1.support': '支援：.vdmod 封裝、Docker、Kubernetes（規劃中）',
    'modules.m2.title': '應用程式 App',
    'modules.m2.desc': '提供視窗與桌面小工具的應用程式，可依使用者逐一授權。內建與原廠提供：檔案管理器、終端機、GPU 監控、主機狀態、主機 Docker、用量計價。',
    'modules.m2.support': '提供：視窗、桌面小工具、逐人授權',
    'modules.m3.title': '小程式 Applet',
    'modules.m3.desc': '將自行開發的網頁打包成 zip 上傳，即可成為桌面上的應用程式；於沙箱 iframe 中執行，僅能透過公開的 vd-sdk 與平台互動。',
    'modules.m3.support': '格式：zip 上傳、沙箱執行、vd-sdk',
    'modules.m4.title': '佈景主題 Theme',
    'modules.m4.desc': '透過一份 token 設定即可更換整體配色、字體與圖示，打造企業專屬的品牌識別。',
    'modules.m4.support': '內容：色彩 token、字體、圖示組',

    'features.title': '產品特色',
    'features.sum': '從服務代理到權限控管，滿足團隊日常營運所需',
    'features.f1.title': '服務代理',
    'features.f1.desc': '每個容器服務可使用獨立子網域或 Port，容器內部無需調整路徑設定；並可透過短網址快速分享給其他成員。',
    'features.f2.title': '桌面多視窗',
    'features.f2.desc': 'Jupyter、TensorBoard、檔案瀏覽器等服務可於同一畫面並列操作；視窗配置隨帳號保存，重新整理後不會消失；桌面小工具可持續顯示監控資訊。',
    'features.f3.title': '工作單 Runbook',
    'features.f3.desc': '採用類 docker-compose 的步驟式 YAML，支援參數插值、步驟間資料傳遞與多服務並行，一份定義即可於不同環境執行。',
    'features.f4.title': '三層權限控管',
    'features.f4.desc': '平台角色、套件存取控制與專案三層權限各自獨立；新帳號須經管理員核准，權限項目可逐一設定。',
    'features.f5.title': '套件與參數表單',
    'features.f5.desc': '將複雜的工作單包裝成單一執行按鈕，自動產生參數表單並提示必填欄位；支援匯入匯出與 .vdpkg 套件封裝發佈。',
    'features.f6.title': '自訂頁面與 SDK',
    'features.f6.desc': '提供專案、結果、檔案三種頁面類型，搭配 vd-sdk 建置儀表板與即時監控畫面。',
    'features.f7.title': 'GPU 資源共享',
    'features.f7.desc': '專案可獨佔或共用 GPU，支援 MPS 多程序共享與 MIG 硬體切分，並即時顯示使用率與溫度。',
    'features.f8.title': '用量統計與計價',
    'features.f8.desc': '依專案逐月統計 GPU 使用時數與用量，管理者可檢視所屬專案的完整資料並匯出報表。',
    'features.f9.title': '資安與私有部署',
    'features.f9.desc': '系統安裝於企業自有主機，資料不外流；閒置自動鎖定桌面、逾時自動登出。',

    'modes.title': '兩種操作介面，依習慣切換',
    'modes.desktop.title': '桌面模式',
    'modes.desktop.aud': '適合所有使用者',
    'modes.desktop.desc': '以圖示、視窗與工作列構成的桌面環境，操作方式與一般作業系統相同，每個服務即為一個視窗。',
    'modes.desktop.li1': '多視窗並列，無需切換分頁',
    'modes.desktop.li2': '視窗配置隨帳號保存',
    'modes.desktop.li3': '無需額外學習即可上手',
    'modes.web.title': '傳統網頁模式',
    'modes.web.aud': '適合開發與管理人員',
    'modes.web.desc': '上方指揮列搭配麵包屑導覽的標準網頁版面，清單與表單一目瞭然。',
    'modes.web.li1': '清晰的清單與表單操作',
    'modes.web.li2': '內建 IDE 編輯套件與工作單',
    'modes.web.li3': '適合開發者與系統管理者',

    'sc.title': '應用場景',
    'sc.sum': '從研究團隊到企業 IT 部門',
    'sc.ai.title': 'AI / 機器學習團隊',
    'sc.ai.desc': '集中管理模型訓練與推論服務，Jupyter、TensorBoard 與各類 WebUI 均可於同一桌面操作；GPU 共享池讓多位成員同時使用同一張顯示卡。',
    'sc.ai.kw': '常見工具：PyTorch、TensorFlow、YOLO、Stable Diffusion',
    'sc.edu.title': '教育與研究機構',
    'sc.edu.desc': '教師以套件設計工作單，學生一鍵執行；專案機制隔離每位使用者的資料與環境，並可設定 GPU 與記憶體上限，避免資源濫用。',
    'sc.edu.kw': '重點：多人隔離、資源配額、快速上手',
    'sc.corp.title': '企業 IT 與 DevOps',
    'sc.corp.desc': '內部工具可以 app 或小程式的形式部署於桌面；透過專案與套件權限區隔各部門資料；主機 Docker、狀態監控與終端機皆可於平台內統一管理。',
    'sc.corp.kw': '重點：內部工具、權限區隔、主機管理',
    'sc.media.title': '遊戲、媒體與其他服務',
    'sc.media.desc': '遊戲伺服器、影音轉檔、3D 渲染等各類容器工作負載皆可執行，任何 Web 管理介面都能代理為桌面視窗。',
    'sc.media.kw': '常見用途：Game Server、Transcoding、Rendering',

    'about.title': '關於 VersaDesk',
    'about.body': 'VersaDesk 團隊提供從硬體規劃到軟體整合的容器化運算解決方案，協助企業與開發者在自有設備上快速部署各類容器化應用。',
    'about.hw.title': '硬體架構規劃',
    'about.hw.desc': '網路、伺服器、線路與電力規劃，提供完整的部署建議。',
    'about.sw.title': '軟體架構整合',
    'about.sw.desc': '儲存、網路、叢集建置與 Wildcard DNS / SSL 一次完成設定。',
    'about.disp.title': '跨後端派送器',
    'about.disp.desc': '現已支援 Docker，Kubernetes 規劃中；以模組擴充，無需修改平台本身。',
    'contact.title': '聯絡我們',
    'contact.hours.label': '服務時間',
    'contact.hours.value': '週一至週五 09:00 – 18:00',

    'footer.nav.aria': '頁尾連結',
    'footer.desktop': '桌面版',
    'footer.web': '傳統版',

    // LP15: accepted hero flow scene; existing LP2 copy stays frozen.
    'flow.description': '兩個地方：在網頁桌面定義、打包工作，將範本派送到運算中心，分配份額執行後，把結果送回平台使用。套件原件留著，還能再次執行。',
    'flow.platform': '平台',
    'flow.compute': '運算中心',
    'flow.tab': '工作桌面',
    'flow.address': 'work.example / desktop',
    'flow.project': '專案・資料整理',
    'flow.taskbar': '套件　・　工作單　・　執行結果',
    'flow.runbook': '工作單・不綁執行環境',
    'flow.contents': '工作單／設定／資料夾／頁面 → .vdpkg',
    'flow.original': '套件原件 .vdpkg・保留',
    'flow.dispatcher': '派送器模組',
    'flow.template': '範本 → 運算中心',
    'flow.docker': '運算資源 · Docker',
    'flow.running': '容器・執行中',
    'flow.shares': '運算份額・示意',
    'flow.return': '平台 ← 結果紀錄',
    'flow.complete': '執行結果已就緒',
    'flow.again': '再次執行',
    'flow.loop': '沿回路，再取一次範本',
    'flow.caption.1': '01　在平台定義工作，只描述要做的事。',
    'flow.caption.2': '02　四類內容，收成可重用的套件。',
    'flow.caption.3': '03　派送範本到運算中心，原件留在平台。',
    'flow.caption.4': '04　運算中心啟動容器，逐格分配份額。',
    'flow.caption.5': '05　工作結束，結果沿原路回到平台。',
    'flow.caption.6': '06　回到平台使用結果，同一份工作還能再跑。',
    'flow.pause': '▮▮ 暫停',
    'flow.play': '▶ 播放',
    'flow.replay': '↻ 重播',
    'flow.current': '目前：',
    'flow.controls': '流程動畫控制',
    'flow.beats': '選擇拍號並暫停',
    'flow.beat.1': '01 定義工作',
    'flow.beat.2': '02 打包成套件',
    'flow.beat.3': '03 派送',
    'flow.beat.4': '04 在運算資源上跑',
    'flow.beat.5': '05 回傳',
    'flow.beat.6': '06 在桌面上用',
    'flow.fallback': 'VersaDesk Lite 桌面畫面示意：終端機、GPU 監控與代理服務視窗',
    'flow.playback': '播放流程動畫',
    'flow.number.1': '01',
    'flow.number.2': '02',
    'flow.number.3': '03',
    'flow.number.4': '04',
    'flow.number.5': '05',
    'flow.number.6': '06',
  },

  en: {
    'page.title': 'VersaDesk Lite | Private container computing platform',
    'page.desc': 'VersaDesk Lite installs on company-owned servers and brings AI training, data processing, web services and other container workloads under central management. Runbooks define each task, dispatchers send it to Docker, and every running service opens as its own window on a browser desktop — with all data kept in-house.',

    'nav.aria': 'Primary',

    'nav.skip': 'Skip to main content',
    'nav.brand.aria': 'VersaDesk Lite home',
    'nav.lang.aria': 'Switch language',
    'nav.lang.zh': '中文',
    'nav.lang.en': 'EN',
    'index.aria': 'Page sections',
    'cta.desktop': 'Open desktop',
    'cta.web': 'Open classic web UI',

    'hero.eyebrow': 'VersaDesk Lite | Private container computing platform',
    'hero.title.1': 'Container computing,',
    'hero.title.2': 'on your own servers',
    'hero.sub': 'VersaDesk Lite installs on company-owned servers and brings AI training, data processing, web services and other container workloads under central management. Runbooks define each task, dispatchers send it to Docker, and every running service opens as its own window on a browser desktop — with all data kept in-house.',
    'hero.figure.alt': 'A VersaDesk Lite desktop: terminal, GPU monitor and proxied service windows',

    'ben.1.title': 'On-premises',
    'ben.1.desc': 'Runs on your own hardware; data never leaves the company',
    'ben.2.title': 'Modular',
    'ben.2.desc': 'Install modules as needed without interrupting the platform',
    'ben.3.title': 'Intuitive',
    'ben.3.desc': 'A desktop-style multi-window interface with no training required',
    'ben.4.title': 'Access control',
    'ben.4.desc': 'Platform, package and project permission tiers',

    'how.title': 'How it works',
    'how.sum': 'Four steps from task definition to a running service',
    'how.s1.title': 'Build a package and runbook',
    'how.s1.desc': 'Describe the task step by step in YAML; the package wraps it into an interface with a parameter form, so users fill in the form and run.',
    'how.s2.title': 'The dispatcher assigns the job',
    'how.s2.desc': 'Installed as a module, the dispatcher sends the same runbook to the matching compute environment — Docker today, Kubernetes planned.',
    'how.s3.title': 'Containers run with allocated resources',
    'how.s3.desc': 'GPUs are assigned per project: dedicated, or pooled and shared (MPS / MIG); usage is recorded per project.',
    'how.s4.title': 'Services are proxied to the desktop',
    'how.s4.desc': 'Running services are proxied by subdomain or port and appear as windows on the desktop; a share link gives other members access.',

    'platform.title': 'Four layers, each extended independently',
    'platform.sum': 'Change one layer without affecting the others',
    'platform.l1.title': 'Project',
    'platform.l1.tag': 'Resource layer',
    'platform.l1.desc': 'Manage members, data files, permissions, results and GPU allocation in one place; every project is an isolated workspace.',
    'platform.l2.title': 'Package',
    'platform.l2.tag': 'Packaging layer',
    'platform.l2.desc': 'Wraps runbooks into an easy-to-use interface with parameter forms, pages, import/export and .vdpkg packaging.',
    'platform.l3.title': 'Runbook',
    'platform.l3.tag': 'Workflow layer',
    'platform.l3.desc': 'Defines tasks as step-by-step YAML with parameter interpolation, data passing between steps and parallel services; it describes the task, never the environment.',
    'platform.l4.title': 'Dispatcher',
    'platform.l4.tag': 'Infrastructure layer',
    'platform.l4.desc': 'Connects the platform to the compute backend through modules; switch dispatchers to switch environments without modifying the platform.',

    'modules.title': 'Modular by design, installed on demand',
    'modules.sum': 'Every module is provided by the vendor; installing or removing one never interrupts the platform',
    'modules.m1.title': 'Dispatcher',
    'modules.m1.desc': 'Turns runbooks into docker run commands; a Kubernetes edition is planned.',
    'modules.m1.support': 'Supports: .vdmod packaging, Docker, Kubernetes (planned)',
    'modules.m2.title': 'App',
    'modules.m2.desc': 'Applications with a window and a desktop widget, authorised per user. Built-in and vendor apps: file manager, terminal, GPU monitor, host status, host Docker, usage billing.',
    'modules.m2.support': 'Provides: windows, desktop widgets, per-user authorisation',
    'modules.m3.title': 'Applet',
    'modules.m3.desc': 'Upload your own web page as a zip and it becomes a desktop application; it runs in a sandboxed iframe and talks to the platform only through the public vd-sdk.',
    'modules.m3.support': 'Format: zip upload, sandboxed, vd-sdk',
    'modules.m4.title': 'Theme',
    'modules.m4.desc': 'Change the colour scheme, typography and icon set with a single token file to match your corporate identity.',
    'modules.m4.support': 'Covers: colour tokens, typography, icon set',

    'features.title': 'Features',
    'features.sum': 'From service proxying to access control, everything a team needs day to day',
    'features.f1.title': 'Service proxy',
    'features.f1.desc': 'Each container service gets its own subdomain or port with no path changes inside the container; share it with team members through a short link.',
    'features.f2.title': 'Desktop multi-window',
    'features.f2.desc': 'Run Jupyter, TensorBoard and file browsers side by side; window layouts are saved per account and survive a reload; desktop widgets keep monitoring data in view.',
    'features.f3.title': 'Runbook',
    'features.f3.desc': 'docker-compose-style step YAML with parameter interpolation, data passing between steps and parallel services; one definition runs in any environment.',
    'features.f4.title': 'Three-tier access control',
    'features.f4.desc': 'Platform roles, package access lists and three project tiers work independently; new accounts require administrator approval and permissions are granted item by item.',
    'features.f5.title': 'Packages and parameter forms',
    'features.f5.desc': 'Turn a complex runbook into a single button with an auto-generated form and required-field hints; import, export and publish as .vdpkg bundles.',
    'features.f6.title': 'Custom pages and SDK',
    'features.f6.desc': 'Project, result and file pages, plus vd-sdk for building dashboards and live monitoring views.',
    'features.f7.title': 'GPU sharing',
    'features.f7.desc': 'Projects use GPUs exclusively or shared, with MPS multi-process sharing and MIG hardware partitioning; utilisation and temperature are shown in real time.',
    'features.f8.title': 'Usage and billing',
    'features.f8.desc': 'Monthly GPU hours and usage per project; managers can review their projects in full and export reports.',
    'features.f9.title': 'Security and on-premises deployment',
    'features.f9.desc': 'Installed on company hardware, data never leaves the premises; idle desktops lock automatically and sessions expire safely.',

    'modes.title': 'Two interfaces, switch as you prefer',
    'modes.desktop.title': 'Desktop mode',
    'modes.desktop.aud': 'For everyone',
    'modes.desktop.desc': 'A desktop environment of icons, windows and a taskbar that works like a regular operating system; every service is a window.',
    'modes.desktop.li1': 'Windows side by side, no tab switching',
    'modes.desktop.li2': 'Layouts saved per account',
    'modes.desktop.li3': 'No training needed',
    'modes.web.title': 'Classic web mode',
    'modes.web.aud': 'For developers and administrators',
    'modes.web.desc': 'A standard web layout with a top command bar and breadcrumb navigation; lists and forms at a glance.',
    'modes.web.li1': 'Clear list and form views',
    'modes.web.li2': 'Built-in IDE for packages and runbooks',
    'modes.web.li3': 'Designed for developers and administrators',

    'sc.title': 'Use cases',
    'sc.sum': 'From research teams to enterprise IT',
    'sc.ai.title': 'AI / ML teams',
    'sc.ai.desc': 'Manage training and inference services centrally; Jupyter, TensorBoard and other WebUIs run on one desktop; the GPU pool lets several members share one card.',
    'sc.ai.kw': 'Common tools: PyTorch, TensorFlow, YOLO, Stable Diffusion',
    'sc.edu.title': 'Education and research',
    'sc.edu.desc': "Teachers design runbooks as packages and students run them with one click; projects isolate each user's data and environment, and GPU and memory limits prevent overuse.",
    'sc.edu.kw': 'Highlights: isolation, quotas, easy onboarding',
    'sc.corp.title': 'Enterprise IT and DevOps',
    'sc.corp.desc': 'Internal tools are deployed to the desktop as apps or applets; project and package permissions keep departmental data apart; host Docker, status monitoring and the terminal are managed inside the platform.',
    'sc.corp.kw': 'Highlights: internal tools, access control, host operations',
    'sc.media.title': 'Games, media and other services',
    'sc.media.desc': 'Game servers, video transcoding, 3D rendering — any container workload runs here, and any web console can be proxied as a desktop window.',
    'sc.media.kw': 'Typical uses: game servers, transcoding, rendering',

    'about.title': 'About VersaDesk',
    'about.body': 'The VersaDesk team delivers containerised computing solutions from hardware planning to software integration, helping companies and developers deploy containerised applications on their own equipment quickly.',
    'about.hw.title': 'Hardware planning',
    'about.hw.desc': 'Network, server, cabling and power planning with complete deployment recommendations.',
    'about.sw.title': 'Software integration',
    'about.sw.desc': 'Storage, networking, cluster setup and wildcard DNS / SSL configured in one pass.',
    'about.disp.title': 'Cross-backend dispatchers',
    'about.disp.desc': 'Docker supported today, Kubernetes planned; extended through modules without modifying the platform.',
    'contact.title': 'Contact us',
    'contact.hours.label': 'Business hours',
    'contact.hours.value': 'Mon – Fri 09:00 – 18:00',

    'footer.nav.aria': 'Footer links',
    'footer.desktop': 'Desktop',
    'footer.web': 'Classic web UI',

    // LP15: accepted hero flow scene; existing LP2 copy stays frozen.
    'flow.description': 'Two places: define and package a job on the web desktop, dispatch a template to the compute center, run with resource shares, and return the result to the platform. Keep the original package and run it again.',
    'flow.platform': 'Platform',
    'flow.compute': 'Compute center',
    'flow.tab': 'Work desktop',
    'flow.address': 'work.example / desktop',
    'flow.project': 'Project · Data preparation',
    'flow.taskbar': 'Packages · Runbooks · Results',
    'flow.runbook': 'Runbook · no destination field',
    'flow.contents': 'Runbook / Config / Folder / Page → .vdpkg',
    'flow.original': 'Original .vdpkg · retained',
    'flow.dispatcher': 'Dispatcher',
    'flow.template': 'Template → compute center',
    'flow.docker': 'Compute resources · Docker',
    'flow.running': 'Container · running',
    'flow.shares': 'Resource shares · illustrative',
    'flow.return': 'Platform ← result record',
    'flow.complete': 'Result ready',
    'flow.again': 'Run again',
    'flow.loop': 'Reuse the same template',
    'flow.caption.1': '01  Define the job on the platform.',
    'flow.caption.2': '02  Four kinds of content. One reusable package.',
    'flow.caption.3': '03  Dispatch a template to compute. Keep the original.',
    'flow.caption.4': '04  Start the container and allocate resource shares.',
    'flow.caption.5': '05  Job complete. Return the result to the platform.',
    'flow.caption.6': '06  Use the result on the platform. Ready to run again.',
    'flow.pause': '▮▮ Pause',
    'flow.play': '▶ Play',
    'flow.replay': '↻ Replay',
    'flow.current': 'Current: ',
    'flow.controls': 'Flow animation controls',
    'flow.beats': 'Select a beat and pause',
    'flow.beat.1': '01 Define the job',
    'flow.beat.2': '02 Package the job',
    'flow.beat.3': '03 Dispatch',
    'flow.beat.4': '04 Run on compute resources',
    'flow.beat.5': '05 Return the result',
    'flow.beat.6': '06 Use it on the desktop',
    'flow.fallback': 'A VersaDesk Lite desktop: terminal, GPU monitor and proxied service windows',
    'flow.playback': 'Play flow animation',
    'flow.number.1': '01',
    'flow.number.2': '02',
    'flow.number.3': '03',
    'flow.number.4': '04',
    'flow.number.5': '05',
    'flow.number.6': '06',
  },
};

const STORAGE_KEY = 'vd-home-lang';
const DEFAULT_LANG = 'zh-TW';

/** Private browsing and locked-down profiles throw on storage access — never fatal here. */
function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && translations[stored] ? stored : null;
  } catch {
    return null;
  }
}

function storeLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* a preference we could not persist is still applied for this visit */
  }
}

export function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.title = dict['page.title'];

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', dict['page.desc']);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n')];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-alt')];
    if (value !== undefined) el.setAttribute('alt', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-aria')];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
}

export function initI18n() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!lang || !translations[lang]) return;
      applyTranslations(lang);
      storeLang(lang);
    });
  });

  applyTranslations(readStoredLang() ?? DEFAULT_LANG);
}
