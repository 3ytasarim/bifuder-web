-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "site_ayarlar" (
    "id" SERIAL NOT NULL,
    "anahtar" VARCHAR(50) NOT NULL,
    "deger" TEXT,
    "guncelleme_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "site_ayarlar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sayfalar" (
    "id" SERIAL NOT NULL,
    "slug" VARCHAR(100) NOT NULL,
    "baslik" VARCHAR(200) NOT NULL,
    "icerik" TEXT,
    "guncelleme_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sayfalar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "duyurular" (
    "id" SERIAL NOT NULL,
    "baslik" VARCHAR(255) NOT NULL,
    "ozet" VARCHAR(500),
    "icerik" TEXT,
    "dosya_url" TEXT,
    "tarih" DATE NOT NULL,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "duyurular_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "haberler" (
    "id" SERIAL NOT NULL,
    "baslik" VARCHAR(255) NOT NULL,
    "ozet" VARCHAR(500),
    "icerik" TEXT,
    "gorsel_url" TEXT,
    "tarih" DATE NOT NULL,
    "kategori" VARCHAR(50) DEFAULT 'Haber',
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "haberler_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "uyeler" (
    "id" SERIAL NOT NULL,
    "firma_adi" VARCHAR(255) NOT NULL,
    "yetkili_ad_soyad" VARCHAR(100),
    "sehir" VARCHAR(50),
    "telefon" VARCHAR(30),
    "email" VARCHAR(100),
    "web_sitesi" VARCHAR(255),
    "uyelik_tarihi" DATE,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "kategori" VARCHAR(50) DEFAULT 'Firma',

    CONSTRAINT "uyeler_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "firmalar_fumigasyon" (
    "id" SERIAL NOT NULL,
    "firma_adi" VARCHAR(255) NOT NULL,
    "ruhsat_no" VARCHAR(100),
    "sehir" VARCHAR(50),
    "telefon" VARCHAR(30),
    "email" VARCHAR(100),
    "adres" TEXT,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "firmalar_fumigasyon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "firmalar_biyosidal" (
    "id" SERIAL NOT NULL,
    "firma_adi" VARCHAR(255) NOT NULL,
    "ruhsat_no" VARCHAR(100),
    "sehir" VARCHAR(50),
    "telefon" VARCHAR(100),
    "email" VARCHAR(100),
    "adres" TEXT,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "firmalar_biyosidal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mevzuat" (
    "id" SERIAL NOT NULL,
    "baslik" VARCHAR(255) NOT NULL,
    "aciklama" TEXT,
    "kategori" VARCHAR(100) DEFAULT 'Yönetmelik',
    "dosya_url" TEXT,
    "dis_link" VARCHAR(500),
    "yayim_tarihi" DATE,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mevzuat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resmi_yazismalar" (
    "id" SERIAL NOT NULL,
    "baslik" VARCHAR(255) NOT NULL,
    "aciklama" TEXT,
    "kurum" VARCHAR(255),
    "dosya_url" TEXT,
    "yazi_tarihi" DATE,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "resmi_yazismalar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "iletisim_mesajlari" (
    "id" SERIAL NOT NULL,
    "ad_soyad" VARCHAR(100) NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "telefon" VARCHAR(30),
    "konu" VARCHAR(200),
    "mesaj" TEXT NOT NULL,
    "okundu" BOOLEAN DEFAULT false,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "iletisim_mesajlari_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "aidatlar" (
    "id" SERIAL NOT NULL,
    "uye_id" INTEGER NOT NULL,
    "donem_tipi" VARCHAR(10) NOT NULL DEFAULT 'Yillik',
    "yil" INTEGER NOT NULL,
    "ay" INTEGER,
    "tutar" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "odeme_tarihi" DATE,
    "aciklama" VARCHAR(255),
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aidatlar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sertifikalar" (
    "id" SERIAL NOT NULL,
    "sertifika_no" VARCHAR(50) NOT NULL,
    "uye_id" INTEGER,
    "firma_adi" VARCHAR(500) NOT NULL,
    "ad_soyad" VARCHAR(255) NOT NULL,
    "tip" VARCHAR(50) DEFAULT 'Üyelik',
    "tarih" DATE NOT NULL DEFAULT CURRENT_DATE,
    "aciklama" TEXT,
    "pdf_url" TEXT,
    "olusturan_email" VARCHAR(255),
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sertifikalar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "slider_slides" (
    "id" SERIAL NOT NULL,
    "gorsel_url" TEXT NOT NULL,
    "baslik" VARCHAR(200),
    "alt_metin" VARCHAR(300),
    "buton_metni" VARCHAR(50),
    "buton_link" VARCHAR(255),
    "sira" INTEGER DEFAULT 0,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "slider_slides_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "yonetim_kurulu" (
    "id" SERIAL NOT NULL,
    "ad_soyad" VARCHAR(150) NOT NULL,
    "gorev" VARCHAR(100) NOT NULL,
    "grup" VARCHAR(50) NOT NULL DEFAULT 'YK Asil',
    "sira" INTEGER DEFAULT 0,
    "aktif" BOOLEAN DEFAULT true,
    "olusturma_tarihi" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "yonetim_kurulu_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "site_ayarlar_anahtar_key" ON "site_ayarlar"("anahtar");

-- CreateIndex
CREATE UNIQUE INDEX "sayfalar_slug_key" ON "sayfalar"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "sertifikalar_sertifika_no_key" ON "sertifikalar"("sertifika_no");

-- CreateIndex
CREATE INDEX "idx_sertifika_no" ON "sertifikalar"("sertifika_no");

-- CreateIndex
CREATE INDEX "idx_sertifika_tarih" ON "sertifikalar"("tarih" DESC);

-- CreateIndex
CREATE INDEX "idx_sertifika_uye" ON "sertifikalar"("uye_id");

-- AddForeignKey
ALTER TABLE "aidatlar" ADD CONSTRAINT "aidatlar_uye_id_fkey" FOREIGN KEY ("uye_id") REFERENCES "uyeler"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sertifikalar" ADD CONSTRAINT "sertifikalar_uye_id_fkey" FOREIGN KEY ("uye_id") REFERENCES "uyeler"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

