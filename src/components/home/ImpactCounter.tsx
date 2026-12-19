import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteSection } from "@/hooks/useSiteSection";
import { worldPaths } from "@/assets/maps/worldPaths";
import flagUganda from "@/assets/flags/flag-uganda.webp.asset.json";
import flagKenya from "@/assets/flags/flag-kenya.webp.asset.json";
import flagNigeria from "@/assets/flags/flag-nigeria.webp.asset.json";
import flagGhana from "@/assets/flags/flag-ghana.webp.asset.json";
import flagTanzania from "@/assets/flags/flag-tanzania.webp.asset.json";
import flagRwanda from "@/assets/flags/flag-rwanda.webp.asset.json";
import flagBotswana from "@/assets/flags/flag-botswana.webp.asset.json";
import flagNamibia from "@/assets/flags/flag-namibia.webp.asset.json";
import flagZambia from "@/assets/flags/flag-zambia.webp.asset.json";
import flagGambia from "@/assets/flags/flag-gambia.webp.asset.json";

const FALLBACK = { is_visible: true, data: { items: [] } };

const locations: { name: string; image?: string; flag: string; path: string; lon: number; lat: number; africa: boolean }[] = [
  { name: "Uganda", image: flagUganda.url, flag: "🇺🇬", path: "/therapy-in-uganda", lon: 32.6, lat: 0.3, africa: true },
  { name: "Kenya", image: flagKenya.url, flag: "🇰🇪", path: "/kenya", lon: 36.8, lat: -1.3, africa: true },
  { name: "Nigeria", image: flagNigeria.url, flag: "🇳🇬", path: "/nigeria", lon: 7.5, lat: 9.1, africa: true },
  { name: "Ghana", image: flagGhana.url, flag: "🇬🇭", path: "/ghana", lon: -0.2, lat: 5.6, africa: true },
  { name: "Tanzania", image: flagTanzania.url, flag: "🇹🇿", path: "/tanzania", lon: 35.7, lat: -6.2, africa: true },
  { name: "Rwanda", image: flagRwanda.url, flag: "🇷🇼", path: "/rwanda", lon: 30.1, lat: -1.9, africa: true },
  { name: "Botswana", image: flagBotswana.url, flag: "🇧🇼", path: "/botswana", lon: 25.9, lat: -24.6, africa: true },
  { name: "Namibia", image: flagNamibia.url, flag: "🇳🇦", path: "/namibia", lon: 17.1, lat: -22.6, africa: true },
  { name: "Zambia", image: flagZambia.url, flag: "🇿🇲", path: "/online-therapy-africa", lon: 28.3, lat: -15.4, africa: true },
  { name: "South Africa", flag: "🇿🇦", path: "/south-africa", lon: 28.2, lat: -25.7, africa: true },
  { name: "Gambia", image: flagGambia.url, flag: "🇬🇲", path: "/gambia", lon: -16.6, lat: 13.5, africa: true },
  { name: "United Kingdom", flag: "🇬🇧", path: "/uk", lon: -0.1, lat: 51.5, africa: false },
  { name: "United States of America", flag: "🇺🇸", path: "/usa", lon: -77, lat: 38.9, africa: false },
  { name: "Canada", flag: "🇨🇦", path: "/canada", lon: -75.7, lat: 45.4, africa: false },
  { name: "Germany", flag: "🇩🇪", path: "/germany", lon: 13.4, lat: 52.5, africa: false },
  { name: "France", flag: "🇫🇷", path: "/france", lon: 2.3, lat: 48.9, africa: false },
  { name: "Australia", flag: "🇦🇺", path: "/australia", lon: 149.1, lat: -35.3, africa: false },
  { name: "New Zealand", flag: "🇳🇿", path: "/new-zealand", lon: 174.8, lat: -41.3, africa: false },
];

const ImpactCounter = () => {
  const [region, setRegion] = useState<"africa" | "world">("africa");
  const { is_visible } = useSiteSection("impact_counter", FALLBACK);
  if (!is_visible) return null;
  const visibleLocations = locations.filter((location) => region === "world" || location.africa);

  return (
    <section aria-labelledby="global-care-heading" className="bg-secondary/70 py-14 md:py-20">
      <div className="container mx-auto grid items-center gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary"><Globe2 className="h-4 w-4" aria-hidden="true" /> Rooted in Uganda. Open to the world.</p>
          <h2 id="global-care-heading" className="max-w-lg font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">Care that goes<br className="hidden md:block" /> beyond borders.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">Wherever life takes you, you deserve someone who listens. Connect with InnerSpark therapists online, across Africa and around the world.</p>
          <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">Support for every nationality, culture and background — with care that understands your story.</p>
          <nav aria-label="Explore therapy by country" className="mt-7 flex flex-wrap gap-2">
            {visibleLocations.filter((location) => location.name !== "South Africa").map((location) => (
              <Link key={location.name} to={location.path} aria-label={`Therapy in ${location.name}`} title={`Therapy in ${location.name}`} className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-2xl shadow-sm transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                {location.image ? <img src={location.image} alt="" width={40} height={40} loading="lazy" decoding="async" className="h-full w-full object-cover" /> : <span aria-hidden="true">{location.flag}</span>}
              </Link>
            ))}
          </nav>
          <Button asChild className="mt-7 gap-2"><Link to={region === "africa" ? "/online-therapy-africa" : "/online-therapy-diaspora"}>Explore {region === "africa" ? "therapy in Africa" : "worldwide support"}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
        </div>
        <div className="min-w-0">
          <div className="mb-4 flex justify-center gap-2" role="group" aria-label="Map region">
            <Button variant={region === "africa" ? "default" : "outline"} aria-pressed={region === "africa"} onClick={() => setRegion("africa")}><MapPin className="mr-2 h-4 w-4" aria-hidden="true" />Africa</Button>
            <Button variant={region === "world" ? "default" : "outline"} aria-pressed={region === "world"} onClick={() => setRegion("world")}><Globe2 className="mr-2 h-4 w-4" aria-hidden="true" />The world</Button>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden">
            <svg viewBox={region === "africa" ? "307 78 190 183" : "0 0 720 340"} className="h-full w-full" role="img" aria-labelledby="care-map-title">
              <title id="care-map-title">{region === "africa" ? "Online therapy destinations across Africa" : "Online therapy destinations around the world"}</title>
              <defs>
                <clipPath id="care-map-bounds">
                  <rect x={region === "africa" ? 307 : 0} y={region === "africa" ? 78 : 0} width={region === "africa" ? 190 : 720} height={region === "africa" ? 183 : 340} />
                </clipPath>
              </defs>
              <g clipPath="url(#care-map-bounds)">
              {worldPaths.map((country) => {
                const location = locations.find((item) => item.name === country.name);
                const outline = <path d={country.path} className={location ? "fill-primary/25 stroke-background transition-colors hover:fill-primary/50" : "fill-background stroke-border"} strokeWidth={region === "africa" ? 0.5 : 0.65} />;
                return location ? <Link key={country.name} to={location.path} aria-label={`Explore therapy in ${location.name}`}><title>{location.name}</title>{outline}</Link> : <g key={country.name}>{outline}</g>;
              })}
              {visibleLocations.map((location) => <g key={location.name} pointerEvents="none"><circle cx={(location.lon + 180) * 2} cy={(85 - location.lat) * 2} r={region === "africa" ? 2.3 : 3.2} className="fill-primary stroke-background" strokeWidth="1" /></g>)}
              </g>
            </svg>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">Online support destinations · All backgrounds welcome</p>
        </div>
      </div>
    </section>
  );
};

export default ImpactCounter;
