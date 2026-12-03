// Flat drawings made for KhojKhobor. Colours come from CSS classes (.c-*), which read the palette tokens.

// an elderly Bangladeshi woman (white orna over grey hair) or man (white topi, beard, glasses)
export function Portrait({ gender = 'f', size = 72, ring = null, label }) {
  const art = gender === 'f' ? (
    <>
      <circle cx="36" cy="36" r="36" className="c-lb" />
      <path d="M8 72c2-15 13-22 28-22s26 7 28 22z" className="c-db" />
      <path d="M8 72c1-6 3-10 6-13 4 3 13 5 22 5s18-2 22-5c3 3 5 7 6 13z" className="c-deep" opacity=".35" />
      <path d="M15 66c0-27 7-50 21-52 14 2 21 25 21 52h-7c0-20-5-35-14-35s-14 15-14 35z" className="c-white" />
      <rect x="32" y="40" width="8" height="9" rx="3" className="c-skin" />
      <ellipse cx="36" cy="33" rx="10" ry="12" className="c-skin" />
      <path d="M26.5 29c1.5-5 5-7.5 9.5-7.5s8 2.5 9.5 7.5c-2.5-2.5-6-3.6-9.5-3.6s-7 1.1-9.5 3.6z" className="c-hair" />
      <path d="M24 31c0-11 5-16 12-16s12 5 12 16c-2-6-6-9.5-12-9.5S26 25 24 31z" className="c-white" />
      <circle cx="32" cy="33" r="1.3" className="c-navy" />
      <circle cx="40" cy="33" r="1.3" className="c-navy" />
      <path d="M32.5 38.5q3.5 2.6 7 0" className="s-navy" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M29 30.2h3.5M39.5 30.2H43" className="s-navy" strokeWidth=".9" fill="none" strokeLinecap="round" opacity=".6" />
    </>
  ) : (
    <>
      <circle cx="36" cy="36" r="36" className="c-taupe" />
      <path d="M8 72c2-15 13-22 28-22s26 7 28 22z" className="c-white" />
      <path d="M36 50v14" className="s-navy" strokeWidth="1" opacity=".5" />
      <rect x="32" y="40" width="8" height="9" rx="3" className="c-skin" />
      <ellipse cx="36" cy="33" rx="10" ry="12" className="c-skin" />
      <path d="M26.3 33c0 10 4.4 16 9.7 16s9.7-6 9.7-16c-1.7 5.5-5 8-9.7 8s-8-2.5-9.7-8z" className="c-white" />
      <path d="M31.5 38.6q4.5-2.2 9 0-4.5 1.6-9 0z" className="c-white" />
      <path d="M26 26c0-7 4-11 10-11s10 4 10 11z" className="c-white" />
      <path d="M26 26h20" className="s-navy" strokeWidth=".8" opacity=".35" />
      <circle cx="32" cy="32.5" r="3.6" className="s-navy" strokeWidth="1" fill="none" />
      <circle cx="40" cy="32.5" r="3.6" className="s-navy" strokeWidth="1" fill="none" />
      <path d="M35.6 32.3h.8" className="s-navy" strokeWidth="1" />
      <circle cx="32" cy="32.5" r="1.2" className="c-navy" />
      <circle cx="40" cy="32.5" r="1.2" className="c-navy" />
    </>
  )
  return (
    <span className={`portrait${ring ? ` ring-${ring}` : ''}`} style={{ '--size': `${size}px` }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 72 72" width={size} height={size}>{art}</svg>
    </span>
  )
}

// a button phone with sound waves: the whole product in one object
export function PhoneWaves({ className = '' }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 160 120" aria-hidden="true">
      <circle cx="80" cy="60" r="56" className="c-lb" opacity=".45" />
      <rect x="62" y="22" width="36" height="78" rx="9" className="c-navy" />
      <rect x="67" y="29" width="26" height="22" rx="3" className="c-lb" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={68 + c * 9} y={58 + r * 9} width="6" height="5" rx="1.5" className="c-white" opacity=".85" />))}
      <g className="s-deep" fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M108 46q7 14 0 28" /><path d="M118 38q12 22 0 44" />
        <path d="M52 46q-7 14 0 28" /><path d="M42 38q-12 22 0 44" />
      </g>
    </svg>
  )
}

// a village house with a tin roof, a tree, a pond and a button phone ringing on the step
export function VillageScene({ className = '' }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 320 170" aria-hidden="true">
      <ellipse cx="160" cy="150" rx="150" ry="16" className="c-taupe" opacity=".55" />
      <g>
        <rect x="228" y="84" width="8" height="62" rx="2" className="c-wood" />
        <circle cx="232" cy="74" r="28" className="c-db" />
        <circle cx="214" cy="90" r="16" className="c-db" />
      </g>
      <rect x="92" y="86" width="110" height="60" className="c-white" />
      <rect x="92" y="86" width="110" height="60" className="s-taupe" fill="none" strokeWidth="2" />
      <polygon points="80,90 147,42 214,90" className="c-db" />
      <g className="s-deep" strokeWidth="1.2" opacity=".55">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${100 + i * 16} 86 L147 46`} />)}
      </g>
      <rect x="138" y="108" width="20" height="38" rx="2" className="c-taupe" />
      <rect x="166" y="100" width="22" height="18" rx="2" className="c-lb" />
      <rect x="104" y="100" width="22" height="18" rx="2" className="c-lb" />
      <ellipse cx="62" cy="152" rx="44" ry="9" className="c-lb" />
      <path d="M44 152h18M70 154h14" className="s-white" strokeWidth="2" strokeLinecap="round" />
      <rect x="252" y="112" width="18" height="34" rx="5" className="c-navy" />
      <rect x="255" y="116" width="12" height="9" rx="2" className="c-lb" />
      <g className="s-deep" fill="none" strokeWidth="2.4" strokeLinecap="round">
        <path d="M276 116q5 9 0 18" /><path d="M283 110q9 15 0 30" />
      </g>
    </svg>
  )
}

// the welcome story: a call leaves the city, crosses to the village, and the family learns she is well
export const PATH = 'M108 116 Q172 6 240 128'
export function WelcomeScene({ label }) {
  return (
    <svg className="w-scene art" viewBox="0 0 400 360" role="img" aria-label={label}>
      <rect width="400" height="360" className="c-lb" />
      <rect width="400" height="360" className="c-db w-evening" />
      <circle cx="346" cy="58" r="14" className="c-white w-moon" />
      <g className="c-white" opacity=".9">
        <circle cx="52" cy="40" r="1.8" className="w-star" /><circle cx="128" cy="66" r="1.4" className="w-star" /><circle cx="214" cy="30" r="1.6" className="w-star" />
        <circle cx="282" cy="76" r="1.4" className="w-star" /><circle cx="30" cy="104" r="1.2" className="w-star" /><circle cx="170" cy="110" r="1.4" className="w-star" /><circle cx="384" cy="120" r="1.2" className="w-star" />
      </g>
      <g transform="translate(0 120)">

      {/* the city, far away: the child */}
      <g className="w-city">
        <rect x="14" y="120" width="26" height="72" className="c-deep" />
        <rect x="40" y="96" width="30" height="96" className="c-db" />
        <rect x="70" y="132" width="20" height="60" className="c-deep" />
        <rect x="118" y="110" width="24" height="82" className="c-db" />
        <rect x="142" y="140" width="18" height="52" className="c-deep" />
        <g className="c-white" opacity=".85">
          {[0, 1, 2, 3, 4].map((r) => [0, 1].map((c) => <rect key={`a${r}${c}`} x={46 + c * 12} y={104 + r * 16} width="6" height="7" />))}
          {[0, 1, 2].map((r) => <rect key={`b${r}`} x="20" y={128 + r * 18} width="6" height="7" />)}
          {[0, 1, 2, 3].map((r) => <rect key={`c${r}`} x="124" y={118 + r * 16} width="6" height="7" />)}
        </g>
      </g>

      <rect y="190" width="400" height="50" className="c-taupe" />
      <path d="M0 190h400" className="s-wood" strokeWidth="2" opacity=".35" />

      {/* the child's phone, which gets the good news */}
      <g className="w-cityphone">
        <rect x="92" y="114" width="26" height="44" rx="5" className="c-navy" />
        <rect x="95" y="119" width="20" height="32" rx="2" className="c-white" />
        <path d="M99 126h12M99 131h9M99 136h11" className="s-lb" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="w-check">
        <circle cx="118" cy="112" r="9" className="c-pos" />
        <path d="M113.5 112.2l3 3 5.5-6" className="s-white" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* the call's path */}
      <path d={PATH} className="w-path s-deep" fill="none" strokeWidth="2" strokeDasharray="0.5 7" strokeLinecap="round" />
      <path d={PATH} className="w-trail s-deep" fill="none" strokeWidth="2.5" strokeLinecap="round" pathLength="1" />
      <circle r="6" className="w-dot c-white s-deep" strokeWidth="2.5">
        <animateMotion dur="1.2s" begin="1.2s" fill="freeze" path={PATH} />
      </circle>

      {/* the village: the parent */}
      <g className="w-tree">
        <rect x="364" y="146" width="7" height="46" rx="2" className="c-wood" />
        <circle cx="368" cy="132" r="21" className="c-db" />
        <circle cx="352" cy="148" r="12" className="c-db" />
      </g>
      <rect x="270" y="144" width="80" height="48" className="c-white" />
      <polygon points="262,147 310,112 358,147" className="c-deep" />
      <g className="s-lb" strokeWidth="1.2" opacity=".6">
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${272 + i * 15} 145 L310 116`} />)}
      </g>
      <rect x="301" y="160" width="16" height="32" rx="2" className="c-taupe" />
      <rect x="326" y="156" width="15" height="13" rx="2" className="c-lb" />
      <rect x="278" y="156" width="15" height="13" rx="2" className="c-lb" />

      <g className="w-pond">
        <ellipse cx="318" cy="216" rx="56" ry="11" className="c-lb" />
        <ellipse cx="306" cy="216" rx="18" ry="3" className="w-ripple s-white" fill="none" strokeWidth="1.5" />
        <ellipse cx="336" cy="218" rx="12" ry="2.4" className="w-ripple r2 s-white" fill="none" strokeWidth="1.5" />
      </g>

      {/* Amma, in a white saree, lifting her button phone */}
      <g className="w-woman">
        <path d="M226 192c0-22 4-34 12-34s12 12 12 34z" className="c-white" />
        <rect x="226" y="187" width="24" height="5" className="c-db" />
        <circle cx="238" cy="147" r="9" className="c-white" />
        <circle cx="239.6" cy="148.4" r="5.6" className="c-skin" />
        <g className="w-arm">
          <path d="M243 162 L246 148" className="s-white" strokeWidth="5" strokeLinecap="round" />
          <rect x="244" y="138" width="6" height="10" rx="1.5" className="c-navy" />
        </g>
      </g>
      <g className="w-waves s-deep" fill="none" strokeWidth="2" strokeLinecap="round">
        <path d="M255 136q4 6 0 12" /><path d="M260 131q7 11 0 22" /><path d="M265 126q10 16 0 32" />
      </g>

      {/* what she says */}
      <g className="w-bubble">
        <rect x="248" y="52" width="140" height="30" rx="14" className="c-white" />
        <path d="M262 80 L280 80 L246 132 Z" className="c-white" />
        <text x="318" y="71.5" textAnchor="middle" className="w-say c-navy" lang="bn">আলহামদুলিল্লাহ, ভালো আছি</text>
      </g>
      </g>
    </svg>
  )
}
