import { createFileRoute } from "@tanstack/react-router";
import heroLobby from "@/assets/hero-lobby.jpg";
import amenityBistro from "@/assets/amenity-bistro.jpg";
import amenityBar from "@/assets/amenity-bar.jpg";
import roomExecutive from "@/assets/room-executive.jpg";
import roomTerrace from "@/assets/room-terrace.jpg";
import roomTwin from "@/assets/room-twin.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sodere Hotel — Refined Hospitality in Addis Ababa" },
      {
        name: "description",
        content:
          "A boutique sanctuary in the heart of Addis Ababa. Discover refined rooms, Ethiopian dining, and timeless hospitality at Sodere Hotel.",
      },
      { property: "og:title", content: "Sodere Hotel — Refined Hospitality in Addis Ababa" },
      {
        property: "og:description",
        content: "A boutique sanctuary in the heart of Addis Ababa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const rooms = [
  {
    name: "Executive King Suite",
    desc: "King bed with private kitchenette and lounge.",
    price: "$310",
    image: roomExecutive,
  },
  {
    name: "Deluxe Twin",
    desc: "Carved headboards and warm lamplight for two.",
    price: "$220",
    image: roomTwin,
  },
  {
    name: "Twin Junior Suite",
    desc: "Expansive twin layout with sitting area.",
    price: "$260",
    image: roomTwin,
  },
  {
    name: "Executive Loft",
    desc: "Open-plan loft with kitchenette for extended stays.",
    price: "$340",
    image: roomExecutive,
  },
  {
    name: "Classic Twin",
    desc: "Refined twin room with hardwood floors.",
    price: "$180",
    image: roomTwin,
  },
  {
    name: "City View Studio",
    desc: "Light-filled studio overlooking the boulevard.",
    price: "$200",
    image: roomTerrace,
  },
];

const amenities = [
  {
    n: "01",
    title: "Ethiopic Spa",
    desc: "Traditional healing rituals and modern wellness therapies.",
  },
  {
    n: "02",
    title: "Sodere Kitchen",
    desc: "Authentic flavors of Addis Ababa curated by local chefs.",
  },
  {
    n: "03",
    title: "The Garden",
    desc: "A hidden oasis of lush greenery in the city center.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-cream text-forest font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-cream/80 backdrop-blur-md border-b border-forest/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#top" className="font-display text-2xl font-bold tracking-tight text-forest">
              SODERE
            </a>
            <div className="hidden md:flex gap-7 text-xs uppercase tracking-widest font-medium">
              <a href="#rooms" className="hover:text-gold transition-colors">Rooms</a>
              <a href="#dining" className="hover:text-gold transition-colors">Dining</a>
              <a href="#spa" className="hover:text-gold transition-colors">Spa</a>
              <a href="#location" className="hover:text-gold transition-colors">Contact</a>
            </div>
          </div>
          <a
            href="#rooms"
            className="bg-forest text-cream px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
          >
            Reserve a Stay
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-5 z-10">
            <h2 className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4">
              Welcome to Addis Ababa
            </h2>
            <h1 className="font-display text-6xl lg:text-8xl leading-[1.05] mb-8">
              Refined <br />
              <span className="italic">Serenity</span>
            </h1>
            <p className="text-slate text-lg mb-10 max-w-md leading-relaxed">
              Experience the heart of Ethiopia from our sanctuary of comfort, where traditional
              warmth meets contemporary luxury.
            </p>
            <div className="flex items-center gap-6">
              <div className="h-px w-12 bg-gold" />
              <a href="#location" className="uppercase tracking-widest text-[10px] font-bold">
                Discover Our Story
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 relative">
            <img
              src={heroLobby}
              alt="The grand lobby at Sodere Hotel, Addis Ababa"
              width={1200}
              height={1536}
              className="w-full aspect-[4/5] object-cover rounded-sm"
            />
            <div className="absolute -bottom-10 -left-10 bg-gold px-12 py-10 hidden lg:block">
              <p className="text-cream font-display text-2xl italic">Since 1994</p>
            </div>
          </div>
        </div>
      </header>

      {/* The Collection */}
      <section id="rooms" className="py-32 px-6 bg-forest text-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-20">
            <div>
              <h2 className="font-display text-4xl lg:text-5xl mb-4">The Collection</h2>
              <p className="text-cream/60 max-w-sm">
                Designed for contemplation and rest, each room reflects the vibrant spirit of our
                city.
              </p>
            </div>
            <a
              href="#rooms"
              className="text-gold border-b border-gold/30 pb-1 text-sm uppercase tracking-widest self-start"
            >
              View All Suites
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {rooms.map((r) => (
              <div key={r.name} className="group cursor-pointer">
                <div className="overflow-hidden mb-6">
                  <img
                    src={r.image}
                    alt={r.name}
                    loading="lazy"
                    width={800}
                    height={1024}
                    className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-2xl mb-2">{r.name}</h3>
                <p className="text-cream/50 text-sm mb-4">{r.desc}</p>
                <span className="text-gold font-semibold">
                  {r.price}{" "}
                  <span className="text-xs font-normal opacity-60">/ night</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Sodere */}
      <section id="spa" className="py-32 bg-cream px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={amenityBistro}
              alt="Ethiopian coffee being poured at the Sodere bistro"
              loading="lazy"
              width={800}
              height={800}
              className="aspect-square object-cover"
            />
            <img
              id="dining"
              src={amenityBar}
              alt="Sodere rooftop bar at dusk overlooking Addis Ababa"
              loading="lazy"
              width={800}
              height={800}
              className="aspect-square object-cover mt-12"
            />
          </div>
          <div>
            <h2 className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-6">
              Life at Sodere
            </h2>
            <h3 className="font-display text-4xl lg:text-5xl mb-8 leading-tight">
              Where Leisure is <br />
              an Art Form
            </h3>
            <ul className="space-y-6">
              {amenities.map((a, i) => (
                <li
                  key={a.n}
                  className={`flex gap-6 ${i < amenities.length - 1 ? "pb-6 border-b border-forest/10" : ""}`}
                >
                  <span className="text-gold font-display text-xl">{a.n}</span>
                  <div>
                    <h4 className="font-semibold uppercase tracking-widest text-sm mb-1">
                      {a.title}
                    </h4>
                    <p className="text-slate text-sm">{a.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-forest text-cream py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <h2 className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4">
                The Gallery
              </h2>
              <h3 className="font-display text-4xl lg:text-5xl">A House in Detail</h3>
            </div>
            <p className="text-cream/50 max-w-sm">
              Quiet corridors, framed views of Addis, and considered interiors throughout.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src={roomTerrace} alt="View from the balcony onto the courtyard and Addis Ababa skyline" loading="lazy" className="col-span-2 row-span-2 w-full h-full aspect-square object-cover" />
            <img src={heroLobby} alt="Polished marble corridor at Sodere Hotel" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={roomExecutive} alt="In-room kitchenette with granite counter" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={roomTwin} alt="Stair landing with framed artwork" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={roomTerrace} alt="Window view through sheer curtains" loading="lazy" className="w-full aspect-square object-cover" />
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer
        id="location"
        className="bg-forest text-cream/40 py-20 px-6 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-cream font-display text-3xl mb-6">Sodere Hotel</h4>
            <p className="max-w-xs mb-8">
              Experience the pinnacle of hospitality in Ethiopia's vibrant capital.
            </p>
          </div>
          <div>
            <h5 className="text-cream uppercase tracking-widest text-[10px] font-bold mb-6">
              Contact
            </h5>
            <p className="text-sm leading-relaxed">
              Bole Road, Addis Ababa
              <br />
              Ethiopia
              <br />
              +251 11 000 0000
            </p>
          </div>
          <div>
            <h5 className="text-cream uppercase tracking-widest text-[10px] font-bold mb-6">
              Connect
            </h5>
            <div className="flex flex-col gap-3 text-sm">
              <a href="https://www.instagram.com/sodere_hotel_au/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Instagram</a>
              <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-gold transition-colors">Twitter</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 text-[10px] uppercase tracking-[0.2em]">
          <p>© 2026 Sodere Hotel Addis Ababa</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-cream">Privacy</a>
            <a href="#" className="hover:text-cream">Terms</a>
            <a href="#" className="hover:text-cream">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
