# BİFUDER - Kurulum Talimatları
## Vercel + Neon + Cloudflare R2 + GitHub Deploy Rehberi

Bu rehber, projeyi sıfırdan canlıya almanız için adım adım talimatlar içerir.

---

## 📋 Gereksinimler

- [Node.js 20+](https://nodejs.org/) (lokal geliştirme için)
- [GitHub](https://github.com) hesabı (ücretsiz)
- [Neon](https://neon.tech) hesabı (ücretsiz tier yeterli) — PostgreSQL veritabanı
- [Cloudflare](https://cloudflare.com) hesabı (ücretsiz tier yeterli) — R2 dosya depolama
- [Vercel](https://vercel.com) hesabı (ücretsiz tier yeterli)

**Maliyet:** Tüm servisler ücretsiz kademede başlar. Trafiğe göre yıllık 0-200 USD arası.

---

## ADIM 1: NEON (VERİTABANI) KURULUMU

### 1.1. Yeni Proje Oluştur

1. [neon.tech](https://neon.tech) → giriş yap → **Create a project**
2. Bilgileri doldur:
   - **Project name:** `bifuder` (veya istediğiniz isim)
   - **Region:** `AWS Europe (Frankfurt)` - Türkiye'ye en yakın
   - **Postgres version:** varsayılan kalabilir
3. **Create project** → birkaç saniye içinde hazır olur

### 1.2. Connection String'leri Al

Proje oluşunca **Connection Details** ekranında iki bağlantı görürsünüz:
- **Pooled connection** (host adında `-pooler` geçer) → bu `DATABASE_URL`
- **Direct connection** → bu `DIRECT_URL` (migration'lar için)

İkisini de kopyalayın, ADIM 5'te `.env.local`'e ekleyeceksiniz.

### 1.3. Şemayı Uygula

Proje klasöründe (bağımlılıklar kurulduktan ve `.env.local` doldurulduktan sonra):

```bash
npx prisma migrate deploy
```

Bu komut `prisma/schema.prisma`'daki tüm tabloları Neon'da oluşturur.

---

## ADIM 2: CLOUDFLARE R2 (DOSYA DEPOLAMA) KURULUMU

### 2.1. Bucket Oluştur

1. Cloudflare Dashboard → **R2 Object Storage** → **Create bucket**
2. **Bucket name:** `bifuder`
3. **Location:** Automatic, **Storage Class:** Standard
4. **Create bucket**

### 2.2. Public Erişimi Aç

1. Oluşan bucket → **Settings** → **Public access**
2. **R2.dev subdomain** → **Allow Access**
3. Verilen `pub-xxxxxxxx.r2.dev` URL'ini kopyalayın → `CLOUDFLARE_R2_PUBLIC_URL`

### 2.3. API Token Oluştur

1. R2 Object Storage ana sayfası → **Account API Tokens** → **Create Account API Token**
2. **Permissions:** Object Read & Write
3. **Specify bucket(s):** sadece `bifuder` bucket'ını seçin
4. Oluşturunca gösterilen **Access Key ID** ve **Secret Access Key**'i kopyalayın (bir daha gösterilmez)
5. **Account ID**'yi de R2 ana sayfasından veya dashboard URL'inden kopyalayın

---

## ADIM 3: ORTAM DEĞİŞKENLERİNİ AYARLA

`.env.local.example` dosyasını `.env.local` olarak kopyalayıp doldurun:

```bash
cp .env.local.example .env.local
```

| Değişken | Nereden alınır |
|---|---|
| `DATABASE_URL` | Neon → Connection Details → Pooled connection |
| `DIRECT_URL` | Neon → Connection Details → Direct connection |
| `AUTH_SECRET` | `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` ile üretin |
| `CLOUDFLARE_R2_ACCOUNT_ID` | Cloudflare → R2 → Account Details |
| `CLOUDFLARE_R2_ACCESS_KEY_ID` | ADIM 2.3 |
| `CLOUDFLARE_R2_SECRET_ACCESS_KEY` | ADIM 2.3 |
| `CLOUDFLARE_R2_BUCKET_NAME` | `bifuder` |
| `CLOUDFLARE_R2_PUBLIC_URL` | ADIM 2.2 |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` (lokal) / canlı domain (production) |

**Not:** `next.config.ts`'deki `images.remotePatterns` içindeki R2 public hostname'inin de kendi `pub-xxxxxxxx.r2.dev` adresinizle eşleştiğinden emin olun.

---

## ADIM 4: İLK ADMIN KULLANICISINI OLUŞTUR

```bash
ADMIN_EMAIL=info@bifuder.org ADMIN_PASSWORD=guclu-bir-sifre node scripts/seed-admin.mjs
```

Bu script idempotenttir — aynı email ile tekrar çalıştırırsanız şifreyi günceller, yeni kullanıcı oluşturmaz.

---

## ADIM 5: GITHUB'A YÜKLE

### 5.1. Repo Oluştur

1. [github.com/new](https://github.com/new)
2. **Repository name:** `bifuder` (veya istediğin isim)
3. **Private** (sadece sen göreceksin, önerilir)
4. **Create repository**

### 5.2. Projeyi Yükle

Lokal terminalde proje klasöründe:

```bash
git remote add origin https://github.com/KULLANICI_ADIN/bifuder.git
git push -u origin main
```

> 💡 `.env` ve `.env.local` zaten `.gitignore`'da olduğu için yüklenmez (güvenli).

---

## ADIM 6: VERCEL'E DEPLOY

### 6.1. Vercel'e Projeyi İmport Et

1. [vercel.com/new](https://vercel.com/new) → GitHub ile giriş yap
2. GitHub repolarınız listelenecek → **bifuder** reposunu seç → **Import**
3. **Framework Preset:** Next.js (otomatik algılanır)
4. **Root Directory:** boş bırak (kök)

### 6.2. Ortam Değişkenlerini Ekle

**Environment Variables** bölümünde ADIM 3'teki tüm değişkenleri ekleyin (`DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `CLOUDFLARE_R2_*`, `NEXT_PUBLIC_SITE_URL`).

### 6.3. Deploy Et

**Deploy** butonuna tıkla → 1-2 dakika sonra siten canlıda!

URL örneği: `https://bifuder.vercel.app`

### 6.4. Özel Domain (Opsiyonel - bifuder.org için)

1. Vercel Dashboard → projeniz → **Settings** → **Domains**
2. `bifuder.org` ve `www.bifuder.org` ekle
3. Domain sağlayıcınızda DNS kayıtlarını güncelleyin (Vercel adım adım gösterir):
   - **A kaydı:** `@` → `76.76.21.21`
   - **CNAME:** `www` → `cname.vercel-dns.com`
4. DNS'in yayılmasını bekle (5 dk - 24 saat)

---

## ADIM 7: SİTEYİ KULLANMAYA BAŞLA

### 7.1. Admin Paneline Giriş

1. `https://bifuder.vercel.app/admin/login` adresine git
2. ADIM 4'te oluşturduğun e-posta + şifre ile giriş yap
3. Dashboard'a yönlendirileceksin

### 7.2. İlk Yapılması Gerekenler

✅ **Şifre Değiştir**: İlk girişte "Şifre Değiştir" sayfasından geçici şifreyi güncelle
✅ **Site Ayarları**: İletişim bilgileri, başkan adı vb. kontrol et
✅ **Sayfalar**: "Kuruluş" ve "Misyon-Vizyon" içeriklerini düzenle
✅ **Duyurular**: Örnek duyuruları sil, gerçek duyurularını ekle
✅ **Üyeler**: Üye firmaları ekle
✅ **Ruhsatlı Firmalar**: Fumigasyon ve Biyosidal listelerini doldur
✅ **Mevzuat**: PDF dosyaları yükle veya dış linkler ekle

---

## 💻 LOKAL GELİŞTİRME

Değişiklik yapmadan önce lokalde test etmek istersen:

```bash
# Bağımlılıklar
npm install

# .env.local oluştur (ADIM 3'teki gibi doldur)
cp .env.local.example .env.local

# Şema değişikliği varsa uygula
npx prisma migrate dev

# Çalıştır
npm run dev

# Aç: http://localhost:3000
```

### Değişiklikleri Canlıya Yansıt

```bash
git add .
git commit -m "Açıklama"
git push
```

Vercel otomatik olarak yeni versiyonu deploy eder (~1 dakika). Şema değişikliği varsa deploy öncesi `npx prisma migrate deploy` çalıştırmayı unutma.

---

## 🔄 OTOMATIK DEPLOY AKIŞI

```
Lokalde değişiklik → git push → GitHub
                                  ↓
                          Vercel webhook tetiklenir
                                  ↓
                            Otomatik build & deploy
                                  ↓
                            Canlı: bifuder.vercel.app
```

---

## 🆘 SORUN GİDERME

### "Veritabanı bağlantı hatası" / 500 error
→ Vercel Environment Variables'da `DATABASE_URL`/`DIRECT_URL` doğru mu kontrol et
→ Neon projesi uyku modunda mı (free tier'da inaktiflik sonrası uyur, ilk istekte uyanır — birkaç saniye gecikme normaldir)

### Admin'e giriş yapamıyorum
→ `scripts/seed-admin.mjs` ile admin kullanıcı oluşturuldu mu?
→ `AUTH_SECRET` environment variable Vercel'de ayarlı mı?
→ Şifreyi sıfırlamak için `seed-admin.mjs`'i aynı email ile tekrar çalıştır

### Dosya yüklenmiyor
→ R2 bucket public erişimi açık mı? (Settings → Public access)
→ `CLOUDFLARE_R2_*` environment variable'ları eksiksiz mi?
→ API Token'ın izni "Object Read & Write" mi ve doğru bucket'a bağlı mı?

### Resimler görünmüyor (broken image)
→ `next.config.ts`'de `images.remotePatterns` içinde kendi `pub-xxxxxxxx.r2.dev` hostname'iniz var mı?

### Build hatası (Vercel'de)
→ Vercel Logs sekmesini kontrol et
→ TypeScript hatası varsa `npx tsc --noEmit` ile lokalde çalıştır
→ Genelde environment variable eksikliğidir

---

## 📊 KULLANIM SINIRLARI (Ücretsiz Tier)

### Neon Free
- 0.5 GB veritabanı depolama (binlerce duyuru/haber için yeterli)
- Inaktiflik sonrası "uyku" moduna geçer, ilk istekte otomatik uyanır
- ✅ Bir dernek sitesi için fazlasıyla yeterli

### Cloudflare R2 Free
- 10 GB depolama, ayda 1 milyon Class A / 10 milyon Class B işlem
- **Egress (çıkış trafiği) ücretsiz** — büyük avantaj
- ✅ PDF/görsel yükleme için fazlasıyla yeterli

### Vercel Free (Hobby)
- 100 GB bant genişliği/ay
- Sınırsız build
- Otomatik HTTPS
- ✅ Türkiye'deki tipik dernek trafiği için yeterli

**Ne zaman ücretli plana geçilir?**
- Aylık 100K+ ziyaretçi olursa Vercel Pro (20 USD/ay)
- 0.5GB+ veri biriktiğinde Neon'da bir üst plan gerekebilir

---

## 🎉 TEBRİKLER

Modern, ölçeklenebilir bir kurumsal site canlıda! Sorularınız için:
- Vercel: https://vercel.com/docs
- Neon: https://neon.tech/docs
- Cloudflare R2: https://developers.cloudflare.com/r2/
- Prisma: https://prisma.io/docs
- Auth.js: https://authjs.dev
- Next.js: https://nextjs.org/docs

İyi çalışmalar! 🌿
