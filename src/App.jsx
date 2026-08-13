import { useState, useEffect } from "react";
import Anthropic from "@anthropic-ai/sdk";
import {
  Car, MapPin, CalendarDays, Users, Fuel, Cog, Phone, Shield, Clock, Star,
  Plus, Trash2, Pencil, Sparkles, X, Check, ArrowLeft, KeyRound, Inbox, Sun, ChevronDown,
  ShieldCheck, Quote
} from "lucide-react";
import CarScene from "./CarArt.jsx";

// ---------- Brand tokens ----------
const C = {
  ink: "#0B3C49",      // gulf deep
  teal: "#0E7C86",     // gulf water (primary action)
  tealDark: "#0A5F67",
  sun: "#FFB703",      // florida sun (highlight)
  bg: "#F2F7F6",       // sea-glass paper
  card: "#FFFFFF",
  line: "#D8E5E3",
  sub: "#4A6B72",
  coral: "#E4572E",    // destructive only
};
const DISPLAY = "'Archivo', system-ui, sans-serif";
const BODY = "'Karla', system-ui, sans-serif";

const TYPES = ["Economy", "Sedan", "SUV", "Truck", "Van", "Luxury", "Convertible"];
const LOCATIONS = ["Bradenton", "Tampa"];

// Each seed vehicle carries `art` (body style + paint color) used to render an
// illustrated picture until a real photo URL is added in the owner portal.
const SEED_FLEET = [
  { id: 1, year: 2023, make: "Toyota", model: "Camry SE", type: "Sedan", seats: 5, mpg: "28/39", transmission: "Automatic", dailyRate: 49, location: "Bradenton", imageUrl: "", art: { body: "sedan", color: "#5B7C99" }, available: true, features: ["Apple CarPlay", "Backup camera", "Lane assist"], description: "Clean, reliable, and easy on gas. The right pick for business trips and beach days alike." },
  { id: 2, year: 2024, make: "Honda", model: "Civic Sport", type: "Economy", seats: 5, mpg: "30/37", transmission: "Automatic", dailyRate: 42, location: "Bradenton", imageUrl: "", art: { body: "hatch", color: "#2D7DD2" }, available: true, features: ["Apple CarPlay", "Great on gas", "Sport mode"], description: "Zippy, cheap to run, and easy to park anywhere from downtown Tampa to the beach lots." },
  { id: 3, year: 2022, make: "Jeep", model: "Wrangler Sport", type: "SUV", seats: 5, mpg: "17/25", transmission: "Automatic", dailyRate: 89, location: "Tampa", imageUrl: "", art: { body: "jeep", color: "#DD6B20" }, available: true, features: ["4x4", "Removable top", "Tow package"], description: "Top off, gulf breeze in. Built for Anna Maria Island weekends." },
  { id: 4, year: 2024, make: "Tesla", model: "Model 3", type: "Luxury", seats: 5, mpg: "EV · 272mi", transmission: "Automatic", dailyRate: 99, location: "Tampa", imageUrl: "", art: { body: "sport", color: "#2F6690" }, available: true, features: ["Autopilot", "Glass roof", "Supercharging"], description: "Silent, quick, and zero gas stops between Tampa and Sarasota." },
  { id: 5, year: 2021, make: "Honda", model: "Odyssey EX", type: "Van", seats: 8, mpg: "19/28", transmission: "Automatic", dailyRate: 79, location: "Bradenton", imageUrl: "", art: { body: "van", color: "#6B7FA1" }, available: true, features: ["8 seats", "Sliding doors", "Rear entertainment"], description: "The family hauler. Eight seats, cold AC, room for every beach bag." },
  { id: 6, year: 2023, make: "Ford", model: "F-150 XLT", type: "Truck", seats: 5, mpg: "20/26", transmission: "Automatic", dailyRate: 95, location: "Tampa", imageUrl: "", art: { body: "pickup", color: "#1F4E79" }, available: true, features: ["Crew cab", "Tow package", "Bed liner"], description: "Move a boat, a couch, or a whole job site. The Gulf Coast workhorse." },
  { id: 7, year: 2023, make: "Ford", model: "Mustang GT", type: "Convertible", seats: 4, mpg: "15/24", transmission: "Automatic", dailyRate: 129, location: "Bradenton", imageUrl: "", art: { body: "convertible", color: "#C1121F" }, available: true, features: ["Convertible top", "V8 · 450hp", "Premium audio"], description: "Sunset drives on Gulf Drive with the top down. This is the one you rent for the photos." },
  { id: 8, year: 2023, make: "Chevrolet", model: "Tahoe LT", type: "SUV", seats: 8, mpg: "16/20", transmission: "Automatic", dailyRate: 109, location: "Tampa", imageUrl: "", art: { body: "suv", color: "#22333B" }, available: true, features: ["8 seats", "Huge cargo", "Tow package"], description: "The whole crew, all the luggage, and cold AC for everyone. Airport-run royalty." },
  { id: 9, year: 2022, make: "Nissan", model: "Versa SV", type: "Economy", seats: 5, mpg: "32/40", transmission: "Automatic", dailyRate: 39, location: "Bradenton", imageUrl: "", art: { body: "hatch", color: "#0E9594" }, available: true, features: ["40 MPG highway", "Bluetooth", "Easy parking"], description: "Our best price. Point A to point B with money left over for grouper sandwiches." },
  { id: 10, year: 2024, make: "BMW", model: "530i", type: "Luxury", seats: 5, mpg: "28/35", transmission: "Automatic", dailyRate: 139, location: "Tampa", imageUrl: "", art: { body: "sport", color: "#4A5859" }, available: true, features: ["Leather interior", "Driving assist", "Harman Kardon audio"], description: "Show up like you mean it. Business meetings, weddings, and date nights covered." },
];

// Coverage options offered at booking. `rate` is added per day.
const COVERAGE = [
  { id: "basic", name: "Basic — bring your own", rate: 0, tag: "Included", perks: ["Use your own full-coverage auto policy", "State-required liability included", "You cover the deductible on your policy"] },
  { id: "standard", name: "Standard Protection", rate: 15, tag: "Most popular", perks: ["Collision damage waiver", "Deductible capped at $500", "24/7 roadside assistance"] },
  { id: "premium", name: "Premium Peace of Mind", rate: 25, tag: "Zero worries", perks: ["Zero deductible — walk away clean", "Roadside, tire, and glass covered", "Loss-of-use fees waived"] },
];

// Sample testimonials — replace with the business's real customer reviews.
const REVIEWS = [
  { name: "Marisol G.", context: "Anna Maria Island weekend", text: "Booked the Wrangler online in five minutes, picked it up spotless with a full tank. Top came off before we hit the bridge. Best part of the trip." },
  { name: "Derek T.", context: "Monthly rental · traveling nurse", text: "Three-month contract at Blake Medical and Izzy Way saved me hundreds over the big chains. The monthly rate was exactly what the site said. No games." },
  { name: "Priya & Sam", context: "SRQ airport pickup", text: "Flight landed late and they still met us near SRQ with the minivan, car seats ready. A real human answered the phone at 9pm. Unheard of." },
  { name: "Carlos M.", context: "Wedding weekend", text: "Rented the BMW for our wedding weekend in Tampa. Car was immaculate, booking took minutes, and they texted to wish us congratulations. Class acts." },
  { name: "Jeanette R.", context: "Snowbird season", text: "We fly down every winter and this is our third season renting from Izzy Way. Same friendly folks, same fair prices. It feels like borrowing a car from family." },
  { name: "Andre W.", context: "Moving day", text: "Grabbed the F-150 for a same-day move across Bradenton. Booked at 8am, keys in hand by 9. The posted price was the real price, down to the dollar." },
];

// ---------- Storage (localStorage) ----------
async function loadKey(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
async function saveKey(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("storage save failed", e);
  }
}

// ---------- AI vehicle lookup ----------
const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

const VEHICLE_SCHEMA = {
  type: "object",
  properties: {
    year: { type: "integer" },
    make: { type: "string" },
    model: { type: "string" },
    type: { type: "string", enum: TYPES },
    seats: { type: "integer" },
    mpg: { type: "string", description: 'City/highway MPG like "28/39", or EV range like "EV · 272mi"' },
    transmission: { type: "string" },
    features: { type: "array", items: { type: "string" } },
    description: { type: "string", description: "Two-sentence rental listing description" },
  },
  required: ["year", "make", "model", "type", "seats", "mpg", "transmission", "features", "description"],
  additionalProperties: false,
};

async function fetchVehicleSpecs(subject) {
  const client = new Anthropic({ apiKey: ANTHROPIC_KEY, dangerouslyAllowBrowser: true });
  const response = await client.messages.create({
    model: "claude-opus-5",
    max_tokens: 16000,
    output_config: {
      effort: "low",
      format: { type: "json_schema", schema: VEHICLE_SCHEMA },
    },
    messages: [
      {
        role: "user",
        content:
          "You are a vehicle specification assistant for a car rental company. Vehicle: " + subject + ". " +
          "If a VIN is given, decode what you can from it (WMI manufacturer, model year character). " +
          "Give 3-5 notable features. Keep the description friendly and specific to renting this vehicle on Florida's Gulf Coast.",
      },
    ],
  });
  const text = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("");
  return JSON.parse(text);
}

// ---------- Small pieces ----------
function Plate({ children, small }) {
  // Signature element: Florida-style license plate price tag
  return (
    <span
      className={"inline-flex items-center justify-center rounded-md border-2 font-black tracking-tight " + (small ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm")}
      style={{ borderColor: C.ink, background: "#FDFDF8", color: C.ink, fontFamily: DISPLAY, boxShadow: "inset 0 0 0 1px " + C.line + ", 0 2px 0 " + C.ink + "22" }}
    >
      {children}
    </span>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-2 text-xs font-bold uppercase" style={{ color: C.teal, fontFamily: DISPLAY, letterSpacing: "0.18em" }}>
      <Sun size={14} color={C.sun} /> {children}
    </div>
  );
}

function Spec({ icon: Icon, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm" style={{ color: C.sub }}>
      <Icon size={15} color={C.teal} /> {label}
    </span>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="anim-toast fixed bottom-5 left-1/2 z-50 rounded-lg px-4 py-3 text-sm font-bold text-white shadow-xl"
      style={{ background: toast.type === "error" ? C.coral : C.ink, fontFamily: BODY, left: "50%" }}>
      {toast.msg}
    </div>
  );
}

function WaveDivider({ flip }) {
  return (
    <svg viewBox="0 0 1440 60" className="block w-full" preserveAspectRatio="none" style={{ height: 44, transform: flip ? "scaleY(-1)" : "none" }}>
      <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill={C.ink} opacity="0.07" />
      <path d="M0,40 C240,70 480,10 720,40 C960,70 1200,10 1440,40 L1440,60 L0,60 Z" fill={C.teal} opacity="0.15" />
      <path d="M0,50 C240,74 480,26 720,50 C960,74 1200,26 1440,50 L1440,60 L0,60 Z" fill={C.sun} opacity="0.18" />
    </svg>
  );
}

function SunBurst({ size = 130, className = "" }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <g className="anim-sun-spin" style={{ transformOrigin: "50% 50%" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="48.5" y="4" width="3" height="14" rx="1.5" fill={C.sun}
            transform={`rotate(${i * 30} 50 50)`} opacity="0.85" />
        ))}
      </g>
      <circle cx="50" cy="50" r="22" fill={C.sun} />
      <circle cx="50" cy="50" r="22" fill="url(#sun-shine)" />
      <defs>
        <radialGradient id="sun-shine" cx="0.35" cy="0.3" r="1">
          <stop offset="0%" stopColor="#FFE29A" />
          <stop offset="100%" stopColor={C.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function CarImage({ car, tall }) {
  if (car.imageUrl) {
    return <img src={car.imageUrl} alt={car.year + " " + car.make + " " + car.model} className={"w-full object-cover " + (tall ? "h-48" : "h-40")} />;
  }
  if (car.art) {
    return <CarScene body={car.art.body} color={car.art.color} className={"w-full " + (tall ? "h-48" : "h-40")} />;
  }
  return (
    <div className={"relative w-full overflow-hidden " + (tall ? "h-48" : "h-40")}
      style={{ background: "linear-gradient(135deg, " + C.ink + " 0%, " + C.teal + " 78%, " + C.tealDark + " 100%)" }}>
      {/* sun */}
      <div className="absolute -right-5 -top-7 h-24 w-24 rounded-full"
        style={{ background: "radial-gradient(circle at 38% 32%, #FFE29A, " + C.sun + " 70%)", opacity: 0.95 }} />
      {/* waves */}
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-8 w-full" aria-hidden="true">
        <path d="M0,20 C70,36 140,6 210,20 C280,34 340,10 400,22 L400,40 L0,40 Z" fill="#FFFFFF" opacity="0.10" />
        <path d="M0,28 C70,42 140,16 210,28 C280,40 340,18 400,30 L400,40 L0,40 Z" fill="#FFFFFF" opacity="0.08" />
      </svg>
      <div className="flex h-full w-full items-center justify-center">
        <Car size={tall ? 52 : 44} color="#FFFFFF" className="relative drop-shadow-lg transition-transform duration-300 group-hover:scale-110" style={{ opacity: 0.95 }} />
      </div>
    </div>
  );
}

// ---------- App ----------
export default function App() {
  const [view, setView] = useState("home"); // home | admin
  const [gateOpen, setGateOpen] = useState(false);
  const [gateCode, setGateCode] = useState("");
  const [authed, setAuthed] = useState(false);

  const [fleet, setFleet] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const [filterType, setFilterType] = useState("All");
  const [filterLoc, setFilterLoc] = useState("All");

  const [selectedCar, setSelectedCar] = useState(null);
  const emptyBooking = { name: "", phone: "", email: "", start: "", end: "", pickup: "Bradenton", coverage: "basic" };
  const [bk, setBk] = useState(emptyBooking);

  const emptyForm = { vin: "", year: "", make: "", model: "", type: "Sedan", seats: "", mpg: "", transmission: "Automatic", dailyRate: "", location: "Bradenton", imageUrl: "", features: "", description: "" };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const [toast, setToast] = useState(null);
  const flash = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    (async () => {
      const f = await loadKey("izzyway-fleet", SEED_FLEET);
      const b = await loadKey("izzyway-bookings", []);
      setFleet(f);
      setBookings(b);
      setLoaded(true);
    })();
  }, []);

  const persistFleet = (next) => {
    setFleet(next);
    saveKey("izzyway-fleet", next);
  };
  const persistBookings = (next) => {
    setBookings(next);
    saveKey("izzyway-bookings", next);
  };

  // ---------- AI vehicle lookup ----------
  const aiLookup = async () => {
    const hasVin = form.vin.trim().length >= 11;
    const hasYmm = form.year && form.make && form.model;
    if (!hasVin && !hasYmm) {
      flash("Enter a VIN, or a year, make, and model first.", "error");
      return;
    }
    if (!ANTHROPIC_KEY) {
      flash("Auto-fill needs an API key — see the README to set one up.", "error");
      return;
    }
    setAiLoading(true);
    try {
      const subject = hasVin
        ? "VIN: " + form.vin.trim() + (hasYmm ? " (" + form.year + " " + form.make + " " + form.model + ")" : "")
        : form.year + " " + form.make + " " + form.model;
      const v = await fetchVehicleSpecs(subject);
      setForm((prev) => ({
        ...prev,
        year: v.year ?? prev.year,
        make: v.make ?? prev.make,
        model: v.model ?? prev.model,
        type: TYPES.includes(v.type) ? v.type : prev.type,
        seats: v.seats ?? prev.seats,
        mpg: v.mpg ?? prev.mpg,
        transmission: v.transmission ?? prev.transmission,
        features: Array.isArray(v.features) ? v.features.join(", ") : prev.features,
        description: v.description ?? prev.description,
      }));
      flash("Vehicle details filled in.");
    } catch (e) {
      console.error(e);
      if (e instanceof Anthropic.AuthenticationError) {
        flash("The API key was rejected. Check VITE_ANTHROPIC_API_KEY.", "error");
      } else {
        flash("Lookup didn't come back clean. Fill the fields manually.", "error");
      }
    }
    setAiLoading(false);
  };

  // ---------- Admin actions ----------
  const saveVehicle = () => {
    if (!form.make || !form.model || !form.dailyRate) {
      flash("Make, model, and daily rate are required.", "error");
      return;
    }
    const base = {
      year: Number(form.year) || new Date().getFullYear(),
      make: form.make.trim(),
      model: form.model.trim(),
      type: form.type,
      seats: Number(form.seats) || 5,
      mpg: form.mpg || "—",
      transmission: form.transmission || "Automatic",
      dailyRate: Number(form.dailyRate),
      location: form.location,
      imageUrl: form.imageUrl.trim(),
      features: form.features.split(",").map((s) => s.trim()).filter(Boolean),
      description: form.description.trim(),
    };
    if (editingId) {
      persistFleet(fleet.map((c) => (c.id === editingId ? { ...c, ...base } : c)));
      flash("Vehicle updated.");
    } else {
      persistFleet([...fleet, { ...base, id: Date.now(), available: true }]);
      flash("Vehicle added to the fleet.");
    }
    setForm(emptyForm);
    setEditingId(null);
  };

  const editVehicle = (c) => {
    setEditingId(c.id);
    setForm({
      vin: "", year: String(c.year), make: c.make, model: c.model, type: c.type,
      seats: String(c.seats), mpg: c.mpg, transmission: c.transmission,
      dailyRate: String(c.dailyRate), location: c.location, imageUrl: c.imageUrl || "",
      features: (c.features || []).join(", "), description: c.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeVehicle = (id) => {
    persistFleet(fleet.filter((c) => c.id !== id));
    flash("Vehicle removed.");
  };

  const toggleAvail = (id) => {
    persistFleet(fleet.map((c) => (c.id === id ? { ...c, available: !c.available } : c)));
  };

  // ---------- Booking ----------
  const days = (() => {
    if (!bk.start || !bk.end) return 0;
    const d = Math.ceil((new Date(bk.end) - new Date(bk.start)) / 86400000);
    return d > 0 ? d : 0;
  })();
  const cov = COVERAGE.find((c) => c.id === bk.coverage) || COVERAGE[0];

  const submitBooking = () => {
    if (!bk.name || !bk.phone || !bk.start || !bk.end || days < 1) {
      flash("Add your name, phone, and valid dates.", "error");
      return;
    }
    const rec = {
      id: Date.now(),
      carId: selectedCar.id,
      carName: selectedCar.year + " " + selectedCar.make + " " + selectedCar.model,
      rate: selectedCar.dailyRate,
      days,
      coverageName: cov.name,
      coverageRate: cov.rate,
      total: days * (selectedCar.dailyRate + cov.rate),
      ...bk,
      status: "pending",
      created: new Date().toLocaleString(),
    };
    persistBookings([rec, ...bookings]);
    setSelectedCar(null);
    setBk(emptyBooking);
    flash("Booking requested. We'll confirm by phone shortly.");
  };

  const setBookingStatus = (id, status) => {
    persistBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)));
  };
  const removeBooking = (id) => persistBookings(bookings.filter((b) => b.id !== id));

  // ---------- Filters ----------
  const shownFleet = fleet.filter(
    (c) => (filterType === "All" || c.type === filterType) && (filterLoc === "All" || c.location === filterLoc)
  );

  const inputCls = "w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(14,124,134,0.18)]";
  const inputStyle = { borderColor: C.line, fontFamily: BODY, color: C.ink, background: "#FFFFFF" };
  const label = (t) => (
    <div className="mb-1 mt-3 text-xs font-bold uppercase" style={{ color: C.sub, letterSpacing: "0.08em", fontFamily: DISPLAY }}>{t}</div>
  );

  // ---------- Views ----------
  return (
    <div className="min-h-screen" style={{ background: C.bg, fontFamily: BODY, color: C.ink }}>
      {/* ---------- Nav ---------- */}
      <nav className="sticky top-0 z-40 border-b" style={{ background: "rgba(242,247,246,0.94)", borderColor: C.line, backdropFilter: "blur(8px)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button onClick={() => { setView("home"); }} className="flex items-center gap-2">
            <Plate small>IZZY WAY</Plate>
            <span className="text-sm font-black uppercase" style={{ fontFamily: DISPLAY, letterSpacing: "0.06em" }}>Elite Car Rental</span>
          </button>
          <div className="flex items-center gap-4 text-sm font-bold">
            {view === "home" ? (
              <>
                <a href="#fleet" className="hidden transition-colors hover:text-[#0E7C86] sm:inline" style={{ color: C.ink }}>Fleet</a>
                <a href="#coverage" className="hidden transition-colors hover:text-[#0E7C86] md:inline" style={{ color: C.ink }}>Coverage</a>
                <a href="#reviews" className="hidden transition-colors hover:text-[#0E7C86] md:inline" style={{ color: C.ink }}>Reviews</a>
                <a href="#locations" className="hidden transition-colors hover:text-[#0E7C86] sm:inline" style={{ color: C.ink }}>Locations</a>
                <a href="#faq" className="hidden transition-colors hover:text-[#0E7C86] sm:inline" style={{ color: C.ink }}>FAQ</a>
                <button onClick={() => (authed ? setView("admin") : setGateOpen(true))}
                  className="btn-pop flex items-center gap-1.5 rounded-lg px-3 py-2 text-white"
                  style={{ background: C.ink, fontFamily: DISPLAY }}>
                  <KeyRound size={14} /> Owner portal
                </button>
              </>
            ) : (
              <button onClick={() => setView("home")} className="btn-pop flex items-center gap-1.5 rounded-lg px-3 py-2 text-white" style={{ background: C.teal, fontFamily: DISPLAY }}>
                <ArrowLeft size={14} /> Back to site
              </button>
            )}
          </div>
        </div>
      </nav>

      {view === "home" && (
        <main>
          {/* ---------- Hero ---------- */}
          <header className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(60% 50% at 85% 0%, rgba(255,183,3,0.16), transparent 70%), radial-gradient(50% 45% at 5% 100%, rgba(14,124,134,0.12), transparent 70%)" }} />
            <div className="anim-floaty pointer-events-none absolute right-6 top-10 hidden md:block lg:right-24" aria-hidden="true">
              <SunBurst size={150} />
            </div>
            <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:pt-16">
              <div className="anim-fade-up"><Eyebrow>Bradenton · Tampa Bay · Gulf Coast</Eyebrow></div>
              <h1 className="anim-fade-up anim-delay-1 mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-6xl" style={{ fontFamily: DISPLAY, letterSpacing: "-0.02em" }}>
                Pick your car online.<br />
                <span className="relative inline-block" style={{ color: C.teal }}>
                  Skip the rental counter.
                  <svg viewBox="0 0 320 14" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none" aria-hidden="true" style={{ height: 10 }}>
                    <path d="M4,10 C60,2 120,12 180,6 C240,1 290,9 316,5" fill="none" stroke={C.sun} strokeWidth="5" strokeLinecap="round" opacity="0.9" />
                  </svg>
                </span>
              </h1>
              <p className="anim-fade-up anim-delay-2 mt-6 max-w-xl text-base sm:text-lg" style={{ color: C.sub }}>
                Locally owned car rental in Bradenton and Tampa, FL. Browse the actual fleet, see the real daily rate, and reserve the exact vehicle you want. Free pickup coordination near SRQ and TPA.
              </p>
              <div className="anim-fade-up anim-delay-2 mt-6 flex flex-wrap gap-3">
                <a href="#fleet" className="btn-pop rounded-lg px-5 py-3 text-sm font-black uppercase text-white shadow-md" style={{ background: C.teal, fontFamily: DISPLAY, letterSpacing: "0.05em", boxShadow: "0 6px 16px -6px rgba(14,124,134,0.55)" }}>
                  Browse the fleet
                </a>
                <a href="#locations" className="btn-pop rounded-lg border-2 bg-white px-5 py-3 text-sm font-black uppercase" style={{ borderColor: C.ink, color: C.ink, fontFamily: DISPLAY, letterSpacing: "0.05em" }}>
                  Pickup locations
                </a>
              </div>
              <div className="anim-fade-up anim-delay-3 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold" style={{ color: C.ink }}>
                <span className="inline-flex items-center gap-1.5"><Star size={15} color={C.sun} fill={C.sun} /> 4.9 from local drivers</span>
                <span className="inline-flex items-center gap-1.5"><Shield size={15} color={C.teal} /> Insurance-friendly</span>
                <span className="inline-flex items-center gap-1.5"><Clock size={15} color={C.teal} /> Same-day availability</span>
                <span className="inline-flex items-center gap-1.5"><Phone size={15} color={C.teal} /> A human answers: (941) 555-0119</span>
              </div>
            </div>
          </header>

          <WaveDivider />

          {/* ---------- Fleet ---------- */}
          <section id="fleet" className="mx-auto max-w-6xl px-4 py-12">
            <Eyebrow>The fleet</Eyebrow>
            <h2 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Every car. Real rates. No surprises.</h2>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {["All", ...TYPES].map((t) => (
                <button key={t} onClick={() => setFilterType(t)}
                  className="rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5"
                  style={filterType === t
                    ? { background: C.ink, color: "#FFF", borderColor: C.ink, fontFamily: DISPLAY, boxShadow: "0 4px 10px -4px rgba(11,60,73,0.5)" }
                    : { background: "#FFF", color: C.ink, borderColor: C.line, fontFamily: DISPLAY }}>
                  {t}
                </button>
              ))}
              <select value={filterLoc} onChange={(e) => setFilterLoc(e.target.value)}
                className="ml-auto rounded-lg border px-3 py-2 text-sm font-bold" style={{ ...inputStyle }}>
                <option value="All">All locations</option>
                {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            {!loaded && <p className="mt-8 text-sm" style={{ color: C.sub }}>Loading the fleet…</p>}

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shownFleet.map((c) => (
                <article key={c.id} className="card-lift group overflow-hidden rounded-xl border shadow-sm"
                  style={{ background: C.card, borderColor: C.line }}>
                  <div className="relative">
                    <CarImage car={c} />
                    <div className="absolute left-3 top-3"><Plate small>{c.location.toUpperCase()}</Plate></div>
                    {!c.available && (
                      <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(11,60,73,0.55)" }}>
                        <span className="rounded-md px-3 py-1 text-xs font-black uppercase text-white" style={{ background: C.coral, fontFamily: DISPLAY }}>Rented out</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-black leading-tight" style={{ fontFamily: DISPLAY }}>{c.year} {c.make} {c.model}</h3>
                        <div className="mt-0.5 text-xs font-bold uppercase" style={{ color: C.teal, letterSpacing: "0.08em" }}>{c.type}</div>
                      </div>
                      <Plate>${c.dailyRate}<span className="ml-1 text-[10px] font-bold">/DAY</span></Plate>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                      <Spec icon={Users} label={c.seats + " seats"} />
                      <Spec icon={Fuel} label={c.mpg} />
                      <Spec icon={Cog} label={c.transmission} />
                    </div>
                    {c.description && <p className="mt-3 text-sm" style={{ color: C.sub }}>{c.description}</p>}
                    <button
                      disabled={!c.available}
                      onClick={() => { setSelectedCar(c); setBk({ ...emptyBooking, pickup: c.location }); }}
                      className="btn-pop mt-4 w-full rounded-lg py-2.5 text-sm font-black uppercase text-white disabled:opacity-40"
                      style={{ background: c.available ? C.teal : C.sub, fontFamily: DISPLAY, letterSpacing: "0.05em" }}>
                      {c.available ? "Book this car" : "Unavailable"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {loaded && shownFleet.length === 0 && (
              <p className="mt-8 text-sm" style={{ color: C.sub }}>No vehicles match those filters yet. Clear a filter, or call us. The fleet changes weekly.</p>
            )}
          </section>

          {/* ---------- Coverage ---------- */}
          <section id="coverage" className="border-t" style={{ borderColor: C.line, background: "#FFFFFF" }}>
            <div className="mx-auto max-w-6xl px-4 py-12">
              <Eyebrow>Coverage options</Eyebrow>
              <h2 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Drive covered. Your call how much.</h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base" style={{ color: C.sub }}>
                Pick a protection level when you book — no counter upsell, no surprise add-ons. Prices are per day and show up in your total before you submit.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {COVERAGE.map((p) => {
                  const popular = p.id === "standard";
                  return (
                    <div key={p.id} className="card-lift relative rounded-xl border-2 p-5"
                      style={{ borderColor: popular ? C.teal : C.line, background: popular ? C.bg : "#FFFFFF" }}>
                      {p.tag && (
                        <span className="absolute -top-3 left-4 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white"
                          style={{ background: popular ? C.teal : C.ink, fontFamily: DISPLAY }}>
                          {p.tag}
                        </span>
                      )}
                      <div className="flex items-center gap-2 text-lg font-black" style={{ fontFamily: DISPLAY }}>
                        <ShieldCheck size={20} color={popular ? C.teal : C.sub} /> {p.name}
                      </div>
                      <div className="mt-2"><Plate>{p.rate === 0 ? "$0" : "+$" + p.rate}<span className="ml-1 text-[10px] font-bold">/DAY</span></Plate></div>
                      <ul className="mt-4 space-y-2 text-sm" style={{ color: C.sub }}>
                        {p.perks.map((perk, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check size={15} color={C.teal} className="mt-0.5 shrink-0" /> {perk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-xs" style={{ color: C.sub }}>
                Coverage terms are summaries — full details provided at pickup. Renters must hold a valid license; standard exclusions apply.
              </p>
            </div>
          </section>

          {/* ---------- Reviews ---------- */}
          <section id="reviews" className="mx-auto max-w-6xl px-4 py-12">
            <Eyebrow>Word on the coast</Eyebrow>
            <h2 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Drivers keep coming back.</h2>
            <div className="mt-3 flex items-center gap-2 text-sm font-bold">
              <span className="flex">{[...Array(5)].map((_, i) => <Star key={i} size={16} color={C.sun} fill={C.sun} />)}</span>
              <span style={{ fontFamily: DISPLAY }}>4.9 average</span>
              <span style={{ color: C.sub }}>· from drivers across Bradenton and Tampa</span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <figure key={i} className="card-lift relative rounded-xl border p-5" style={{ background: "#FFFFFF", borderColor: C.line }}>
                  <Quote size={26} color={C.sun} className="absolute right-4 top-4" style={{ opacity: 0.5 }} />
                  <div className="flex">{[...Array(5)].map((_, j) => <Star key={j} size={14} color={C.sun} fill={C.sun} />)}</div>
                  <blockquote className="mt-3 text-sm" style={{ color: C.ink }}>&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-4 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-black text-white"
                      style={{ background: C.teal, fontFamily: DISPLAY }}>
                      {r.name.slice(0, 1)}
                    </span>
                    <span>
                      <span className="block text-sm font-black" style={{ fontFamily: DISPLAY }}>{r.name}</span>
                      <span className="block text-xs" style={{ color: C.sub }}>{r.context}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* ---------- Locations ---------- */}
          <section id="locations" className="border-t" style={{ borderColor: C.line, background: "#FFFFFF" }}>
            <div className="mx-auto max-w-6xl px-4 py-12">
              <Eyebrow>Pickup and delivery</Eyebrow>
              <h2 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Two home bases. One coastline.</h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="card-lift rounded-xl border p-5" style={{ borderColor: C.line, background: C.bg }}>
                  <div className="flex items-center gap-2 text-lg font-black" style={{ fontFamily: DISPLAY }}><MapPin size={18} color={C.teal} /> Bradenton, FL</div>
                  <p className="mt-2 text-sm" style={{ color: C.sub }}>
                    Car rental in Bradenton near Cortez Rd and US-41. Minutes from Sarasota–Bradenton International Airport (SRQ), Anna Maria Island, Palmetto, and Lakewood Ranch.
                  </p>
                  <p className="mt-3 text-sm font-bold">Mon–Sat 8am–6pm · Sun by appointment</p>
                </div>
                <div className="card-lift rounded-xl border p-5" style={{ borderColor: C.line, background: C.bg }}>
                  <div className="flex items-center gap-2 text-lg font-black" style={{ fontFamily: DISPLAY }}><MapPin size={18} color={C.teal} /> Tampa, FL</div>
                  <p className="mt-2 text-sm" style={{ color: C.sub }}>
                    Tampa car rental serving downtown, Brandon, and St. Petersburg, with pickup coordination near Tampa International Airport (TPA). Ask about weekly rates.
                  </p>
                  <p className="mt-3 text-sm font-bold">Mon–Sat 8am–6pm · Sun by appointment</p>
                </div>
              </div>
              <p className="mt-5 text-sm" style={{ color: C.sub }}>
                Also serving Sarasota, St. Pete, Ellenton, Parrish, Ruskin, and Anna Maria Island.
              </p>
            </div>
          </section>

          {/* ---------- FAQ ---------- */}
          <section id="faq" className="mx-auto max-w-6xl px-4 py-12">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Questions we get every week</h2>
            <div className="mt-6 space-y-3">
              {[
                ["Do you offer cheap car rentals in Bradenton and Tampa?", "Our daily rates are posted on every vehicle, no hidden counter fees. Weekly and monthly rentals get discounted rates. What you see on the car card is what you pay per day."],
                ["Can I rent a car near SRQ or Tampa International Airport?", "Yes. We coordinate pickup and drop-off near Sarasota–Bradenton (SRQ) and Tampa International (TPA). Book online, and we'll confirm your pickup spot by phone."],
                ["What do I need to rent?", "A valid driver's license, proof of insurance or one of our coverage options, and a debit or credit card. Drivers 21+ welcome; under-25 fee may apply."],
                ["Do you do long-term or monthly car rentals?", "We do. Monthly rentals in the Bradenton–Tampa area are one of our specialties, popular with traveling nurses, snowbirds, and anyone between vehicles."],
              ].map(([q, a], i) => (
                <details key={i} className="rounded-xl border p-4 transition-shadow hover:shadow-md" style={{ borderColor: C.line, background: "#FFFFFF" }}>
                  <summary className="flex items-center justify-between gap-3 text-sm font-black" style={{ fontFamily: DISPLAY }}>
                    {q} <span className="chev"><ChevronDown size={16} color={C.teal} /></span>
                  </summary>
                  <p className="mt-2 text-sm" style={{ color: C.sub }}>{a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ---------- Footer ---------- */}
          <WaveDivider flip />
          <footer style={{ background: C.ink }}>
            <div className="mx-auto max-w-6xl px-4 py-10 text-sm" style={{ color: "#BFD8DB" }}>
              <div className="flex items-center gap-2">
                <Plate small>IZZY WAY</Plate>
                <span className="font-black uppercase text-white" style={{ fontFamily: DISPLAY }}>Elite Car Rental</span>
              </div>
              <p className="mt-3">Locally owned car rental company serving Bradenton, Tampa, Sarasota, and the Gulf Coast of Florida.</p>
              <p className="mt-2">123 Cortez Rd W, Bradenton, FL 34207 · (941) 555-0119 · hello@izzywayelite.com</p>
              <p className="mt-4 text-xs" style={{ color: "#7FA6AB" }}>© {new Date().getFullYear()} Izzy Way Elite Car Rental. Placeholder address, phone, and email — swap in your business details.</p>
            </div>
          </footer>
        </main>
      )}

      {/* ---------- Owner portal ---------- */}
      {view === "admin" && (
        <main className="mx-auto max-w-6xl px-4 py-10">
          <Eyebrow>Owner portal</Eyebrow>
          <h1 className="mt-2 text-3xl font-black" style={{ fontFamily: DISPLAY }}>Fleet manager</h1>

          {/* Add / edit vehicle */}
          <section className="mt-6 rounded-xl border p-5 shadow-sm" style={{ background: "#FFFFFF", borderColor: C.line }}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black" style={{ fontFamily: DISPLAY }}>{editingId ? "Edit vehicle" : "Add a vehicle"}</h2>
              {editingId && (
                <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="text-xs font-bold" style={{ color: C.coral }}>Cancel edit</button>
              )}
            </div>

            <div className="mt-2 rounded-lg p-3" style={{ background: C.bg }}>
              {label("VIN or year / make / model, then auto-fill")}
              <div className="flex flex-col gap-2 sm:flex-row">
                <input className={inputCls} style={inputStyle} placeholder="VIN (optional)" value={form.vin} onChange={(e) => setForm({ ...form, vin: e.target.value })} />
                <button onClick={aiLookup} disabled={aiLoading}
                  className="btn-pop flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-black uppercase text-white disabled:opacity-50"
                  style={{ background: C.ink, fontFamily: DISPLAY }}>
                  <Sparkles size={15} color={C.sun} /> {aiLoading ? "Looking up…" : "Auto-fill details"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-3">
              <div>{label("Year")}<input className={inputCls} style={inputStyle} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2023" /></div>
              <div>{label("Make")}<input className={inputCls} style={inputStyle} value={form.make} onChange={(e) => setForm({ ...form, make: e.target.value })} placeholder="Toyota" /></div>
              <div>{label("Model")}<input className={inputCls} style={inputStyle} value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} placeholder="Camry SE" /></div>
              <div>{label("Type")}
                <select className={inputCls} style={inputStyle} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>{label("Seats")}<input className={inputCls} style={inputStyle} value={form.seats} onChange={(e) => setForm({ ...form, seats: e.target.value })} placeholder="5" /></div>
              <div>{label("MPG / range")}<input className={inputCls} style={inputStyle} value={form.mpg} onChange={(e) => setForm({ ...form, mpg: e.target.value })} placeholder="28/39" /></div>
              <div>{label("Transmission")}<input className={inputCls} style={inputStyle} value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} /></div>
              <div>{label("Daily rate ($)")}<input className={inputCls} style={inputStyle} value={form.dailyRate} onChange={(e) => setForm({ ...form, dailyRate: e.target.value })} placeholder="49" /></div>
              <div>{label("Location")}
                <select className={inputCls} style={inputStyle} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div>{label("Photo URL (optional)")}<input className={inputCls} style={inputStyle} value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://…" /></div>
            <div>{label("Features (comma separated)")}<input className={inputCls} style={inputStyle} value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Apple CarPlay, Backup camera" /></div>
            <div>{label("Listing description")}<textarea rows={2} className={inputCls} style={inputStyle} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>

            <button onClick={saveVehicle} className="btn-pop mt-4 flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-black uppercase text-white" style={{ background: C.teal, fontFamily: DISPLAY }}>
              {editingId ? <Check size={15} /> : <Plus size={15} />} {editingId ? "Save changes" : "Add to fleet"}
            </button>
          </section>

          {/* Inventory */}
          <section className="mt-8">
            <h2 className="text-lg font-black" style={{ fontFamily: DISPLAY }}>Inventory ({fleet.length})</h2>
            <div className="mt-3 space-y-2">
              {fleet.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl border p-3 transition-shadow hover:shadow-md" style={{ background: "#FFFFFF", borderColor: C.line }}>
                  <Plate small>${c.dailyRate}</Plate>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-black" style={{ fontFamily: DISPLAY }}>{c.year} {c.make} {c.model}</div>
                    <div className="text-xs" style={{ color: C.sub }}>{c.type} · {c.location}</div>
                  </div>
                  <button onClick={() => toggleAvail(c.id)} className="rounded-full px-3 py-1 text-xs font-black uppercase transition-transform hover:scale-105"
                    style={c.available ? { background: "#E3F3EC", color: "#116B44" } : { background: "#FBE6DE", color: C.coral }}>
                    {c.available ? "Available" : "Rented"}
                  </button>
                  <button onClick={() => editVehicle(c)} className="btn-pop rounded-lg border bg-white p-2" style={{ borderColor: C.line }}><Pencil size={14} /></button>
                  <button onClick={() => removeVehicle(c.id)} className="btn-pop rounded-lg border bg-white p-2" style={{ borderColor: C.line, color: C.coral }}><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
          </section>

          {/* Booking requests */}
          <section className="mt-8">
            <h2 className="flex items-center gap-2 text-lg font-black" style={{ fontFamily: DISPLAY }}><Inbox size={18} /> Booking requests ({bookings.length})</h2>
            {bookings.length === 0 && <p className="mt-2 text-sm" style={{ color: C.sub }}>No requests yet. They'll land here the moment a customer books.</p>}
            <div className="mt-3 space-y-2">
              {bookings.map((b) => (
                <div key={b.id} className="rounded-xl border p-3 text-sm transition-shadow hover:shadow-md" style={{ background: "#FFFFFF", borderColor: C.line }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-black" style={{ fontFamily: DISPLAY }}>{b.carName} · ${b.total} <span className="font-normal" style={{ color: C.sub }}>({b.days} days)</span></div>
                    <span className="rounded-full px-3 py-1 text-xs font-black uppercase"
                      style={b.status === "confirmed" ? { background: "#E3F3EC", color: "#116B44" } : { background: "#FFF3D6", color: "#8A6100" }}>
                      {b.status}
                    </span>
                  </div>
                  <div className="mt-1" style={{ color: C.sub }}>
                    {b.name} · {b.phone}{b.email ? " · " + b.email : ""}<br />
                    {b.start} → {b.end} · Pickup: {b.pickup}{b.coverageName ? " · " + b.coverageName + (b.coverageRate ? " (+$" + b.coverageRate + "/day)" : "") : ""} · Requested {b.created}
                  </div>
                  <div className="mt-2 flex gap-2">
                    {b.status !== "confirmed" && (
                      <button onClick={() => setBookingStatus(b.id, "confirmed")} className="btn-pop rounded-lg px-3 py-1.5 text-xs font-black uppercase text-white" style={{ background: C.teal, fontFamily: DISPLAY }}>Confirm</button>
                    )}
                    <button onClick={() => removeBooking(b.id)} className="btn-pop rounded-lg border bg-white px-3 py-1.5 text-xs font-black uppercase" style={{ borderColor: C.line, color: C.coral, fontFamily: DISPLAY }}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* ---------- Booking modal ---------- */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" style={{ background: "rgba(11,60,73,0.6)", backdropFilter: "blur(2px)" }}>
          <div className="anim-slide-up max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
            <div className="group"><CarImage car={selectedCar} tall /></div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-black" style={{ fontFamily: DISPLAY }}>{selectedCar.year} {selectedCar.make} {selectedCar.model}</h3>
                  <div className="text-xs font-bold uppercase" style={{ color: C.teal, letterSpacing: "0.08em" }}>{selectedCar.type} · {selectedCar.location}</div>
                </div>
                <button onClick={() => setSelectedCar(null)} className="btn-pop rounded-lg border p-2" style={{ borderColor: C.line }}><X size={16} /></button>
              </div>
              {selectedCar.features?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedCar.features.map((f, i) => (
                    <span key={i} className="rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: C.bg, color: C.ink }}>{f}</span>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-4">
                <div>{label("Pickup date")}<input type="date" className={inputCls} style={inputStyle} value={bk.start} onChange={(e) => setBk({ ...bk, start: e.target.value })} /></div>
                <div>{label("Return date")}<input type="date" className={inputCls} style={inputStyle} value={bk.end} onChange={(e) => setBk({ ...bk, end: e.target.value })} /></div>
              </div>
              <div>{label("Full name")}<input className={inputCls} style={inputStyle} value={bk.name} onChange={(e) => setBk({ ...bk, name: e.target.value })} /></div>
              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                <div>{label("Phone")}<input className={inputCls} style={inputStyle} value={bk.phone} onChange={(e) => setBk({ ...bk, phone: e.target.value })} /></div>
                <div>{label("Email (optional)")}<input className={inputCls} style={inputStyle} value={bk.email} onChange={(e) => setBk({ ...bk, email: e.target.value })} /></div>
              </div>
              <div>{label("Pickup location")}
                <select className={inputCls} style={inputStyle} value={bk.pickup} onChange={(e) => setBk({ ...bk, pickup: e.target.value })}>
                  {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                  <option>SRQ Airport area</option>
                  <option>TPA Airport area</option>
                </select>
              </div>
              <div>
                {label("Coverage")}
                <div className="space-y-2">
                  {COVERAGE.map((p) => {
                    const active = bk.coverage === p.id;
                    return (
                      <button key={p.id} type="button" onClick={() => setBk({ ...bk, coverage: p.id })}
                        className="flex w-full items-center justify-between gap-3 rounded-lg border-2 px-3 py-2.5 text-left text-sm transition-colors"
                        style={{ borderColor: active ? C.teal : C.line, background: active ? C.bg : "#FFFFFF" }}>
                        <span className="flex items-center gap-2 font-bold">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border-2"
                            style={{ borderColor: active ? C.teal : C.line, background: active ? C.teal : "#FFFFFF" }}>
                            {active && <Check size={12} color="#FFFFFF" />}
                          </span>
                          {p.name}
                        </span>
                        <span className="shrink-0 text-xs font-black" style={{ color: C.teal, fontFamily: DISPLAY }}>
                          {p.rate === 0 ? "$0/day" : "+$" + p.rate + "/day"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border p-3" style={{ borderColor: C.line, background: C.bg }}>
                <div className="text-sm font-bold" style={{ color: C.sub }}>
                  <CalendarDays size={14} className="mr-1 inline" />
                  {days > 0
                    ? days + " day" + (days > 1 ? "s" : "") + " × " + (cov.rate > 0 ? "($" + selectedCar.dailyRate + " + $" + cov.rate + " coverage)" : "$" + selectedCar.dailyRate)
                    : "Select your dates"}
                </div>
                <Plate>{days > 0 ? "$" + days * (selectedCar.dailyRate + cov.rate) : "$—"}</Plate>
              </div>
              <button onClick={submitBooking} className="btn-pop mt-4 w-full rounded-lg py-3 text-sm font-black uppercase text-white" style={{ background: C.teal, fontFamily: DISPLAY, letterSpacing: "0.05em" }}>
                Request booking
              </button>
              <p className="mt-2 text-center text-xs" style={{ color: C.sub }}>No charge yet. We confirm every booking by phone first.</p>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Owner gate ---------- */}
      {gateOpen && !authed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(11,60,73,0.6)", backdropFilter: "blur(2px)" }}>
          <div className="anim-slide-up w-full max-w-xs rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black" style={{ fontFamily: DISPLAY }}>Owner portal</h3>
              <button onClick={() => setGateOpen(false)} className="btn-pop rounded-lg border p-2" style={{ borderColor: C.line }}><X size={16} /></button>
            </div>
            {label("Passcode (demo: 1234)")}
            <input type="password" className={inputCls} style={inputStyle} value={gateCode} onChange={(e) => setGateCode(e.target.value)} />
            <button
              onClick={() => {
                if (gateCode === "1234") { setAuthed(true); setGateOpen(false); setView("admin"); }
                else flash("Wrong passcode.", "error");
              }}
              className="btn-pop mt-3 w-full rounded-lg py-2.5 text-sm font-black uppercase text-white" style={{ background: C.ink, fontFamily: DISPLAY }}>
              Open portal
            </button>
          </div>
        </div>
      )}

      <Toast toast={toast} />
    </div>
  );
}
