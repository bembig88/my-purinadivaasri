"use client";

import { useState } from "react";

export default function ContactForm() {

  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [pesan, setPesan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const textWA = `
Nama: ${nama}
No HP: ${hp}
Pesan: ${pesan}
`;

    window.open(
      `https://wa.me/6282115489857?text=${encodeURIComponent(textWA)}`,
      "_blank"
    );
  };

  return (
    <section className="bg-green-50 py-20">
      <div className="max-w-xl mx-auto px-4">

        <h2 className="text-4xl font-bold mb-8 text-center">
          Form Minat Pembelian
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama"
            className="border p-3 w-full rounded"
          />

          <input
            value={hp}
            onChange={(e) => setHp(e.target.value)}
            placeholder="Nomor WhatsApp"
            className="border p-3 w-full rounded"
          />

          <textarea
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            placeholder="Pesan"
            rows={4}
            className="border p-3 w-full rounded"
          />

          <button
            type="submit"
            className="
              bg-green-600
              hover:bg-green-700
              text-white
              px-6
              py-3
              rounded
              w-full
            "
          >
            Kirim ke WhatsApp
          </button>

        </form>
      </div>
    </section>
  );
}