export default function NotFoundMascot() {
  return (
    <svg
      viewBox="0 0 360 456"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="nf-mascot-svg block h-auto w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id="nfm-floor"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(180 438) scale(110 15)"
        >
          <stop stopColor="#050B08" stopOpacity="0.72" />
          <stop offset="0.55" stopColor="#050B08" stopOpacity="0.36" />
          <stop offset="1" stopColor="#050B08" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="nfm-leg"
          x1="150"
          y1="352"
          x2="150"
          y2="404"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3A4E41" />
          <stop offset="1" stopColor="#111A15" />
        </linearGradient>

        <linearGradient id="nfm-boot" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop stopColor="#E7E9E0" />
          <stop offset="0.48" stopColor="#D6D9CE" />
          <stop offset="1" stopColor="#A3AB99" />
        </linearGradient>

        <linearGradient id="nfm-arm" x1="0.1" y1="0.1" x2="0.9" y2="0.9">
          <stop stopColor="#FCFAF5" />
          <stop offset="0.48" stopColor="#EFE9DD" />
          <stop offset="1" stopColor="#CEC5B4" />
        </linearGradient>

        <linearGradient id="nfm-hand" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop stopColor="#E8EAE2" />
          <stop offset="0.5" stopColor="#D6D9CE" />
          <stop offset="1" stopColor="#A4AC9A" />
        </linearGradient>

        <linearGradient
          id="nfm-body"
          x1="104"
          y1="262"
          x2="262"
          y2="382"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FCFAF5" />
          <stop offset="0.44" stopColor="#EFE9DD" />
          <stop offset="1" stopColor="#C9C0AF" />
        </linearGradient>

        <linearGradient
          id="nfm-head"
          x1="94"
          y1="86"
          x2="268"
          y2="252"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FCFAF5" />
          <stop offset="0.5" stopColor="#EFE9DD" />
          <stop offset="1" stopColor="#D2C9B8" />
        </linearGradient>

        <linearGradient
          id="nfm-screen"
          x1="180"
          y1="307"
          x2="180"
          y2="349"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#36493D" />
          <stop offset="0.45" stopColor="#1E2B24" />
          <stop offset="1" stopColor="#111A15" />
        </linearGradient>

        <linearGradient id="nfm-scarf" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#E9EBE3" />
          <stop offset="0.48" stopColor="#D6D9CE" />
          <stop offset="1" stopColor="#A9B19F" />
        </linearGradient>

        <linearGradient
          id="nfm-visor"
          x1="180"
          y1="128"
          x2="180"
          y2="222"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#35493C" />
          <stop offset="0.42" stopColor="#1E2B24" />
          <stop offset="1" stopColor="#0E1712" />
        </linearGradient>

        <linearGradient
          id="nfm-eye"
          x1="146"
          y1="152"
          x2="146"
          y2="198"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FCFAF5" />
          <stop offset="1" stopColor="#DCD5C7" />
        </linearGradient>

        <linearGradient id="nfm-flap" x1="0.15" y1="0.05" x2="0.9" y2="0.95">
          <stop stopColor="#E1E4DA" />
          <stop offset="0.5" stopColor="#C8CEBF" />
          <stop offset="1" stopColor="#9CA493" />
        </linearGradient>

        <linearGradient
          id="nfm-cap"
          x1="104"
          y1="56"
          x2="256"
          y2="134"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EFF1E9" />
          <stop offset="0.42" stopColor="#D6D9CE" />
          <stop offset="1" stopColor="#A3AB99" />
        </linearGradient>

        <linearGradient id="nfm-frame" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
          <stop stopColor="#FCFAF5" />
          <stop offset="0.55" stopColor="#EFE9DD" />
          <stop offset="1" stopColor="#C9C0AF" />
        </linearGradient>

        <linearGradient id="nfm-lens" x1="0.1" y1="0.05" x2="0.9" y2="0.95">
          <stop stopColor="#64796B" />
          <stop offset="0.42" stopColor="#32463A" />
          <stop offset="1" stopColor="#16231C" />
        </linearGradient>

        <filter id="nfm-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>

        <clipPath id="nfm-visor-clip">
          <rect x="98" y="128" width="164" height="94" rx="47" />
        </clipPath>

        <g id="nfm-boot-shape">
          <path
            d="M158 386 C167 387 173 395 175 406 L176 415 C177 424 170 431 160 431 L124 431 C113 431 106 423 108 414 C109 408 113 404 120 402 C128 400 133 395 137 390 C141 385 150 384 158 386 Z"
            fill="url(#nfm-boot)"
            stroke="#1E2B24"
            strokeOpacity="0.38"
            strokeWidth="2.2"
          />
          <path
            d="M108 419 C124 426 154 427 175 417 L176 423 C172 429 165 432 157 432 L124 432 C115 432 109 427 108 419 Z"
            fill="#1E2B24"
            fillOpacity="0.9"
          />
          <path
            d="M121 412 C125 406 136 401 150 401"
            stroke="#FCFAF5"
            strokeOpacity="0.55"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M144 392 C152 395 161 395 169 391"
            stroke="#FCFAF5"
            strokeOpacity="0.38"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>

        <g id="nfm-arm-shape">
          <path
            d="M112 292 C88 288 70 306 67 334"
            stroke="url(#nfm-arm)"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M103 292 C86 292 74 304 69 320"
            stroke="#FCFAF5"
            strokeOpacity="0.4"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="52"
            y="331"
            width="32"
            height="14"
            rx="7"
            transform="rotate(-6 68 338)"
            fill="#1E2B24"
            fillOpacity="0.88"
          />
          <path
            d="M50 350 C50 340 59 334 69 334 C80 334 88 341 88 351 C88 361 80 369 69 369 C58 369 50 361 50 350 Z"
            fill="url(#nfm-hand)"
            stroke="#1E2B24"
            strokeOpacity="0.32"
            strokeWidth="2"
          />
          <path
            d="M82 344 C90 345 93 352 89 358 C86 361 82 360 79 357"
            fill="url(#nfm-hand)"
            stroke="#1E2B24"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <path
            d="M57 355 C61 360 67 362 72 360"
            stroke="#1E2B24"
            strokeOpacity="0.24"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M58 364 C59 367 62 369 65 370"
            stroke="#1E2B24"
            strokeOpacity="0.18"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M56 346 C58 340 63 337 69 337"
            stroke="#FCFAF5"
            strokeOpacity="0.55"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        <g id="nfm-flap-shape">
          <path
            d="M74 108 C58 122 56 150 64 172 C68 184 82 185 88 173 C93 160 92 136 91 118 C87 111 81 107 74 108 Z"
            fill="url(#nfm-flap)"
            stroke="#1E2B24"
            strokeOpacity="0.34"
            strokeWidth="2.2"
          />
          <path
            d="M74 126 C70 142 70 158 75 170"
            stroke="#1E2B24"
            strokeOpacity="0.18"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M68 122 C63 132 62 147 66 159"
            stroke="#FCFAF5"
            strokeOpacity="0.38"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="77" cy="174" r="3.2" fill="#1E2B24" fillOpacity="0.32" />
        </g>

        <g id="nfm-goggle-shape">
          <circle
            cx="149"
            cy="86"
            r="28"
            fill="url(#nfm-frame)"
            stroke="#1E2B24"
            strokeOpacity="0.42"
            strokeWidth="2.4"
          />
          <circle
            cx="149"
            cy="86"
            r="23.5"
            stroke="#B4AA98"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <circle
            cx="149"
            cy="86"
            r="19"
            fill="url(#nfm-lens)"
            stroke="#1E2B24"
            strokeOpacity="0.85"
            strokeWidth="2.2"
          />
          <path
            d="M136 85 C137 78 142 73.5 149 73"
            stroke="#EFE9DD"
            strokeOpacity="0.72"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="157" cy="93" r="2" fill="#D6D9CE" fillOpacity="0.55" />
        </g>
      </defs>

      {/* Floor shadow */}
      <ellipse
        className="nf-shadow"
        cx="180"
        cy="438"
        rx="108"
        ry="12"
        fill="url(#nfm-floor)"
      />

      <g transform="rotate(-1.5 180 260)">
        {/* Legs */}
        <rect x="135" y="352" width="30" height="50" rx="14" fill="url(#nfm-leg)" />
        <rect x="195" y="352" width="30" height="50" rx="14" fill="url(#nfm-leg)" />

        {/* Boots */}
        <use href="#nfm-boot-shape" />
        <use href="#nfm-boot-shape" transform="translate(360 0) scale(-1 1)" />

        {/* Arms, tucked behind the body */}
        <use href="#nfm-arm-shape" />
        <use href="#nfm-arm-shape" transform="translate(360 0) scale(-1 1)" />

        {/* Body */}
        <path
          d="M180 250 C231 250 264 286 264 330 C264 359 234 378 180 378 C126 378 96 359 96 330 C96 286 129 250 180 250 Z"
          fill="url(#nfm-body)"
          stroke="#1E2B24"
          strokeOpacity="0.32"
          strokeWidth="2.2"
        />
        <path
          d="M119 305 C127 284 144 268 164 261"
          stroke="#FCFAF5"
          strokeOpacity="0.65"
          strokeWidth="9"
          strokeLinecap="round"
          filter="url(#nfm-blur)"
        />

        {/* Chest panel */}
        <rect
          x="131"
          y="296"
          width="98"
          height="66"
          rx="24"
          fill="#F9F5EC"
          fillOpacity="0.78"
          stroke="#1E2B24"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
        <rect
          x="144"
          y="307"
          width="72"
          height="42"
          rx="13"
          fill="url(#nfm-screen)"
          stroke="#1E2B24"
          strokeOpacity="0.55"
          strokeWidth="2.2"
        />
        <text
          x="180"
          y="334.5"
          textAnchor="middle"
          fill="#EFE9DD"
          fontSize="17.5"
          fontWeight="800"
          letterSpacing="1.4"
          fontFamily="var(--font-inter), Inter, ui-sans-serif, system-ui, sans-serif"
        >
          404
        </text>
        <circle cx="172" cy="355" r="2" fill="#1E2B24" fillOpacity="0.22" />
        <circle cx="180" cy="355" r="2" fill="#1E2B24" fillOpacity="0.22" />
        <circle cx="188" cy="355" r="2" fill="#1E2B24" fillOpacity="0.22" />

        {/* Scarf: tails, wrap, knot */}
        <path
          d="M232 270 C248 276 255 292 254 318 C245 320 237 315 234 306 C231 296 228 287 224 280 Z"
          fill="#B3BAA8"
          stroke="#1E2B24"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M237 267 C252 269 264 281 268 302 C260 311 248 309 242 300 C238 293 233 284 228 278 Z"
          fill="url(#nfm-scarf)"
          stroke="#1E2B24"
          strokeOpacity="0.3"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M117 246 C142 266 218 266 243 246 C250 252 251 264 245 272 C218 292 142 292 115 272 C109 264 110 252 117 246 Z"
          fill="url(#nfm-scarf)"
          stroke="#1E2B24"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M126 268 C152 283 208 283 234 268"
          stroke="#1E2B24"
          strokeOpacity="0.2"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M127 273 C153 288 207 288 233 273"
          stroke="#FCFAF5"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="228"
          y="258"
          width="26"
          height="22"
          rx="11"
          transform="rotate(-14 241 269)"
          fill="url(#nfm-scarf)"
          stroke="#1E2B24"
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <path
          d="M234 265 C238 268 244 268 248 264"
          stroke="#1E2B24"
          strokeOpacity="0.2"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Head */}
        <rect
          x="68"
          y="74"
          width="224"
          height="186"
          rx="88"
          fill="url(#nfm-head)"
          stroke="#1E2B24"
          strokeOpacity="0.34"
          strokeWidth="2.4"
        />

        {/* Visor */}
        <rect
          x="98"
          y="128"
          width="164"
          height="94"
          rx="47"
          fill="url(#nfm-visor)"
          stroke="#0D1511"
          strokeWidth="3"
        />
        <rect
          x="101.5"
          y="131.5"
          width="157"
          height="87"
          rx="43.5"
          stroke="#D6D9CE"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <g clipPath="url(#nfm-visor-clip)">
          <path
            d="M120 146 C138 134 158 132 178 135"
            stroke="#EFE9DD"
            strokeOpacity="0.15"
            strokeWidth="7"
            strokeLinecap="round"
            filter="url(#nfm-blur)"
          />
          <ellipse
            cx="122"
            cy="201"
            rx="11"
            ry="5"
            fill="#D6D9CE"
            fillOpacity="0.17"
            filter="url(#nfm-blur)"
          />
          <ellipse
            cx="238"
            cy="201"
            rx="11"
            ry="5"
            fill="#D6D9CE"
            fillOpacity="0.17"
            filter="url(#nfm-blur)"
          />
        </g>

        {/* Worried brows */}
        <path
          d="M126 151 C134 147 146 144 158 144"
          stroke="#D6D9CE"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M202 144 C214 144 226 147 234 151"
          stroke="#D6D9CE"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Eyes, glancing toward the 4 */}
        <g className="nf-eye">
          <ellipse cx="146" cy="174" rx="20" ry="22.5" fill="url(#nfm-eye)" />
          <circle cx="151" cy="175" r="9.5" fill="#1E2B24" />
          <circle cx="148" cy="171.5" r="3" fill="#FCFAF5" />
          <circle cx="154.5" cy="179" r="1.5" fill="#D6D9CE" fillOpacity="0.85" />
        </g>
        <g className="nf-eye">
          <ellipse cx="214" cy="174" rx="20" ry="22.5" fill="url(#nfm-eye)" />
          <circle cx="219" cy="175" r="9.5" fill="#1E2B24" />
          <circle cx="216" cy="171.5" r="3" fill="#FCFAF5" />
          <circle cx="222.5" cy="179" r="1.5" fill="#D6D9CE" fillOpacity="0.85" />
        </g>

        {/* Little frown */}
        <path
          d="M170 207 C175 201.5 185 201.5 190 207"
          stroke="#D6D9CE"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* Aviator cap: ear flaps, dome, seams, button */}
        <use href="#nfm-flap-shape" />
        <use href="#nfm-flap-shape" transform="translate(360 0) scale(-1 1)" />
        <path
          d="M66 124 C60 76 106 40 180 40 C254 40 300 76 294 124 C292 133 282 134 272 130 C252 121 226 117 180 117 C134 117 108 121 88 130 C78 134 68 133 66 124 Z"
          fill="url(#nfm-cap)"
          stroke="#1E2B24"
          strokeOpacity="0.36"
          strokeWidth="2.4"
        />
        <path
          d="M180 41 C150 48 122 74 106 116"
          stroke="#1E2B24"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
        <path
          d="M180 41 C210 48 238 74 254 116"
          stroke="#1E2B24"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
        <path
          d="M180 41 L180 117"
          stroke="#1E2B24"
          strokeOpacity="0.1"
          strokeWidth="2"
        />
        <path
          d="M105 72 C126 54 151 47 176 46"
          stroke="#FCFAF5"
          strokeOpacity="0.55"
          strokeWidth="7"
          strokeLinecap="round"
          filter="url(#nfm-blur)"
        />
        <circle
          cx="180"
          cy="41"
          r="7.5"
          fill="#E9EBE3"
          stroke="#1E2B24"
          strokeOpacity="0.3"
          strokeWidth="2"
        />
        <circle cx="178" cy="39" r="2.2" fill="#FCFAF5" fillOpacity="0.8" />

        {/* Goggle strap + buckles */}
        <path
          d="M72 99 C110 83 250 83 288 99"
          stroke="#1E2B24"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M72 96.5 C110 80.5 250 80.5 288 96.5"
          stroke="#3A4E41"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <rect
          x="79"
          y="87"
          width="14"
          height="18"
          rx="4"
          transform="rotate(-14 86 96)"
          fill="#EFE9DD"
          stroke="#1E2B24"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <rect
          x="267"
          y="87"
          width="14"
          height="18"
          rx="4"
          transform="rotate(14 274 96)"
          fill="#EFE9DD"
          stroke="#1E2B24"
          strokeOpacity="0.35"
          strokeWidth="2"
        />

        {/* Goggles */}
        <path
          d="M172 87 C176 80 184 80 188 87"
          stroke="#1E2B24"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <use href="#nfm-goggle-shape" />
        <use href="#nfm-goggle-shape" transform="translate(360 0) scale(-1 1)" />
        <path
          d="M172 87 C176 80 184 80 188 87"
          stroke="#EFE9DD"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
