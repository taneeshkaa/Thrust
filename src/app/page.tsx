import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import AircraftCard from "@/components/aircraftcard";
import ManufacturerCard from "@/components/manufacturercard";

export default function Home(){
  return (
    <main>
      <Navbar />
      <Hero />
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold mb-6">
          Featured Aircraft
        </h2>

        <div className="grid grid-cols-3 gap-6">
          <AircraftCard
          name="Boeing 737 MAX"
          manufacturer="Boeing"
          />

          <AircraftCard
           name="Airbus A320neo"
           manufacturer="Airbus"
           />

          <AircraftCard
          name="ATR 72"
          manufacturer="ATR"
      />
        </div>
      </section>

      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold mb-6">
          Manufacturers
        </h2>

        <div className="grid grid-cols-3 gap-6">
          <ManufacturerCard name="Boeing" />
          <ManufacturerCard name="Airbus" />
          <ManufacturerCard name="ATR" />
        </div>
      </section>
    </main>
  );
}