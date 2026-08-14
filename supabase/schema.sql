-- ============================================================
-- BİFUDER - Supabase / PostgreSQL Şeması
-- Bu dosyayı Supabase SQL Editor'de çalıştırın
-- ============================================================

-- ---- Site Ayarları ----
CREATE TABLE site_ayarlar (
  id SERIAL PRIMARY KEY,
  anahtar VARCHAR(50) NOT NULL UNIQUE,
  deger TEXT,
  guncelleme_tarihi TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_ayarlar (anahtar, deger) VALUES
('site_adi', 'BİFUDER'),
('site_tam_adi', 'Biyosidal ve Fumigasyon Uygulayıcıları Derneği'),
('iletisim_adres', 'İstasyon Mah. Yediğöl Sok. No:4 D:27 Tuzla / İstanbul'),
('iletisim_tel', '0216 447 11 17'),
('iletisim_cep', '0532 611 20 75'),
('iletisim_email', 'info@bifuder.org'),
('iletisim_web', 'www.bifuder.org'),
('baskan_ad', 'Ercan TEZCAN'),
('baskan_unvan', 'Yönetim Kurulu Başkanı');

-- ---- Statik Sayfalar (Kuruluş, Misyon-Vizyon vb.) ----
CREATE TABLE sayfalar (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  baslik VARCHAR(200) NOT NULL,
  icerik TEXT,
  guncelleme_tarihi TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO sayfalar (slug, baslik, icerik) VALUES
('kurulus', 'Kuruluş ve Kurucular',
'<p>Biyosidal ve Fumigasyon Uygulayıcıları Derneği (BİFUDER), Türkiye genelinde halk sağlığı alanında faaliyet gösteren biyosidal ve fumigasyon uygulayıcı firmaları çatısı altında toplamak amacıyla kurulmuştur.</p>
<p>Derneğimiz, sektörde mesleki standartların yükseltilmesi, üye firmaların hak ve menfaatlerinin korunması, mevzuata uygun hizmet üretimi ile kamu sağlığının ve çevrenin korunması ilkeleri doğrultusunda çalışmalarını sürdürmektedir.</p>
<h4>Kurucu Üyelerimiz</h4>
<p>Sektörün önde gelen, deneyimli ve ruhsatlı firma temsilcilerinden oluşan kurucu üyelerimiz, derneğin temellerini atmıştır.</p>'),

('misyon-vizyon', 'Misyon ve Vizyon',
'<h4>Misyonumuz</h4>
<p>Biyosidal ve fumigasyon uygulamaları alanında faaliyet gösteren ruhsatlı firmaları ortak bir çatı altında toplayarak; mesleki etiği, mevzuata uygun uygulamayı ve halk sağlığı bilincini yaygınlaştırmak. Üyelerimiz arasında dayanışmayı güçlendirmek, ilgili kamu kurumları ile etkin iletişim kurarak sektörün sorunlarına kalıcı çözümler üretmek.</p>
<h4>Vizyonumuz</h4>
<p>Türkiye''de biyosidal ve fumigasyon sektörünün referans kuruluşu olmak; bilimsel temelli, çevreye duyarlı ve uluslararası standartlarda hizmet üreten bir uygulayıcı topluluğu oluşturmak. Toplum sağlığının korunmasında öncü ve güvenilir bir sivil toplum kuruluşu olarak tanınmaktır.</p>');

-- ---- Duyurular ----
CREATE TABLE duyurular (
  id SERIAL PRIMARY KEY,
  baslik VARCHAR(255) NOT NULL,
  ozet VARCHAR(500),
  icerik TEXT,
  dosya_url TEXT,
  tarih DATE NOT NULL,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO duyurular (baslik, ozet, icerik, tarih) VALUES
('2025 Yılı Olağan Genel Kurul Toplantısı', 'Derneğimizin 2025 yılı olağan genel kurul toplantısı düzenlenecektir.', '<p>Sayın üyelerimiz,</p><p>Derneğimizin 2025 yılı olağan genel kurul toplantısı tüm üyelerimizin katılımıyla gerçekleştirilecektir. Detaylar üyelerimize ayrıca bildirilecektir.</p>', '2025-03-15'),
('Biyosidal Ürün Yönetmeliği Güncellemeleri', 'Yönetmelikteki son değişiklikler hakkında bilgilendirme.', '<p>Sağlık Bakanlığı tarafından yayımlanan güncellemeler doğrultusunda üyelerimizin dikkatine sunulmuştur.</p>', '2025-02-20'),
('Üye Aidat Ödemeleri Hakkında', '2025 yılı aidat ödeme süreci başlamıştır.', '<p>2025 yılı aidat ödemelerinizi dernek hesabına yatırabilirsiniz.</p>', '2025-01-10');

-- ---- Haberler & Blog ----
CREATE TABLE haberler (
  id SERIAL PRIMARY KEY,
  baslik VARCHAR(255) NOT NULL,
  ozet VARCHAR(500),
  icerik TEXT,
  gorsel_url TEXT,
  tarih DATE NOT NULL,
  kategori VARCHAR(50) DEFAULT 'Haber',
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO haberler (baslik, ozet, icerik, tarih, kategori) VALUES
('Sektörel İşbirliği Toplantısı Gerçekleştirildi', 'İlgili kamu kurumları ve sektör temsilcileri ile bir araya gelindi.', '<p>Derneğimiz tarafından düzenlenen sektörel işbirliği toplantısında, biyosidal ve fumigasyon alanında karşılaşılan sorunlar ve çözüm önerileri ele alındı.</p>', '2025-04-05', 'Haber'),
('Halk Sağlığında Biyosidal Uygulamaların Önemi', 'Biyosidal uygulamaların kamu sağlığına etkisi üzerine bir değerlendirme.', '<p>Biyosidal ürünlerin doğru ve mevzuata uygun kullanımı, halk sağlığının korunmasında kritik öneme sahiptir.</p>', '2025-03-22', 'Blog');

-- ---- Üyeler ----
CREATE TABLE uyeler (
  id SERIAL PRIMARY KEY,
  firma_adi VARCHAR(255) NOT NULL,
  yetkili_ad_soyad VARCHAR(100),
  sehir VARCHAR(50),
  telefon VARCHAR(30),
  email VARCHAR(100),
  web_sitesi VARCHAR(255),
  uyelik_tarihi DATE,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

-- ---- Ruhsatlı Fumigasyon Firmaları ----
CREATE TABLE firmalar_fumigasyon (
  id SERIAL PRIMARY KEY,
  firma_adi VARCHAR(255) NOT NULL,
  ruhsat_no VARCHAR(100),
  sehir VARCHAR(50),
  telefon VARCHAR(30),
  email VARCHAR(100),
  adres TEXT,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

-- ---- Ruhsatlı Biyosidal Firmaları ----
CREATE TABLE firmalar_biyosidal (
  id SERIAL PRIMARY KEY,
  firma_adi VARCHAR(255) NOT NULL,
  ruhsat_no VARCHAR(100),
  sehir VARCHAR(50),
  telefon VARCHAR(30),
  email VARCHAR(100),
  adres TEXT,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

-- ---- Mevzuat ----
CREATE TABLE mevzuat (
  id SERIAL PRIMARY KEY,
  baslik VARCHAR(255) NOT NULL,
  aciklama TEXT,
  kategori VARCHAR(100) DEFAULT 'Yönetmelik',
  dosya_url TEXT,
  dis_link VARCHAR(500),
  yayim_tarihi DATE,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO mevzuat (baslik, aciklama, kategori, yayim_tarihi) VALUES
('Biyosidal Ürünler Yönetmeliği', 'Sağlık Bakanlığı tarafından yayımlanan Biyosidal Ürünler Yönetmeliği.', 'Yönetmelik', '2022-12-31'),
('Halk Sağlığı Alanında Haşerelere Karşı İlaçlama Usul ve Esasları Hakkında Yönetmelik', 'Halk sağlığı alanında haşere mücadelesinin esaslarını düzenleyen yönetmelik.', 'Yönetmelik', '2023-05-15'),
('Bitki Karantinası Yönetmeliği (Fumigasyon)', 'Tarım ve Orman Bakanlığı bitki karantinası ve fumigasyon mevzuatı.', 'Yönetmelik', '2023-08-10');

-- ---- Resmi Yazışmalar ----
CREATE TABLE resmi_yazismalar (
  id SERIAL PRIMARY KEY,
  baslik VARCHAR(255) NOT NULL,
  aciklama TEXT,
  kurum VARCHAR(255),
  dosya_url TEXT,
  yazi_tarihi DATE,
  aktif BOOLEAN DEFAULT TRUE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

-- ---- İletişim Mesajları ----
CREATE TABLE iletisim_mesajlari (
  id SERIAL PRIMARY KEY,
  ad_soyad VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  telefon VARCHAR(30),
  konu VARCHAR(200),
  mesaj TEXT NOT NULL,
  okundu BOOLEAN DEFAULT FALSE,
  olusturma_tarihi TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) Politikaları
-- ============================================================

-- Public okuma - aktif kayıtlar herkese açık
ALTER TABLE site_ayarlar ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON site_ayarlar FOR SELECT USING (TRUE);
CREATE POLICY "Auth write" ON site_ayarlar FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE sayfalar ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON sayfalar FOR SELECT USING (TRUE);
CREATE POLICY "Auth write" ON sayfalar FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE duyurular ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON duyurular FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON duyurular FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE haberler ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON haberler FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON haberler FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE uyeler ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON uyeler FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON uyeler FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE firmalar_fumigasyon ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON firmalar_fumigasyon FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON firmalar_fumigasyon FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE firmalar_biyosidal ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON firmalar_biyosidal FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON firmalar_biyosidal FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE mevzuat ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON mevzuat FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON mevzuat FOR ALL USING (auth.role() = 'authenticated');

ALTER TABLE resmi_yazismalar ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read aktif" ON resmi_yazismalar FOR SELECT USING (aktif = TRUE);
CREATE POLICY "Auth all" ON resmi_yazismalar FOR ALL USING (auth.role() = 'authenticated');

-- İletişim mesajları: herkese INSERT (form için), sadece auth okuma
ALTER TABLE iletisim_mesajlari ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert" ON iletisim_mesajlari FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Auth read" ON iletisim_mesajlari FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Auth update" ON iletisim_mesajlari FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Auth delete" ON iletisim_mesajlari FOR DELETE USING (auth.role() = 'authenticated');

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================
-- Supabase Dashboard > Storage > New bucket ile MANUEL olarak oluşturun:
-- 1. bucket adı: "duyurular" (public)
-- 2. bucket adı: "haberler" (public)
-- 3. bucket adı: "mevzuat" (public)
-- 4. bucket adı: "yazismalar" (public)
--
-- Veya aşağıdaki SQL ile:

INSERT INTO storage.buckets (id, name, public) VALUES
  ('duyurular', 'duyurular', true),
  ('haberler', 'haberler', true),
  ('mevzuat', 'mevzuat', true),
  ('yazismalar', 'yazismalar', true)
ON CONFLICT (id) DO NOTHING;

-- Storage politikaları: herkes okuyabilir, sadece auth yazabilir
CREATE POLICY "Public read storage" ON storage.objects FOR SELECT USING (bucket_id IN ('duyurular','haberler','mevzuat','yazismalar'));
CREATE POLICY "Auth upload" ON storage.objects FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND bucket_id IN ('duyurular','haberler','mevzuat','yazismalar'));
CREATE POLICY "Auth update storage" ON storage.objects FOR UPDATE USING (auth.role() = 'authenticated' AND bucket_id IN ('duyurular','haberler','mevzuat','yazismalar'));
CREATE POLICY "Auth delete storage" ON storage.objects FOR DELETE USING (auth.role() = 'authenticated' AND bucket_id IN ('duyurular','haberler','mevzuat','yazismalar'));
