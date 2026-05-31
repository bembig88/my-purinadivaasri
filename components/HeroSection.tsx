export default function HeroSection() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/Rumahsatu.jpeg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-6xl mx-auto px-6 text-white">
          <h1 className="text-5xl font-bold mb-4">
            PURI NADIVA ASRI           
          </h1>
          <h1 className="text-5xl font-bold mb-4">
            Perumahan Subsidi Nyaman & Strategis
          </h1>

          <p className="text-xl mb-8">
            Cicilan ringan mulai 1 jutaan per bulan.
          </p>

          <a
            href="https://wa.me/6282115489857"
            target="_blank"
            className="bg-green-600 px-8 py-4 rounded-xl"
          >
            Hubungi Marketing
          </a>
        </div>
      </div>
    </section>
  );
}