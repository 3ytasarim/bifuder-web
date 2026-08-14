# BİFUDER - Resmi Web Sitesi

**Biyosidal ve Fumigasyon Uygulayıcıları Derneği** için modern, ölçeklenebilir kurumsal web sitesi ve yönetim paneli.

## 🛠️ Teknoloji Yığını

- **Framework:** [Next.js 15](https://nextjs.org) (App Router) + React 18
- **Dil:** TypeScript (strict mode)
- **Stil:** [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- **Veritabanı & Auth:** [Supabase](https://supabase.com) (PostgreSQL + Row Level Security)
- **Dosya Yönetimi:** Supabase Storage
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
- 🔐 Supabase Auth (e-posta/şifre)
- 📊 İstatistikli dashboard
- 📝 TipTap zengin metin editörü
- 📤 Supabase Storage ile dosya yükleme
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
# .env.local'i düzenle (Supabase URL ve anon key)

# 4. Supabase şemasını yükle
# Supabase Dashboard > SQL Editor > supabase/schema.sql içeriğini çalıştır

# 5. Geliştirme sunucusunu başlat
npm run dev
```

Sonra:
- Site: http://localhost:3000
- Admin: http://localhost:3000/admin

## 📁 Klasör Yapısı

```
bifuder/
├── app/
│   ├── (public)/                    # Public site sayfaları
│   │   ├── duyurular/, haberler/, kurulus/, ...
│   │   ├── iletisim/                # CSR + Server Action
│   │   └── layout.tsx               # Header + Footer
│   ├── admin/
│   │   ├── (auth)/login/            # Supabase Auth giriş
│   │   ├── (dashboard)/             # Korumalı admin sayfaları
│   │   │   ├── dashboard/
│   │   │   ├── duyurular/, haberler/, sayfalar/, ...
│   │   │   ├── mesajlar/, ayarlar/, sifre-degistir/
│   │   │   └── layout.tsx           # Sidebar + Topbar (middleware ile korumalı)
│   │   └── page.tsx                 # /admin → /admin/dashboard
│   ├── globals.css                  # Tailwind + özel stiller
│   ├── layout.tsx                   # Root layout
│   └── not-found.tsx                # 404 sayfası
├── components/
│   ├── ui/                          # shadcn/ui (Button, Input, ...)
│   ├── public/                      # Header, Footer, PageBanner, Nav
│   └── admin/                       # Sidebar, AdminShell, RichEditor, SilButton
├── lib/
│   ├── supabase/                    # Client, Server, Middleware
│   ├── storage/upload.ts            # Storage helpers
│   ├── ayarlar.ts                   # Site ayarları (cache'li)
│   └── utils.ts                     # cn(), trTarih(), kisalt(), slug()
├── types/database.ts                # Tip tanımları
├── supabase/schema.sql              # PostgreSQL şema + RLS politikaları
├── middleware.ts                    # Session koruması (RSC ile uyumlu)
└── public/images/                   # Logo, TC logosu vb.
```

## 🔐 Güvenlik

- ✅ **Row Level Security (RLS)** her tabloda etkin
- ✅ **Public okuma**: yalnızca `aktif = true` kayıtlar
- ✅ **Yazma yetkisi**: yalnızca `authenticated` rolü
- ✅ **Server Actions** ile tüm mutasyonlar
- ✅ **Supabase Auth** (bcrypt'ten daha güvenli, JWT tabanlı)
- ✅ **Middleware** ile `/admin/*` rotaları koruması
- ✅ **Zod** ile input validation

## 📜 Lisans

Bu proje BİFUDER için özel olarak geliştirilmiştir.

