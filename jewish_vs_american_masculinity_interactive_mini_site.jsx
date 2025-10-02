import React, { useMemo, useState } from "react";

// Single-file interactive mini-site
// TailwindCSS styling (provided by the canvas runtime)
// No external assets required; simple SVG layers are drawn inline.

const TRAITS = {
  jewish: [
    { key: "kippah", label: "Kippah (yarmulke)" },
    { key: "book", label: "Book / Torah" },
    { key: "modestSuit", label: "Modest suit" },
    { key: "gentlePosture", label: "Gentle posture" },
    { key: "community", label: "Community/Scholar status" },
  ],
  american: [
    { key: "cowboyHat", label: "Cowboy hat" },
    { key: "powerSuit", label: "Power suit" },
    { key: "muscles", label: "Flexed muscles" },
    { key: "dominantPosture", label: "Dominant posture" },
    { key: "money", label: "Money / public power" },
  ],
};

function Toggle({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onChange}
      className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm transition-all border ${
        checked ? "bg-black text-white border-black" : "bg-white text-black border-gray-300 hover:border-black"
      }`}
      type="button"
    >
      {children}
    </button>
  );
}

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input type="checkbox" className="h-4 w-4" checked={checked} onChange={onChange} />
      <span className="text-sm">{label}</span>
    </label>
  );
}

// --- SVG Layers --- //
const BaseBody = ({ dominant }: { dominant: boolean }) => (
  <g>
    {/* torso */}
    <rect x="80" y="80" width="140" height="160" rx="20" fill="#f4d0b5" />
    {/* head */}
    <circle cx="150" cy="45" r="35" fill="#f4d0b5" />
    {/* legs */}
    <rect x="95" y="240" width="40" height="110" rx="10" fill="#222" />
    <rect x="165" y="240" width="40" height="110" rx="10" fill="#222" />
    {/* feet */}
    <rect x="90" y="350" width="55" height="14" rx="7" fill="#333" />
    <rect x="160" y="350" width="55" height="14" rx="7" fill="#333" />

    {/* arms (pose varies) */}
    {dominant ? (
      <>
        {/* dominant: arms akimbo */}
        <path d="M80 120 C40 120, 40 170, 90 185" stroke="#f4d0b5" strokeWidth="22" fill="none" />
        <path d="M220 120 C260 120, 260 170, 210 185" stroke="#f4d0b5" strokeWidth="22" fill="none" />
      </>
    ) : (
      <>
        {/* gentle: arms relaxed */}
        <path d="M80 120 C40 170, 60 220, 95 230" stroke="#f4d0b5" strokeWidth="18" fill="none" />
        <path d="M220 120 C260 170, 240 220, 205 230" stroke="#f4d0b5" strokeWidth="18" fill="none" />
      </>
    )}
  </g>
);

const Kippah = () => <path d="M122 25 A28 18 0 0 1 178 25 Q150 5 122 25" fill="#111" />;
const CowboyHat = () => (
  <g>
    <ellipse cx="150" cy="32" rx="62" ry="18" fill="#8b5e34" />
    <rect x="120" y="5" width="60" height="30" rx="10" fill="#8b5e34" />
  </g>
);

const ModestSuit = () => (
  <g>
    <rect x="80" y="80" width="140" height="160" rx="20" fill="#1f2937" />
    <path d="M150 90 L110 170 L150 160 L190 170 Z" fill="#111827" />
    <rect x="142" y="150" width="16" height="42" fill="#0f172a" />
  </g>
);

const PowerSuit = () => (
  <g>
    <rect x="80" y="80" width="140" height="160" rx="20" fill="#0b66c3" />
    <path d="M150 90 L110 170 L150 160 L190 170 Z" fill="#084b8a" />
    <rect x="142" y="150" width="16" height="42" fill="#073763" />
  </g>
);

const Muscles = () => (
  <g>
    <circle cx="60" cy="165" r="22" fill="#f4d0b5" />
    <circle cx="240" cy="165" r="22" fill="#f4d0b5" />
  </g>
);

const Book = () => (
  <g>
    <rect x="190" y="210" width="70" height="40" rx="6" fill="#2d3748" />
    <rect x="192" y="212" width="66" height="36" rx="5" fill="#e9d8a6" />
    <rect x="194" y="214" width="62" height="32" rx="5" fill="#1f2937" />
  </g>
);

const Money = () => (
  <g>
    <rect x="40" y="210" width="70" height="40" rx="6" fill="#16a34a" />
    <rect x="45" y="215" width="60" height="30" rx="4" fill="#4ade80" />
    <text x="73" y="235" textAnchor="middle" fontSize="16" fill="#134e4a">$</text>
  </g>
);

function Figure({ layers }: { layers: Record<string, boolean> }) {
  const dominant = layers.dominantPosture || false;
  const gentle = layers.gentlePosture || false;
  const poseDominant = dominant && !gentle;

  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
        </filter>
      </defs>

      <g filter="url(#shadow)">
        <BaseBody dominant={poseDominant} />
        {layers.modestSuit && <ModestSuit />}
        {layers.powerSuit && <PowerSuit />}
        {layers.kippah && <Kippah />}
        {layers.cowboyHat && <CowboyHat />}
        {layers.muscles && <Muscles />}
        {layers.book && <Book />}
        {layers.money && <Money />}
      </g>
    </svg>
  );
}

export default function App() {
  const [persona, setPersona] = useState<"jewish" | "american">("jewish");

  const defaultLayers = useMemo(
    () => ({
      // jewish defaults
      kippah: true,
      book: true,
      modestSuit: true,
      gentlePosture: true,
      // american defaults off
      cowboyHat: false,
      powerSuit: false,
      muscles: false,
      dominantPosture: false,
      money: false,
    }),
    []
  );

  const [layers, setLayers] = useState<Record<string, boolean>>(defaultLayers);

  const applyPersona = (p: "jewish" | "american") => {
    setPersona(p);
    if (p === "jewish") {
      setLayers({
        kippah: true,
        book: true,
        modestSuit: true,
        gentlePosture: true,
        cowboyHat: false,
        powerSuit: false,
        muscles: false,
        dominantPosture: false,
        money: false,
      });
    } else {
      setLayers({
        kippah: false,
        book: false,
        modestSuit: false,
        gentlePosture: false,
        cowboyHat: true,
        powerSuit: true,
        muscles: true,
        dominantPosture: true,
        money: true,
      });
    }
  };

  const traitList = persona === "jewish" ? TRAITS.jewish : TRAITS.american;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-gray-100 text-gray-900">
      <header className="max-w-6xl mx-auto px-6 pt-10 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight">Constructions of Masculinity</h1>
          <p className="text-sm md:text-base text-gray-600">Jewish (scholarship, modesty, moral leadership) vs. American (strength, dominance, public power)</p>
        </div>
        <div className="flex gap-2">
          <Toggle checked={persona === "jewish"} onChange={() => applyPersona("jewish")}>Jewish</Toggle>
          <Toggle checked={persona === "american"} onChange={() => applyPersona("american")}>American</Toggle>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 pb-16">
        {/* Figure Card */}
        <section className="bg-white rounded-2xl shadow p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Interactive Figure</h2>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 border">toggle traits</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="aspect-[3/4] w-full">
              <Figure layers={layers} />
            </div>
            <div className="flex flex-col gap-3">
              {traitList.map((t) => (
                <Checkbox
                  key={t.key}
                  checked={!!layers[t.key]}
                  onChange={() => setLayers((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                  label={t.label}
                />
              ))}

              {/* show cross-persona toggles lightly to allow mixing */}
              <details className="mt-2">
                <summary className="text-xs text-gray-500 cursor-pointer">Show other traits</summary>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {Object.values(TRAITS[persona === "jewish" ? "american" : "jewish"]).map((t) => (
                    <Checkbox
                      key={t.key}
                      checked={!!layers[t.key]}
                      onChange={() => setLayers((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                      label={t.label}
                    />
                  ))}
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* Explanatory Card */}
        <section className="bg-white rounded-2xl shadow p-4 md:p-6">
          <h2 className="text-lg font-semibold mb-3">What is being constructed?</h2>
          <ul className="space-y-2 text-sm leading-6">
            <li><span className="font-semibold">Jewish masculinity:</span> centers on scholarship, modest dress, and moral authority; status accrues to rabbis/scholars and communal leaders.</li>
            <li><span className="font-semibold">American masculinity:</span> emphasizes physical strength, aggression, and public dominance; valorized through myths like the cowboy and the corporate winner.</li>
            <li><span className="font-semibold">Power dynamics:</span> Western ideals historically portrayed Jewish men as weak outsiders, reaffirming Anglo dominance; within Jewish communities, learned men were elevated.</li>
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs font-semibold text-gray-500 mb-1">Jewish</div>
              <ul className="list-disc list-inside space-y-1">
                <li>Scholarship & study</li>
                <li>Modesty & restraint</li>
                <li>Moral/communal leadership</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs font-semibold text-gray-500 mb-1">American</div>
              <ul className="list-disc list-inside space-y-1">
                <li>Strength & dominance</li>
                <li>Public performance & wealth</li>
                <li>Competitive individualism</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Reflection Block */}
        <section className="md:col-span-2 bg-white rounded-2xl shadow p-4 md:p-6">
          <h2 className="text-lg font-semibold mb-2">Summary</h2>
          <p className="text-sm leading-7 text-gray-700">
            Jewish constructions of masculinity emphasize intellectual and ethical performance—study, modesty, and moral leadership—
            while American constructions foreground physical strength, assertiveness, and public power. These ideals benefit different groups: 
            within Jewish communities, status accrues to scholars and religious leaders; in broader American culture, hegemonic norms have 
            historically cast Jewish men as outsiders to reaffirm Anglo dominance. Use the toggles to see how changing clothes, props, and posture 
            visually performs these different masculinities.
          </p>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 pb-10 text-xs text-gray-500">
        Built as a single-file interactive demo. You can export this as HTML or embed it in a class site.
      </footer>
    </div>
  );
}
