"use client";

import { QRCodeSVG } from "qrcode.react";

interface Props {
  firmaAdi: string;
  sertifikaNo: string;
  tarih: string;
}

const NAVY = "#0f3a5f";
const GOLD = "#c9a961";
const FONT = '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function tarihFormatTR(t: string) {
  if (!t) return "";
  try {
    return new Date(t).toLocaleDateString("tr-TR");
  } catch {
    return t;
  }
}

export function SertifikaPreview({ firmaAdi, sertifikaNo, tarih }: Props) {
  const tarihStr = tarihFormatTR(tarih);
  const firma = (firmaAdi || "—").toUpperCase();
  const dogrulamaUrl = `https://bifuder.org/sertifika/${sertifikaNo}`;

  return (
    <div
      style={{
        width: 1123,
        height: 794,
        position: "relative",
        background: "#ffffff",
        fontFamily: FONT,
        boxSizing: "border-box",
      }}
    >
      {/* Altın çift çerçeve */}
      <div
        style={{
          position: "absolute",
          inset: 15,
          border: `3px solid ${GOLD}`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 22,
          border: `1px solid ${GOLD}`,
          pointerEvents: "none",
        }}
      />

      {/* İçerik — 3 blok flex space-between ile dikey dengeli dağılır */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "40px 60px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        {/* BLOK 1: ÜST — Logo + BİFUDER yazı bloğu (ortalı) */}
        <div style={{ textAlign: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="BİFUDER"
            width={140}
            height={140}
            crossOrigin="anonymous"
            style={{
              width: 140,
              height: 140,
              objectFit: "contain",
              margin: "0 auto 8px auto",
              display: "block",
            }}
          />
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: NAVY,
              letterSpacing: 10,
              fontFamily: FONT,
              lineHeight: 1,
            }}
          >
            BİFUDER
          </div>
          <div
            style={{
              fontSize: 12,
              color: NAVY,
              letterSpacing: 3,
              marginTop: 4,
              fontFamily: FONT,
              fontWeight: 500,
            }}
          >
            BİYOSİDAL VE FUMİGASYON UYGULAYICILARI DERNEĞİ
          </div>
          <div
            style={{
              fontSize: 10,
              color: "#888",
              letterSpacing: 2,
              marginTop: 2,
              fontStyle: "italic",
              fontFamily: FONT,
            }}
          >
            Biocidal and Fumigation Practitioners Association
          </div>
        </div>

        {/* BLOK 2: ORTA — Başlık + Firma + Açıklama */}
        <div>
        {/* BAŞLIK */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: NAVY,
              letterSpacing: 6,
              fontFamily: FONT,
              lineHeight: 1.05,
            }}
          >
            ÜYELİK SERTİFİKASI
          </div>
          <div
            style={{
              fontSize: 14,
              color: "#888",
              letterSpacing: 3,
              fontStyle: "italic",
              marginTop: 3,
              fontFamily: FONT,
            }}
          >
            Certificate of Membership
          </div>
          <div
            style={{
              width: 200,
              height: 2,
              background: GOLD,
              margin: "8px auto 0",
            }}
          />
        </div>

        {/* FİRMA */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <div
            style={{
              fontSize: 12,
              color: NAVY,
              letterSpacing: 4,
              marginBottom: 6,
              fontFamily: FONT,
              fontWeight: 700,
            }}
          >
            BU SERTİFİKA
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: GOLD,
              fontFamily: FONT,
              padding: "0 80px",
              lineHeight: 1.2,
            }}
          >
            {firma}
          </div>
        </div>

        {/* AÇIKLAMA */}
        <div
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "#333",
            lineHeight: 1.65,
            maxWidth: 820,
            margin: "14px auto 0",
            fontFamily: FONT,
          }}
        >
          <div>
            unvanlı şirketin, Biyosidal ve Fumigasyon Uygulayıcıları Derneği
            (BİFUDER)&apos;nin
          </div>
          <div>resmi ve aktif bir üyesi olduğunu, dernek tüzüğü çerçevesinde</div>
          <div style={{ fontWeight: 700, color: NAVY, margin: "2px 0", fontSize: 13 }}>
            GEREKLİ BAKANLIK İZİNLERİ VE KALİTELENDİRME BELGELERİNE SAHİP OLARAK
          </div>
          <div>BİFUDER çatısı altında hizmet verdiğini belgelemek amacıyla düzenlenmiştir.</div>
          <div
            style={{
              marginTop: 8,
              fontSize: 11,
              color: "#888",
              fontStyle: "italic",
            }}
          >
            This certifies that the company named above holds all required ministerial permits
            and quality certifications, and is an official and active member of BİFUDER.
          </div>
        </div>
        </div>

        {/* BLOK 3: ALT — 3 kolon: İletişim+QR | ONAYLI damga | İmza */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 20,
            alignItems: "end",
          }}
        >
          {/* SOL: İletişim + QR */}
          <div style={{ fontSize: 11, color: NAVY, lineHeight: 1.6, fontFamily: FONT }}>
            <div>Tel: 0216 447 11 17</div>
            <div>E-posta: info@bifuder.org</div>
            <div>Web: www.bifuder.org</div>

            <div
              style={{
                marginTop: 8,
                display: "flex",
                gap: 10,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: 4,
                  border: `1px solid ${GOLD}`,
                  lineHeight: 0,
                }}
              >
                <QRCodeSVG
                  value={dogrulamaUrl}
                  size={70}
                  level="M"
                  bgColor="#ffffff"
                  fgColor={NAVY}
                />
              </div>

              <div style={{ fontSize: 9, color: "#666" }}>
                <div style={{ fontWeight: 700, color: NAVY }}>SERTİFİKA NO</div>
                <div
                  style={{
                    fontSize: 11,
                    color: NAVY,
                    fontFamily: "monospace",
                    fontWeight: 700,
                  }}
                >
                  {sertifikaNo || "—"}
                </div>
                <div style={{ fontWeight: 700, color: NAVY, marginTop: 3 }}>TARİH</div>
                <div style={{ fontSize: 11, color: NAVY }}>{tarihStr}</div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 8,
                    color: "#999",
                    letterSpacing: 1.5,
                    fontStyle: "italic",
                    textAlign: "left",
                    fontFamily: FONT,
                    lineHeight: 1.5,
                  }}
                >
                  Doğrulamak için QR&apos;ı taratın
                  <span
                    style={{
                      display: "block",
                      fontSize: 7,
                      color: "#bbb",
                      marginTop: 1,
                    }}
                  >
                    Scan QR code to verify
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ORTA: ONAYLI / VERIFIED damgası */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                border: `3px solid ${GOLD}`,
                background: "rgba(201, 169, 97, 0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: "50%",
                  border: `1.5px solid ${GOLD}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke={GOLD}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: GOLD,
                    letterSpacing: 2,
                    fontFamily: FONT,
                  }}
                >
                  ONAYLI
                </div>
                <div
                  style={{
                    fontSize: 7,
                    color: GOLD,
                    letterSpacing: 1.5,
                    fontStyle: "italic",
                    fontFamily: FONT,
                  }}
                >
                  VERIFIED
                </div>
              </div>
            </div>
          </div>

          {/* SAĞ: İmza + elektronik imza ibaresi */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: NAVY,
                fontFamily: FONT,
                lineHeight: 1,
                marginBottom: 10,
              }}
            >
              Ercan TEZCAN
            </div>
            <div
              style={{
                borderTop: `1px solid ${NAVY}`,
                width: 200,
                margin: "0 auto",
                paddingTop: 6,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: NAVY,
                  letterSpacing: 1,
                  fontWeight: 700,
                  fontFamily: FONT,
                }}
              >
                YÖNETİM KURULU BAŞKANI
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: "#888",
                  fontStyle: "italic",
                  fontFamily: FONT,
                }}
              >
                Chairman of the Board
              </div>
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 9,
                color: "#888",
                fontStyle: "italic",
                lineHeight: 1.4,
                fontFamily: FONT,
              }}
            >
              Bu sertifika elektronik olarak imzalanmıştır.
              <br />
              <span style={{ fontSize: 8 }}>This certificate is electronically signed.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
