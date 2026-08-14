# BİFUDER - Kurulum Talimatları
## Vercel + Supabase + GitHub Deploy Rehberi

Bu rehber, projeyi sıfırdan canlıya almanız için adım adım talimatlar içerir.

---

## 📋 Gereksinimler

- [Node.js 20+](https://nodejs.org/) (lokal geliştirme için)
- [GitHub](https://github.com) hesabı (ücretsiz)
- [Supabase](https://supabase.com) hesabı (ücretsiz tier yeterli)
- [Vercel](https://vercel.com) hesabı (ücretsiz tier yeterli)

**Maliyet:** Tüm servisler ücretsiz kademede başlar. Trafiğe göre yıllık 0-200 USD arası.

---

## ADIM 1: SUPABASE KURULUMU

### 1.1. Yeni Proje Oluştur

1. [supabase.com](https://supabase.com) → "Start your project" → GitHub ile giriş yap
2. "New project" tıkla
3. Bilgileri doldur:
   - **Name:** `bifuder-prod` (veya istediğiniz isim)
   - **Database Password:** Güçlü bir şifre seç (kaydet!)
   - **Region:** `Central EU (Frankfurt)` - Türkiye'ye en yakın
   - **Pricing Plan:** Free
4. "Create new project" → 1-2 dakika beklenir

### 1.2. Veritabanı Şemasını Yükle

1. Sol menüden **SQL Editor** → **New query**
2. `supabase/schema.sql` dosyasının **tamamını** kopyala-yapıştır
3. Sağ üst **Run** butonuna tıkla
4. ✅ Tüm tablolar, RLS politikaları ve Storage bucket'ları oluşturulur

### 1.3. Storage Bucket'larını Doğrula

1. Sol menüden **Storage**
2. Şu 4 bucket olduğundan emin ol: `duyurular`, `haberler`, `mevzuat`, `yazismalar`
3. Hepsi **public** olmalı (yeşil rozet)
4. Eğer yoksa SQL'i tekrar çalıştır

### 1.4. İlk Admin Kullanıcısını Oluştur

1. Sol menüden **Authentication** → **Users**
2. **Add user** → **Create new user**
3. Bilgiler:
   - **Email:** `info@bifuder.org` (veya yönetici e-postası)
   - **Password:** Güçlü bir şifre seç
   - **Auto Confirm User:** ✅ İŞARETLE (önemli!)
4. **Create user**

### 1.5. API Anahtarlarını Kopyala

Sol menüden **Project Settings** → **API**:
- **Project URL:** `https://xxxxx.supabase.co` → kopyala (NEXT_PUBLIC_SUPABASE_URL)
- **anon public:** `eyJ...` → kopyala (NEXT_PUBLIC_SUPABASE_ANON_KEY)

---

## ADIM 2: GITHUB'A YÜKLE

### 2.1. Repo Oluştur

1. [github.com/new](https://github.com/new)
2. **Repository name:** `bifuder` (veya istediğin isim)
3. **Private** (sadece sen göreceksin, önerilir)
4. **Create repository**

### 2.2. Projeyi Yükle

Lokal terminalde proje klasöründe:

```bash
git init
git add .
git commit -m "İlk yükleme"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/bifuder.git
git push -u origin main
```

> 💡 `.env.local` zaten `.gitignore`'da olduğu için yüklenmez (güvenli).

---

## ADIM 3: VERCEL'E DEPLOY

### 3.1. Vercel'e Projeyi İmport Et

1. [vercel.com/new](https://vercel.com/new) → GitHub ile giriş yap
2. GitHub repolarınız listelenecek → **bifuder** reposunu seç → **Import**
3. **Framework Preset:** Next.js (otomatik algılanır)
4. **Root Directory:** boş bırak (kök)

### 3.2. Ortam Değişkenlerini Ekle

**Environment Variables** bölümünde:

| Key | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL (1.5'den) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (1.5'den) |

### 3.3. Deploy Et

**Deploy** butonuna tıkla → 1-2 dakika sonra siten canlıda!

URL örneği: `https://bifuder.vercel.app`

### 3.4. Özel Domain (Opsiyonel - bifuder.org için)

1. Vercel Dashboard → projeniz → **Settings** → **Domains**
2. `bifuder.org` ve `www.bifuder.org` ekle
3. Domain sağlayıcınızda DNS kayıtlarını güncelleyin (Vercel adım adım gösterir):
   - **A kaydı:** `@` → `76.76.21.21`
   - **CNAME:** `www` → `cname.vercel-dns.com`
4. DNS'in yayılmasını bekle (5 dk - 24 saat)

---

## ADIM 4: SİTEYİ KULLANMAYA BAŞLA

### 4.1. Admin Paneline Giriş

1. `https://bifuder.vercel.app/admin/login` adresine git
2. 1.4'te oluşturduğun e-posta + şifre ile giriş yap
3. Dashboard'a yönlendirileceksin

### 4.2. İlk Yapılması Gerekenler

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

# .env.local oluştur
cp .env.local.example .env.local
# Supabase URL ve anon key'i doldur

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

Vercel otomatik olarak yeni versiyonu deploy eder (~1 dakika).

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
→ Vercel Environment Variables doğru mu kontrol et
→ Supabase RLS politikaları yüklendi mi (`supabase/schema.sql` tekrar çalıştır)

### Admin'e giriş yapamıyorum
→ Supabase Auth > Users'da kullanıcı var mı?
→ **Auto Confirm User** işaretli mi (yoksa email doğrulanmamış sayılır)
→ Şifreyi sıfırla: Supabase > Authentication > Users > "..." > Reset password

### Dosya yüklenmiyor
→ Storage bucket'lar oluşturuldu mu? (Storage menüsü)
→ Bucket'lar **public** mi?
→ Storage politikaları doğru mu? (`supabase/schema.sql`'de tanımlı)

### Resimler görünmüyor (broken image)
→ `next.config.ts`'de `*.supabase.co` izinli mi?
→ Storage bucket public mi?

### Build hatası (Vercel'de)
→ Vercel Logs sekmesini kontrol et
→ TypeScript hatası varsa `npx tsc --noEmit` ile lokalde çalıştır
→ Genelde environment variable eksikliğidir

---

## 📊 KULLANIM SINIRLARI (Ücretsiz Tier)

### Supabase Free
- 500 MB veritabanı (binlerce duyuru/haber için yeterli)
- 1 GB dosya depolama (PDF/görseller için yeterli)
- 50,000 aylık aktif kullanıcı
- 2 GB bant genişliği
- ✅ Bir dernek sitesi için fazlasıyla yeterli

### Vercel Free (Hobby)
- 100 GB bant genişliği/ay
- Sınırsız build
- Otomatik HTTPS
- ✅ Türkiye'deki tipik dernek trafiği için yeterli

**Ne zaman ücretli plana geçilir?**
- Aylık 100K+ ziyaretçi olursa Vercel Pro (20 USD/ay)
- 500MB+ veri biriktiğinde Supabase Pro (25 USD/ay)

---

## 🎉 TEBRİKLER

Modern, ölçeklenebilir bir kurumsal site canlıda! Sorularınız için:
- Vercel: https://vercel.com/docs
- Supabase: https://supabase.com/docs
- Next.js: https://nextjs.org/docs

İyi çalışmalar! 🌿
