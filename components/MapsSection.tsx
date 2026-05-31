export default function MapsSection() {
  return (
    <section className="py-20">
      <h2 className="text-center text-4xl font-bold mb-8">
        Lokasi Perumahan
      </h2>

      <div className="max-w-6xl mx-auto">
        <iframe
        //   src="https://www.google.com/maps/embed?pb=iyWNBTAPQ15rp5iP7"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.8014403652983!2d108.52928357476183!3d-7.402071892607961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e658930c948e583%3A0x68015b7afaf2fabf!2sPuri%20Nadiva%20Asri!5e1!3m2!1sid!2sid!4v1780235402955!5m2!1sid!2sid" 
          width="100%"
          height="450"
          loading="lazy"
        />
      </div>
    </section>
  );
}