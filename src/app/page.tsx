import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import AircraftCard from "@/components/aircraftcard";
import ManufacturerCard from "@/components/manufacturercard";
import {aircraft} from "@/data/aircraft";
import FlightForceCard from "@/components/flightforcecard";
import { flightForces } from "@/data/FlightForces";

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
          {aircraft.map((plane) => (
            <AircraftCard
              key={plane.id}
              name={plane.name}
              manufacturer={plane.manufacturer}
            />
          ))}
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

      <section className="px-8 pb-20">
  <h2 className="text-4xl font-bold mb-8">
    The Science of Flight
  </h2>

  <div className="grid grid-cols-2 gap-6">
    {flightForces.map((force) => (
      <FlightForceCard
        key={force.id}
        title={force.title}
        description={force.description}
      />
    ))}
  </div>
</section>
    </main>
  );
}