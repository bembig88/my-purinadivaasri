"use client";

import { useState } from "react";

export default function SimulasiKPR() {
  const [harga, setHarga] = useState(166000000);

  const cicilan = Math.round(harga / 180);

  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6">
          Simulasi KPR Subsidi
        </h2>

        <input
          type="number"
          value={harga}
          onChange={(e) =>
            setHarga(Number(e.target.value))
          }
          className="border p-3 w-full"
        />

        <div className="mt-6 text-2xl">
          Estimasi Cicilan:
          <span className="font-bold text-green-600">
            {" "}
            Rp {cicilan.toLocaleString("id-ID")}
          </span>
        </div>
      </div>
    </section>
  );
}