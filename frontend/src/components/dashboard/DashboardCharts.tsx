export function DashboardCharts() {
  return (
    <section
      aria-label="Analytics Charts"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
    >
      <article
        data-liquid-cursor
        className="lg:col-span-8 glass-panel rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
      >
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-lg font-normal tracking-wide text-dark-on-surface">
              Donation Trends (Last 12 Months)
            </h2>
            <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
              Monthly conservation contributions in ₹ Lakhs
            </p>
          </div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-white/10 font-label text-label-md text-champagne-gold">
            <span className="w-2.5 h-2.5 rounded-full bg-champagne-gold" />
            <span>FY 2026</span>
          </span>
        </header>
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 680 230"
            className="w-full h-56"
            role="img"
            aria-label="12-month donation trends line chart"
          >
            <line
              x1="45"
              y1="25"
              x2="660"
              y2="25"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 3"
            />
            <line
              x1="45"
              y1="70"
              x2="660"
              y2="70"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 3"
            />
            <line
              x1="45"
              y1="115"
              x2="660"
              y2="115"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 3"
            />
            <line
              x1="45"
              y1="160"
              x2="660"
              y2="160"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 3"
            />
            <line x1="45" y1="195" x2="660" y2="195" stroke="rgba(255,255,255,0.25)" />
            <text x="36" y="29" textAnchor="end" fill="#B8C7BE" fontSize="11" fontFamily="Inter, sans-serif">
              ₹6L
            </text>
            <text x="36" y="74" textAnchor="end" fill="#B8C7BE" fontSize="11" fontFamily="Inter, sans-serif">
              ₹4.5L
            </text>
            <text x="36" y="119" textAnchor="end" fill="#B8C7BE" fontSize="11" fontFamily="Inter, sans-serif">
              ₹3L
            </text>
            <text x="36" y="164" textAnchor="end" fill="#B8C7BE" fontSize="11" fontFamily="Inter, sans-serif">
              ₹1.5L
            </text>
            <text x="36" y="199" textAnchor="end" fill="#B8C7BE" fontSize="11" fontFamily="Inter, sans-serif">
              ₹0
            </text>
            <polygon
              points="65,148 119,138 173,125 227,132 281,105 335,112 389,88 443,96 497,74 551,62 605,46 655,34 655,195 65,195"
              fill="rgba(212,175,55,0.18)"
            />
            <polyline
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="65,148 119,138 173,125 227,132 281,105 335,112 389,88 443,96 497,74 551,62 605,46 655,34"
            />
            <circle cx="65" cy="148" r="4" fill="#D4AF37" />
            <circle cx="173" cy="125" r="4" fill="#D4AF37" />
            <circle cx="281" cy="105" r="4" fill="#D4AF37" />
            <circle cx="389" cy="88" r="4" fill="#D4AF37" />
            <circle cx="497" cy="74" r="4" fill="#D4AF37" />
            <circle cx="605" cy="46" r="4" fill="#D4AF37" />
            <circle cx="655" cy="34" r="5" fill="#D4AF37" stroke="#0A1F12" strokeWidth="2" />
            <text x="65" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Jan</text>
            <text x="119" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Feb</text>
            <text x="173" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Mar</text>
            <text x="227" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Apr</text>
            <text x="281" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">May</text>
            <text x="335" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Jun</text>
            <text x="389" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Jul</text>
            <text x="443" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Aug</text>
            <text x="497" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Sep</text>
            <text x="551" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Oct</text>
            <text x="605" y="216" textAnchor="middle" fill="#B8C7BE" fontSize="11">Nov</text>
            <text x="655" y="216" textAnchor="middle" fill="#D4AF37" fontWeight="600" fontSize="11">
              Dec
            </text>
          </svg>
        </div>
      </article>

      <article
        data-liquid-cursor
        className="lg:col-span-4 glass-panel rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
      >
        <header>
          <h2 className="font-title text-title-lg font-normal tracking-wide text-dark-on-surface">
            Donor Acquisition Source
          </h2>
          <p className="font-body text-body-sm font-light text-dark-on-surface-variant">
            Share of 147 active &amp; new donors
          </p>
        </header>
        <div className="flex items-center justify-center py-gutter-sm">
          <svg
            viewBox="0 0 180 180"
            className="w-40 h-40"
            role="img"
            aria-label="Donor acquisition source pie chart"
          >
            <circle
              cx="90"
              cy="90"
              r="64"
              fill="transparent"
              stroke="#D4AF37"
              strokeWidth="28"
              strokeDasharray="152.8 402.1"
              strokeDashoffset="0"
              transform="rotate(-90 90 90)"
            />
            <circle
              cx="90"
              cy="90"
              r="64"
              fill="transparent"
              stroke="#95F8A7"
              strokeWidth="28"
              strokeDasharray="104.5 402.1"
              strokeDashoffset="-152.8"
              transform="rotate(-90 90 90)"
            />
            <circle
              cx="90"
              cy="90"
              r="64"
              fill="transparent"
              stroke="#A4A1FF"
              strokeWidth="28"
              strokeDasharray="80.4 402.1"
              strokeDashoffset="-257.3"
              transform="rotate(-90 90 90)"
            />
            <circle
              cx="90"
              cy="90"
              r="64"
              fill="transparent"
              stroke="#E8DCC8"
              strokeWidth="28"
              strokeDasharray="64.4 402.1"
              strokeDashoffset="-337.7"
              transform="rotate(-90 90 90)"
            />
            <text x="90" y="87" textAnchor="middle" fill="#F4F7F5" fontSize="18" fontWeight="300">
              147
            </text>
            <text x="90" y="103" textAnchor="middle" fill="#B8C7BE" fontSize="11">
              Donors
            </text>
          </svg>
        </div>
        <ul className="flex flex-col gap-gutter-xs text-body-sm font-light">
          <li className="flex items-center justify-between">
            <span className="flex items-center gap-gutter-sm">
              <span className="w-2.5 h-2.5 rounded-sm bg-champagne-gold" />
              Wild Shaale
            </span>
            <span className="tabular-nums">38%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="flex items-center gap-gutter-sm">
              <span className="w-2.5 h-2.5 rounded-sm bg-dark-success" />
              Wild Seve
            </span>
            <span className="tabular-nums">26%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="flex items-center gap-gutter-sm">
              <span className="w-2.5 h-2.5 rounded-sm bg-dark-ai-accent" />
              Conservation Events
            </span>
            <span className="tabular-nums">20%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="flex items-center gap-gutter-sm">
              <span className="w-2.5 h-2.5 rounded-sm bg-warm-earth" />
              Website &amp; Direct
            </span>
            <span className="tabular-nums">16%</span>
          </li>
        </ul>
      </article>
    </section>
  );
}
