import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dashboard Indonesia Economic EWS",
  description:
    "Dashboard riset Indonesia Economic EWS 3.2: sistem peringatan dini makro-keuangan bulanan dengan tiga radar risiko dan satu penilaian risiko keseluruhan. Akses terbatas dengan kata sandi.",
  alternates: { canonical: "/ews" },
};

const facts = [
  ["Cakupan", "Sistem peringatan dini (early warning system) makro-keuangan Indonesia, dengan data bulanan."],
  ["Susunan", "Tiga radar risiko, satu penilaian risiko keseluruhan, dan delapan modul tetap."],
  ["Data", "Snapshot rilis yang diperbarui secara berkala, bukan data langsung (real-time)."],
  ["Akses", "Terbatas, dengan kata sandi. Tidak diindeks mesin pencari."],
];

export default function EwsPage() {
  const live = site.ewsDashboardLive;

  return (
    <section className="container-page py-20">
      <SectionTitle
        eyebrow="Proyek"
        title="Dashboard Indonesia Economic EWS"
        description="Alat riset untuk membaca tekanan pada perekonomian Indonesia secara lebih awal dan terstruktur."
      />

      <div className="mt-10 flex flex-wrap items-center gap-4">
        {live ? (
          <a
            href={site.ewsDashboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Buka dashboard ↗
          </a>
        ) : (
          <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-gray-500">
            Dashboard segera tersedia
          </span>
        )}
        <Link href="/contact" className="text-sm font-medium text-[var(--accent)] hover:underline">
          Minta akses →
        </Link>
      </div>

      <dl className="mt-12 grid gap-5 md:grid-cols-2">
        {facts.map(([label, text]) => (
          <div key={label} className="rounded-[1.5rem] border border-black/10 bg-white p-6">
            <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{label}</dt>
            <dd className="mt-3 leading-7 text-gray-700">{text}</dd>
          </div>
        ))}
      </dl>

      <aside className="mt-12 rounded-2xl bg-[var(--accent-soft)] p-6 text-sm leading-6 text-gray-700">
        <p className="font-semibold text-gray-900">Status: prototipe riset</p>
        <p className="mt-2">
          Skor dan ambang risiko di dashboard ini belum dikalibrasi dan belum divalidasi secara
          independen, sehingga tidak boleh dibaca sebagai peluang krisis. Dashboard ini merupakan riset
          pribadi, tidak mencerminkan sikap instansi tempat penulis bekerja, dan bukan saran investasi.
        </p>
      </aside>

      <p className="mt-10 text-sm text-gray-600">
        Latar pemikirannya ada di artikel{" "}
        <Link href="/articles/ews-ekonomi-dan-kualitas-pertumbuhan" className="text-[var(--accent)] hover:underline">
          Early Warning System Ekonomi dan Kualitas Pertumbuhan
        </Link>
        .
      </p>
    </section>
  );
}
