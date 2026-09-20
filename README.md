# versadesk.github.io

VersaDesk 的公開網站(GitHub Pages,https://versadesk.github.io)。

**這裡的網頁不是手寫的,是平台預設首頁的副本。** 正本在 Lite 平台 repo 的
`frontend/public/home/`(後端在 `/home/` serve 的那一頁),文案由工單 LP2 凍結——
要改字改版,改正本,不要只改這裡。

## 跟正本的差別(三處)

1. `index.html` 拿掉 `<script src="/assets/vd-sdk.js"></script>`——那是平台的 SDK,
   這裡沒有後端,留著只會 404。
2. `scripts/modules/client-bridge.js` 整支換掉:正本的「進入桌面版 / 進入傳統版」
   是導到同站的 `/desktop`、`/origin`,這裡沒有平台,改成導到 `APP_ORIGIN`
   指定的部署。要換目標改那一行常數。
3. 多了 `assets/icons/`(11 個 svg)。頁面用絕對路徑 `/assets/icons/*.svg` 取圖示,
   在平台上那是 Angular 的資產、在根路徑拿得到;這裡沒有 Angular,所以把那 11 個
   檔從平台 repo 的 `frontend/public/assets/icons/` 複製進來。**正本加了新圖示,
   這裡也要跟著補**,否則畫面會缺圖。

## 怎麼重新同步

把正本整個 `frontend/public/home/` 的 `index.html`、`styles.css`、`assets/`、
`scripts/` 覆蓋過來,再把上面三處重做一次。檢查方式:在這個資料夾起一個靜態
伺服器(ES module 不能用 `file://` 開),看 DevTools 的 Network 沒有 404。

## 部署

推上 `main` 就由 [.github/workflows/static.yml](.github/workflows/static.yml)
發佈整個 repo 根目錄到 GitHub Pages,不用 build。
