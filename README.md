# Mebnot — Tanıtım & İndirme Sitesi

MEB 1. ve 2. sınıf öğretmenleri için hazırlanan **Mebnot** uygulamasının
tanıtım ve indirme sitesi. Bağımlılığı olmayan küçük bir Node sunucusudur;
indirme bağlantısı ve destek telefonu **ortam değişkenlerinden** alınır, böylece
kodu değiştirmeden Coolify panelinden ayarlanabilir.

## Ortam Değişkenleri (Coolify → Environment Variables)

| Değişken | Zorunlu | Açıklama |
|----------|---------|----------|
| `APP` | ✅ | `Mebnot.exe`'nin **doğrudan indirileceği tam URL**. (Ör. GitHub Release dosya bağlantısı) İndir düğmeleri bu adresi kullanır. |
| `SUPPORT_PHONE` | ➖ | Destek telefon numarası. Boşsa telefon bölümü gizlenir. (Ör. `+90 555 123 45 67`) |
| `PORT` | ➖ | Dinlenecek port. Coolify otomatik atar; elle ayarlamaya gerek yok. |

> `APP` değişkenini, bu repodaki **GitHub Release** içine yüklenen
> `Mebnot.exe`'nin "Download" bağlantısına ayarlayın. Bağlantı şu biçimdedir:
> `https://github.com/<kullanıcı>/<repo>/releases/latest/download/Mebnot.exe`

## Coolify ile Yayınlama (adım adım)

1. Coolify'da **New Resource → Public/Private Repository** seçin ve bu repoyu bağlayın.
2. Build Pack olarak **Nixpacks**'i seçin (repodaki `nixpacks.toml` otomatik algılanır).
3. **Environment Variables** kısmına `APP` (ve isterseniz `SUPPORT_PHONE`) ekleyin.
4. **Deploy**'a basın. Coolify `node server.js` ile başlatır; port otomatiktir.
5. Sağlık kontrolü için `/health` yolu `ok` döner.

## Yerelde Çalıştırma

```bash
cd website
APP="https://.../Mebnot.exe" SUPPORT_PHONE="+90 555 123 45 67" npm start
# http://localhost:3000
```

Geliştiren: **Atom Gamer Arda (A.G.A)**.
