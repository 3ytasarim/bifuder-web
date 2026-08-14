import { notFound } from "next/navigation";
import { Reply } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { trTarih } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { MesajSilButton } from "./mesaj-sil-button";
import { mesajOkunduIsaretle } from "../actions";
import type { IletisimMesaji } from "@/types/database";

export const metadata = { title: "Mesaj Detayı" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MesajDetayPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("iletisim_mesajlari").select("*").eq("id", id).single();
  if (!data) notFound();
  const mesaj = data as IletisimMesaji;

  // Okundu olarak işaretle
  if (!mesaj.okundu) {
    await mesajOkunduIsaretle(mesaj.id);
  }

  const tarih = new Date(mesaj.olusturma_tarihi);
  const saat = `${String(tarih.getHours()).padStart(2, "0")}:${String(tarih.getMinutes()).padStart(2, "0")}`;

  return (
    <div>
      <AdminPageHeader title="Mesaj Detayı" geriHref="/admin/mesajlar" />

      <div className="bg-white rounded-lg border shadow-sm p-6">
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Gönderen:</span>
            <h5 className="text-lg font-bold text-bifuder-green-dark mt-0.5">{mesaj.ad_soyad}</h5>
          </div>
          <div className="md:text-right">
            <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Tarih:</span>
            <p className="text-sm mt-0.5">{trTarih(mesaj.olusturma_tarihi)} · {saat}</p>
          </div>
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">E-Posta:</span>
            <p className="mt-0.5">
              <a href={`mailto:${mesaj.email}`} className="text-bifuder-green hover:underline">
                {mesaj.email}
              </a>
            </p>
          </div>
          {mesaj.telefon && (
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Telefon:</span>
              <p className="mt-0.5"><a href={`tel:${mesaj.telefon}`} className="hover:text-bifuder-green">{mesaj.telefon}</a></p>
            </div>
          )}
          {mesaj.konu && (
            <div className="md:col-span-2">
              <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Konu:</span>
              <p className="mt-0.5">{mesaj.konu}</p>
            </div>
          )}
        </div>

        <hr className="my-4" />

        <div>
          <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold block mb-2">Mesaj:</span>
          <div className="p-4 rounded bg-bifuder-cream border-l-4 border-bifuder-gold whitespace-pre-wrap">
            {mesaj.mesaj}
          </div>
        </div>

        <div className="mt-6 flex gap-2 items-center">
          <Button asChild>
            <a href={`mailto:${mesaj.email}?subject=Re: ${encodeURIComponent(mesaj.konu || "")}`}>
              <Reply className="mr-1" /> Yanıtla
            </a>
          </Button>
          <MesajSilButton id={mesaj.id} />
        </div>
      </div>
    </div>
  );
}
