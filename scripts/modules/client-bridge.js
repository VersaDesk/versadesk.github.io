/*
 * The "enter the app" buttons — GITHUB PAGES COPY.
 *
 * The shipped page (the platform repo's `frontend/public/home/`) is served BY a
 * deployment, so there `/desktop` and `/origin` are plain relative navigations and
 * the SDK upgrades them when the page is installed as a package page.
 *
 * Here there is no deployment behind the page: this is the public site, so the
 * buttons have to name a deployment. Everything else in this folder is a byte copy
 * of the platform's page — this file and the removed `/assets/vd-sdk.js` script tag
 * are the ONLY two differences, so a re-sync means copying the folder over and
 * re-applying exactly these two.
 */

/* Where "進入桌面版" / "進入傳統版" send a visitor. */
const APP_ORIGIN = 'https://desk.bimsj.idv.tw';

function navigate(path) {
    window.location.href = APP_ORIGIN + path;
}

export async function initClientBridge() {
    document.querySelectorAll('.gotodesktop').forEach((button) => {
        button.addEventListener('click', () => navigate('/desktop'));
    });

    document.querySelectorAll('.gotoweb').forEach((button) => {
        button.addEventListener('click', () => navigate('/origin'));
    });
}
