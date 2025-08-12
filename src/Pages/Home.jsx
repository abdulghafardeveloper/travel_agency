import Hero from "../Components/Hero";
import DestinationCard from "../Components/Destinatoincard";

export default function Home() {
  const destinations = [
    {
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      title: "Bali, Indonesia",
      price: "$799",
    },
    {
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      title: "Paris, France",
      price: "$1,299",
    },
    {
      image:
        "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=80",
      title: "Santorini, Greece",
      price: "$999",
    },
  ];

  return (
    <>
      <Hero />
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Popular Destinations
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <DestinationCard
              key={index}
              image={dest.image}
              title={dest.title}
              price={dest.price}
            />
          ))}
        </div>
      </section>
    </>
  );
}
