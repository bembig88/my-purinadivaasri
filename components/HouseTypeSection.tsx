const houses = [
  {
    type: "Type 30/60",
    price: "Rp166 Juta",
    image: "/images/rumah30.jpeg",
    features: [
      "2 Kamar Tidur",
      "1 Kamar Mandi",
      "Ruang Tamu",
      "Carport"
    ]
  },
  {
    type: "Type 36/60",
    price: "Rp185 Juta",
    image: "/images/rumah36.jpeg",
    features: [
      "2 Kamar Tidur",
      "1 Kamar Mandi",
      "Dapur",
      "Pagar Dapur",
      "Carport"
    ]
  }
];

export default function HouseTypeSection() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Tipe Rumah
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {houses.map((house, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl shadow"
          >
            <img
              src={house.image}
              className="h-64 w-full object-cover"
            />

            <div className="p-8">
              <h3 className="text-2xl font-bold">
                {house.type}
              </h3>

              <p className="text-green-600 font-bold mt-2">
                {house.price}
              </p>

              <ul className="mt-5">
                {house.features.map((item, i) => (
                  <li key={i}>
                    ✔️ {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}