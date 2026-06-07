/*
 * Mebnot tanıtım/indirme sitesi — bağımlılıksız küçük Node sunucusu.
 * İndirme bağlantısı ve telefon numarası ortam değişkenlerinden (env) alınır,
 * böylece Coolify panelinden tek yerden değiştirilebilir:
 *   APP            -> EXE'nin doğrudan indirileceği tam URL (zorunlu)
 *   SUPPORT_PHONE  -> Destek telefon numarası (opsiyonel)
 *   PORT           -> Dinlenecek port (Coolify otomatik atar)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function renderIndex() {
  const appUrl = process.env.APP || '';
  const phone = process.env.SUPPORT_PHONE || '';
  // tel: için + işareti kalsın; wa.me için yalnızca rakamlar
  const phoneClean = phone.replace(/[^\d+]/g, '');
  const phoneWa = phone.replace(/\D/g, '');
  let html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  html = html
    .replace(/{{APP_URL}}/g, appUrl || '#')
    .replace(/{{APP_DISABLED}}/g, appUrl ? '' : 'data-disabled="true"')
    .replace(/{{PHONE}}/g, phone || 'Yakında')
    .replace(/{{PHONE_CLEAN}}/g, phoneClean)
    .replace(/{{PHONE_WA}}/g, phoneWa)
    .replace(/{{PHONE_BLOCK}}/g, phone ? '' : 'style="display:none"');
  return html;
}

const server = http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

    if (urlPath === '/' || urlPath === '/index.html') {
      const html = renderIndex();
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      return res.end(html);
    }

    // Sağlık kontrolü (Coolify için kullanışlı)
    if (urlPath === '/health') {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      return res.end('ok');
    }

    // Statik dosyalar (public içinden, dizin dışına çıkışı engelle)
    const safe = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
    const file = path.join(PUBLIC, safe);
    if (file.startsWith(PUBLIC) && fs.existsSync(file) && fs.statSync(file).isFile()) {
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      return fs.createReadStream(file).pipe(res);
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Sayfa bulunamadı');
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Sunucu hatası');
  }
});

server.listen(PORT, () => {
  console.log(`Mebnot sitesi http://0.0.0.0:${PORT} üzerinde çalışıyor`);
});
