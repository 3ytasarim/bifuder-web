# BİFUDER - Resmi Web Sitesi

**Biyosidal ve Fumigasyon Uygulayıcıları Derneği** için modern, ölçeklenebilir kurumsal web sitesi ve yönetim paneli.

## 🛠️ Teknoloji Yığını

- **Framework:** [Next.js 15](https://nextjs.org) (App Router) + React 18
- **Dil:** TypeScript (strict mode)
- **Stil:** [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- **Veritabanı:** [Neon](https://neon.tech) (Serverless PostgreSQL) + [Prisma ORM](https://prisma.io)
- **Auth:** [Auth.js / NextAuth v5](https://authjs.dev) (Credentials + JWT session)
- **Dosya Yönetimi:** [Cloudflare R2](https://developers.cloudflare.com/r2/) (S3 uyumlu object storage)
- **Editor:** [TipTap](https://tiptap.dev) (zengin metin editörü)
- **Bildirimler:** [Sonner](https://sonner.emilkowal.ski/)
- **Form Doğrulama:** [Zod](https://zod.dev/)
- **Deploy:** [Vercel](https://vercel.com)

## ✨ Özellikler

### Public Site
- 🏠 Modern anasayfa (hero, özellikler, son duyuru ve haberler)
- 📰 Duyurular, Haberler & Blog (detay sayfaları dahil)
- 👥 Üye firma listesi
- 🏢 Ruhsatlı Fumigasyon & Biyosidal firma listesi
- 📋 Mevzuat (dosya + dış bağlantı destekli)
- 📨 Resmi yazışmalar (PDF görüntüleyici)
- 📧 İletişim formu (CSRF korumalı + Zod validation)
- 📱 Tamamen responsive (mobil menü)

### Yönetim Paneli
- 🔐 Auth.js (e-posta/şifre, JWT tabanlı oturum)
- 📊 İstatistikli dashboard
- 📝 TipTap zengin metin editörü
- 📤 Cloudflare R2 ile dosya yükleme
- 🔄 10 CRUD modülü (Duyurular, Haberler, Sayfalar, Üyeler, Firmalar x2, Mevzuat, Yazışmalar, Mesajlar, Ayarlar)
- 🎨 Logo paletinden ilham (altın/yeşil/krem)
- 🔁 Otomatik revalidatePath cache yönetimi

## 🚀 Hızlı Başlangıç

Detaylı kurulum için [`KURULUM.md`](./KURULUM.md) dosyasını okuyun.

```bash
# 1. Klonla
git clone https://github.com/KULLANICI/bifuder.git
cd bifuder

# 2. Bağımlılıkları yükle
npm install

# 3. Ortam değişkenlerini ayarla
cp .env.local.example .env.local
# .env.local'i düzenle (Neon, Auth.js, R2 bilgileri)

# 4. Veritabanı şemasını uygula
npx prisma migrate deploy

# 5. İlk admin kullanıcısını oluştur
ADMIN_EMAIL=info@bifuder.org ADMIN_PASSWORD=guclu-bir-sifre node scripts/seed-admin.mjs

# 6. Geliştirme sunucusunu başlat
npm run dev
```

Sonra:
- Site: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## 📁 Klasör Yapısı

```
bifuder/
├── app/
│   ├── (public)/                    # Public site sayfaları
│   │   ├── duyurular/, haberler/, kurulus/, ...
│   │   ├── iletisim/                # CSR + Server Action
│   │   └── layout.tsx               # Header + Footer
│   ├── admin/
│   │   ├── (auth)/login/            # Auth.js giriş
│   │   ├── (dashboard)/             # Korumalı admin sayfaları
│   │   │   ├── dashboard/
│   │   │   ├── duyurular/, haberler/, sayfalar/, ...
│   │   │   ├── mesajlar/, ayarlar/, sifre-degistir/
│   │   │   └── layout.tsx           # Sidebar + Topbar (middleware ile korumalı)
│   │   └── page.tsx                 # /admin → /admin/dashboard
│   ├── api/
│   │   ├── auth/[...nextauth]/      # Auth.js route handler
│   │   └── upload/                  # R2 dosya yükleme endpoint'i (auth korumalı)
│   ├── globals.css                  # Tailwind + özel stiller
│   ├── layout.tsx                   # Root layout
│   └── not-found.tsx                # 404 sayfası
├── components/
│   ├── ui/                          # shadcn/ui (Button, Input, ...)
│   ├── public/                      # Header, Footer, PageBanner, Nav
│   └── admin/                       # Sidebar, AdminShell, RichEditor, SilButton
├── lib/
│   ├── prisma.ts                    # Prisma client (singleton)
│   ├── storage/upload.ts            # Cloudflare R2 helpers
│   ├── ayarlar.ts                   # Site ayarları (cache'li)
│   └── utils.ts                     # cn(), trTarih(), kisalt(), slug()
├── prisma/schema.prisma             # Veritabanı şeması + migration'lar
├── types/database.ts                # Tip tanımları
├── auth.ts / auth.config.ts         # Auth.js yapılandırması
├── middleware.ts                    # /admin/* rota koruması (edge-uyumlu)
├── scripts/seed-admin.mjs           # İlk admin kullanıcı oluşturma
└── public/images/                   # Logo, TC logosu vb.
```

## 🔐 Güvenlik

- ✅ **Yetkilendirme**: Her admin Server Action'ı `auth()` ile oturum kontrolü yapar
- ✅ **Public okuma**: yalnızca `aktif = true` kayıtlar admin dışı sayfalarda gösterilir
- ✅ **Server Actions** ile tüm mutasyonlar
- ✅ **Auth.js** (bcrypt hash'li şifre, JWT tabanlı oturum)
- ✅ **Middleware** ile `/admin/*` rotaları koruması
- ✅ **Zod** ile input validation

## 📜 Lisans

Bu proje BİFUDER için özel olarak geliştirilmiştir.
