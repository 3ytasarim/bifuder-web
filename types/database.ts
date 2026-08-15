export type SiteAyar = {
  id: number;
  anahtar: string;
  deger: string | null;
};

export type Sayfa = {
  id: number;
  slug: string;
  baslik: string;
  icerik: string | null;
  guncelleme_tarihi: Date | string | null;
};

export type Duyuru = {
  id: number;
  baslik: string;
  ozet: string | null;
  icerik: string | null;
  dosya_url: string | null;
  tarih: string;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type Haber = {
  id: number;
  baslik: string;
  ozet: string | null;
  icerik: string | null;
  gorsel_url: string | null;
  tarih: string;
  kategori: string | null;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type Uye = {
  id: number;
  firma_adi: string;
  yetkili_ad_soyad: string | null;
  sehir: string | null;
  telefon: string | null;
  email: string | null;
  web_sitesi: string | null;
  uyelik_tarihi: string | null;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type Firma = {
  id: number;
  firma_adi: string;
  ruhsat_no: string | null;
  sehir: string | null;
  telefon: string | null;
  email: string | null;
  adres: string | null;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type Mevzuat = {
  id: number;
  baslik: string;
  aciklama: string | null;
  kategori: string | null;
  dosya_url: string | null;
  dis_link: string | null;
  yayim_tarihi: string | null;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type ResmiYazisma = {
  id: number;
  baslik: string;
  aciklama: string | null;
  kurum: string | null;
  dosya_url: string | null;
  yazi_tarihi: string | null;
  aktif: boolean | null;
  olusturma_tarihi: Date | string | null;
};

export type IletisimMesaji = {
  id: number;
  ad_soyad: string;
  email: string;
  telefon: string | null;
  konu: string | null;
  mesaj: string;
  okundu: boolean | null;
  olusturma_tarihi: Date | string | null;
};
