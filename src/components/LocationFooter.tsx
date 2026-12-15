import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Flame,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';

interface Landmark {
  id: string;
  label: string;
  walkTime: string;
  distance: string;
  detail: string;
  x: number;
  y: number;
}

const LIVERPOOL_LANDMARKS: Landmark[] = [
  {
    id: 'venue',
    label: 'Ember & Oak',
    walkTime: '74 Bold St',
    distance: 'L1 4HR',
    detail: 'Between Concert St & Slater St, opposite Leaf.',
    x: 215,
    y: 155,
  },
  {
    id: 'central',
    label: 'Liverpool Central',
    walkTime: '2 min walk',
    distance: '180m',
    detail: 'Exit onto Ranelagh St / Bold St pedestrian zone.',
    x: 92,
    y: 92,
  },
  {
    id: 'stlukes',
    label: "St Luke's Church",
    walkTime: '3 min walk',
    distance: '240m',
    detail: 'Top of Bold Street at the Berry St junction.',
    x: 342,
    y: 215,
  },
  {
    id: 'qpark',
    label: 'Q-Park Hanover St',
    walkTime: '4 min walk',
    distance: '310m',
    detail: '24-hour covered parking via Gradwell Street.',
    x: 118,
    y: 235,
  },
];

export const LocationFooter: React.FC = () => {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('venue');

  const activeLandmark =
    LIVERPOOL_LANDMARKS.find((l) => l.id === selectedLandmarkId) ??
    LIVERPOOL_LANDMARKS[0];

  return (
    <footer id="location" className="bg-[#12100E] pt-20 pb-12 text-[#F5F5F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Location + Map + Reviews Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-stone-800/90 pb-16 lg:grid-cols-12">
          {/* Interactive Liverpool City Centre Map Card */}
          <div className="overflow-hidden rounded-3xl border border-stone-800 bg-[#1C1917] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#D97706]" />
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#F5F5F4]">
                    74 Bold Street, Liverpool L1 4HR
                  </h3>
                  <p className="text-xs text-stone-400">
                    Ropewalks &amp; Bold Street Independent Quarter
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=74+Bold+Street+Liverpool+L1+4HR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-700 bg-[#12100E] px-3.5 py-1.5 text-xs font-medium text-stone-200 transition-colors hover:border-[#D97706] hover:text-[#D97706]"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Interactive SVG Street Map of Bold Street, Liverpool */}
            <div className="relative bg-[#14110F] p-4 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl border border-stone-800/90 bg-[#100E0C]">
                <svg
                  viewBox="0 0 440 280"
                  role="img"
                  aria-label="Interactive map of Ember and Oak on Bold Street, Liverpool"
                  className="h-64 w-full sm:h-72"
                >
                  {/* Subtle city grid */}
                  <defs>
                    <pattern
                      id="city-grid"
                      width="28"
                      height="28"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="#292524"
                        strokeWidth="0.6"
                        strokeOpacity="0.45"
                      />
                    </pattern>
                  </defs>
                  <rect width="440" height="280" fill="url(#city-grid)" />

                  {/* Renshaw St / Lime St North */}
                  <path
                    d="M 40 38 L 410 120"
                    stroke="#292524"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  {/* Hanover Street */}
                  <path
                    d="M 25 225 L 320 265"
                    stroke="#292524"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {/* Slater Street & Wood Street */}
                  <path
                    d="M 150 95 L 115 245"
                    stroke="#292524"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 270 135 L 245 255"
                    stroke="#292524"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Berry Street */}
                  <path
                    d="M 352 130 L 328 265"
                    stroke="#292524"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />

                  {/* Bold Street Main Spine */}
                  <path
                    d="M 85 95 L 348 212"
                    stroke="#44403C"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 85 95 L 348 212"
                    stroke="#D97706"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                  />

                  {/* Street Labels */}
                  <text
                    x="185"
                    y="134"
                    fill="#A8A29E"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="2"
                    transform="rotate(24 185 134)"
                  >
                    BOLD STREET
                  </text>
                  <text
                    x="48"
                    y="214"
                    fill="#78716C"
                    fontSize="8"
                    letterSpacing="1.5"
                    transform="rotate(8 48 214)"
                  >
                    HANOVER ST
                  </text>
                  <text
                    x="355"
                    y="165"
                    fill="#78716C"
                    fontSize="8"
                    letterSpacing="1.5"
                    transform="rotate(102 355 165)"
                  >
                    BERRY ST
                  </text>

                  {/* Walking Route Line from selected landmark to Ember & Oak */}
                  {activeLandmark.id !== 'venue' && (
                    <line
                      x1={activeLandmark.x}
                      y1={activeLandmark.y}
                      x2={215}
                      y2={155}
                      stroke="#F59E0B"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Landmark Pins */}
                  {LIVERPOOL_LANDMARKS.map((lm) => {
                    const isVenue = lm.id === 'venue';
                    const isSelected = lm.id === selectedLandmarkId;
                    return (
                      <g
                        key={lm.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedLandmarkId(lm.id)}
                      >
                        {isVenue && (
                          <circle
                            cx={lm.x}
                            cy={lm.y}
                            r="18"
                            fill="#D97706"
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={lm.x}
                          cy={lm.y}
                          r={isVenue ? 8.5 : isSelected ? 7.5 : 6}
                          fill={isVenue ? '#D97706' : isSelected ? '#F59E0B' : '#292524'}
                          stroke={isVenue || isSelected ? '#F5F5F4' : '#78716C'}
                          strokeWidth="2"
                        />
                        <rect
                          x={lm.x - 46}
                          y={lm.y - 29}
                          width="92"
                          height="17"
                          rx="8.5"
                          fill="#1C1917"
                          stroke={isVenue || isSelected ? '#D97706' : '#44403C'}
                          strokeWidth="1"
                        />
                        <text
                          x={lm.x}
                          y={lm.y - 17.5}
                          textAnchor="middle"
                          fill={isVenue || isSelected ? '#F5F5F4' : '#D6D3D1'}
                          fontSize="8"
                          fontWeight="600"
                        >
                          {lm.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Active Route Info Overlay */}
                <div className="flex flex-col justify-between gap-2 border-t border-stone-800/90 bg-[#181411] px-4 py-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2 text-xs">
                    <Navigation className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                    <span className="font-semibold text-[#F5F5F4]">
                      {activeLandmark.label}
                    </span>
                    <span className="text-stone-400">&bull; {activeLandmark.detail}</span>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#D97706]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F59E0B]">
                    {activeLandmark.walkTime} ({activeLandmark.distance})
                  </span>
                </div>
              </div>

              {/* Landmark Switcher Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {LIVERPOOL_LANDMARKS.map((lm) => {
                  const active = lm.id === selectedLandmarkId;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(lm.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#D97706] bg-[#D97706]/20 text-[#F59E0B]'
                          : 'border-stone-800 bg-[#12100E] text-stone-400 hover:border-stone-700 hover:text-stone-200'
                      }`}
                    >
                      {lm.label} &bull; {lm.walkTime}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Reviews Badge + Direct Contact + Opening Hours */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* TripAdvisor / Google 4.8★ Badge Card */}
            <div className="rounded-3xl border border-stone-800 bg-[#1C1917] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">
                    Guest Reputation
                  </span>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <span className="font-editorial text-5xl font-semibold text-[#F5F5F4]">
                      4.8
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="h-4 w-4 fill-[#D97706] text-[#D97706]"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 text-right">
                  <span className="rounded-full border border-stone-700 bg-[#12100E] px-3 py-1 text-[11px] font-semibold text-stone-200">
                    Google 4.8★ (410+)
                  </span>
                  <span className="rounded-full border border-emerald-800/60 bg-emerald-950/40 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    TripAdvisor 4.8★ (230+)
                  </span>
                </div>
              </div>

              <blockquote className="mt-4 border-l-2 border-[#D97706] pl-4 text-xs italic leading-relaxed text-stone-300 sm:text-sm">
                &ldquo;Best wood-fired ribeye in Liverpool and the smoked oak Old Fashioned is
                unbeatable. Warm lighting, brilliant staff, effortless Bold Street vibe.&rdquo;
              </blockquote>
            </div>

            {/* Direct Contact & Hours */}
            <div className="flex-1 rounded-3xl border border-stone-800 bg-[#1C1917] p-6">
              <h3 className="font-editorial text-2xl font-semibold text-[#F5F5F4]">
                Visit, Call or Follow
              </h3>

              <div className="mt-5 space-y-3">
                <a
                  href="tel:+441515550192"
                  className="flex items-center justify-between rounded-xl border border-stone-800 bg-[#12100E]/80 px-4 py-3 text-sm transition-colors hover:border-[#D97706]"
                >
                  <span className="flex items-center gap-2.5 text-stone-300">
                    <Phone className="h-4 w-4 text-[#D97706]" />
                    <span>Click to Call</span>
                  </span>
                  <span className="font-semibold text-[#F5F5F4]">0151 555 0192</span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-stone-800 bg-[#12100E]/80 px-4 py-3 text-sm transition-colors hover:border-[#D97706]"
                >
                  <span className="flex items-center gap-2.5 text-stone-300">
                    <Instagram className="h-4 w-4 text-[#D97706]" />
                    <span>Instagram &amp; Reels</span>
                  </span>
                  <span className="font-semibold text-[#F5F5F4]">@emberandoak.lpl</span>
                </a>

                <a
                  href="mailto:bookings@emberandoakliverpool.co.uk"
                  className="flex items-center justify-between rounded-xl border border-stone-800 bg-[#12100E]/80 px-4 py-3 text-sm transition-colors hover:border-[#D97706]"
                >
                  <span className="flex items-center gap-2.5 text-stone-300">
                    <Mail className="h-4 w-4 text-[#D97706]" />
                    <span>Events &amp; Press</span>
                  </span>
                  <span className="truncate font-medium text-stone-200">
                    bookings@emberandoakliverpool.co.uk
                  </span>
                </a>
              </div>

              <div className="mt-5 border-t border-stone-800 pt-4 text-xs text-stone-400">
                <div className="mb-2 flex items-center gap-1.5 font-semibold uppercase tracking-wider text-stone-300">
                  <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                  <span>Opening Hours</span>
                </div>
                <div className="grid grid-cols-2 gap-y-1">
                  <span>Mon – Thu</span>
                  <span className="text-right text-stone-200">12:00 PM – 11:00 PM</span>
                  <span>Fri – Sat (Brunch + Dinner)</span>
                  <span className="text-right text-stone-200">12:00 PM – 11:30 PM</span>
                  <span>Sunday Roasts &amp; Cocktails</span>
                  <span className="text-right text-stone-200">12:00 PM – 10:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Creator Colophon */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center text-xs text-stone-500 sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <Flame className="h-3.5 w-3.5 text-[#D97706]" />
            <span>
              &copy; {new Date().getFullYear()} EMBER &amp; OAK Liverpool Ltd &bull; 74 Bold
              Street, L1 4HR
            </span>
          </div>

          <p>
            Hospitality Concept, Web Design &amp; On-Site Photography by{' '}
            <span className="font-medium text-stone-300">Shreyas Ghag</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
