import { useId } from "react";
/** Original garden illustrations. Every pigment comes from the storybook design tokens. */
export function Flower({ className = "", kind = 0 }: { className?: string; kind?: number }) {
  return (
    <svg
      width="100"
      height="110"
      className={`flower-art ${className}`}
      viewBox="0 0 100 110"
      fill="none"
      aria-hidden="true"
    >
      <path d="M50 56Q54 81 47 104" className="art-stem" strokeWidth="3" />
      <path d="M51 84Q27 87 29 65Q48 66 51 84M50 93Q70 91 74 72Q54 74 50 93" className="art-leaf" />
      {Array.from({ length: kind % 2 ? 8 : 6 }, (_, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="29"
          rx={kind % 2 ? 11 : 16}
          ry="22"
          transform={`rotate(${i * (kind % 2 ? 45 : 60)} 50 47)`}
          className={
            kind % 3 === 0 ? "art-petal" : kind % 3 === 1 ? "art-petal-light" : "art-petal-deep"
          }
        />
      ))}
      <circle cx="50" cy="47" r="12" className="art-gold" />
      <circle cx="47" cy="44" r="4" className="art-cream" />
    </svg>
  );
}
export function Butterfly({ className = "" }: { className?: string }) {
  return (
    <svg
      width="80"
      height="65"
      className={`butterfly-art ${className}`}
      viewBox="0 0 80 65"
      aria-hidden="true"
    >
      <path
        d="M40 33C13-5 1 14 17 35C-5 45 18 70 39 40C60 68 86 48 62 34C85 4 58-5 40 33Z"
        className="art-petal"
      />
      <path
        d="M39 25L40 47M39 29L30 17M41 29L49 18"
        className="art-stem"
        fill="none"
        strokeWidth="2"
      />
      <path
        d="M34 31Q9 5 22 28M48 30Q70 8 59 29"
        className="art-petal-light"
        fill="none"
        strokeWidth="3"
      />
    </svg>
  );
}
function RoseBush({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-60 25Q-83-24-51-35Q-66-62-32-65Q-23-96 7-68Q37-82 48-53Q84-44 60 0Z"
        className="art-leaf"
      />
      <ellipse cy="-8" rx="65" ry="39" className="art-leaf" />
      {[
        [-42, -23],
        [-18, -49],
        [16, -41],
        [43, -11],
        [-6, -4],
      ].map(([px, py], i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <circle r="12" className="art-petal" />
          <path
            d="M-8 0C-5-12 12-10 8 2C7 12-8 7-5-1C-3-6 4-5 4 0"
            fill="none"
            className="art-rose-line"
            strokeWidth="2"
          />
        </g>
      ))}
    </g>
  );
}
export function DestinationArt({
  chapter,
  className = "",
}: {
  chapter: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`destination-art ${className}`} viewBox="0 0 240 180" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop className="stop-cream" />
          <stop offset="1" className="stop-blush" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="158" rx="102" ry="12" className="art-ground" />
      {chapter === 1 && (
        <>
          <path
            d="M65 149V75C65 2 174 2 174 75V149"
            className="art-arch-shadow"
            fill="none"
            strokeWidth="18"
          />
          <path
            d="M65 149V75C65 2 174 2 174 75V149"
            className="art-cream-line"
            fill="none"
            strokeWidth="12"
          />
          <path
            d="M77 150V76C77 20 162 20 162 76V150M65 89H77M65 120H77M162 89H174M162 120H174"
            fill="none"
            className="art-gold-line"
            strokeWidth="2"
          />
          <path d="M86 160Q119 117 155 160" className="art-path" />
          <RoseBush x={57} y={139} scale={0.47} />
          <RoseBush x={182} y={141} scale={0.5} />
          {[
            [72, 52],
            [90, 30],
            [121, 23],
            [150, 31],
            [167, 52],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-13 2Q-21-13-6-13L14-5L7 11Z" className="art-leaf" />
              <circle r="10" className="art-petal" />
              <path
                d="M-6 1Q-1-10 6-1Q5 8-3 4Q-8 0 0-3"
                className="art-rose-line"
                fill="none"
                strokeWidth="2"
              />
            </g>
          ))}
        </>
      )}
      {chapter === 2 && (
        <>
          <path
            d="M43 143Q40 109 55 98M185 144Q196 107 180 89"
            fill="none"
            className="art-stem"
            strokeWidth="3"
          />
          <RoseBush x={72} y={137} scale={0.8} />
          <RoseBush x={172} y={140} scale={0.7} />
          <path
            d="M98 153V76Q98 64 110 64H136Q147 64 147 76V153Z"
            fill={`url(#${id})`}
            className="art-gold-line"
            strokeWidth="2"
          />
          <path
            d="M98 90H147M106 76H139M114 108Q125 90 137 108V135H114Z"
            fill="none"
            className="art-gold-line"
            strokeWidth="2"
          />
          <circle cx="139" cy="145" r="3" className="art-gold" />
          <g transform="translate(52 55) scale(.4)">
            <Butterfly />
          </g>
          <circle cx="161" cy="68" r="3" className="art-gold" />
        </>
      )}
      {chapter === 3 && (
        <>
          <g transform="rotate(-9 120 105)">
            <rect x="52" y="43" width="137" height="115" rx="5" className="art-book-shadow" />
            <rect x="45" y="35" width="137" height="115" rx="5" className="art-petal" />
            <path d="M59 36V150" className="art-rose-line" strokeWidth="3" />
            <rect x="78" y="56" width="76" height="63" className="art-cream" />
            <path
              d="M82 58L151 117M152 58L80 117"
              className="art-gold-line"
              strokeWidth=".7"
              opacity=".4"
            />
            <g transform="translate(99 58) scale(.38)">
              <Flower />
            </g>
            <path d="M98 130H149M108 136H139" className="art-rose-line" strokeWidth="2" />
            <path d="M167 35V155L177 144L184 154V35" className="art-ribbon" />
          </g>
          <RoseBush x={53} y={151} scale={0.35} />
        </>
      )}
      {chapter === 4 && (
        <>
          <path d="M46 37Q120 77 195 37" className="art-gold-line" fill="none" strokeWidth="2" />
          {[60, 86, 112, 138, 164, 188].map((x, i) => (
            <path
              key={x}
              d={`M${x - 7} ${43 + (i < 3 ? i * 4 : (5 - i) * 4)}l14 2-8 17Z`}
              className={i % 2 ? "art-petal" : "art-gold"}
            />
          ))}
          <path d="M41 145H200L194 157H46Z" className="art-gold" />
          <path d="M62 156L54 173M180 156L188 173" className="art-gold-line" strokeWidth="4" />
          <rect x="75" y="103" width="95" height="40" rx="6" className="art-petal" />
          <rect x="85" y="83" width="76" height="29" rx="5" className="art-cream" />
          <path
            d="M85 91Q95 105 105 92Q115 105 125 92Q135 105 145 92Q153 101 161 91"
            className="art-petal-light"
            fill="none"
            strokeWidth="6"
          />
          {[104, 124, 144].map((x) => (
            <g key={x}>
              <path d={`M${x} 82V64`} className="art-gold-line" strokeWidth="4" />
              <path d={`M${x} 61q-8-6 0-15q8 9 0 15`} className="art-gold" />
            </g>
          ))}
          <RoseBush x={51} y={148} scale={0.35} />
          <RoseBush x={190} y={146} scale={0.3} />
        </>
      )}
      {chapter === 5 && (
        <>
          <path
            d="M65 83H175V153H65Z"
            fill={`url(#${id})`}
            className="art-gold-line"
            strokeWidth="1.5"
          />
          <path d="M46 85L119 27L194 85Z" className="art-roof" />
          <path
            d="M55 83L119 35L184 83M161 57V32H174V66"
            fill="none"
            className="art-rose-line"
            strokeWidth="4"
          />
          <path d="M111 151V112Q111 101 121 101Q132 101 132 112V151" className="art-petal" />
          {[78, 144].map((x) => (
            <g key={x}>
              <rect x={x} y="97" width="20" height="25" rx="2" className="art-window" />
              <path
                d={`M${x + 10} 97V122M${x} 109H${x + 20}`}
                className="art-cream-line"
                strokeWidth="2"
              />
            </g>
          ))}
          <circle cx="126" cy="128" r="2" className="art-gold" />
          <RoseBush x={57} y={151} scale={0.45} />
          <RoseBush x={182} y={146} scale={0.55} />
          <path d="M112 155L90 174H158L132 155" className="art-path" />
        </>
      )}
      {chapter === 6 && (
        <>
          <path
            d="M91 144V96M151 144V96M85 106H159M80 120H164"
            className="art-gold-line"
            strokeWidth="5"
          />
          <path d="M87 99Q122 117 156 99L161 125H82Z" className="art-cream" />
          <RoseBush x={57} y={119} scale={0.7} />
          <RoseBush x={183} y={119} scale={0.75} />
          <RoseBush x={109} y={56} scale={0.45} />
          <path d="M119 144Q117 118 114 99M128 146L139 107" className="art-stem" strokeWidth="2" />
          <circle cx="114" cy="98" r="11" className="art-petal" />
          <circle cx="137" cy="107" r="9" className="art-petal-deep" />
          <path d="M98 156H145L137 167H104Z" className="art-gold" />
          <path d="M24 52L27 44L30 52L38 55L30 58L27 66L24 58L16 55Z" className="art-gold" />
        </>
      )}
    </svg>
  );
}
export function GardenBackdrop({ mobile = false }: { mobile?: boolean }) {
  const width = mobile ? 400 : 1200,
    height = mobile ? 1390 : 620;
  const path = mobile
    ? "M210 90C360 110 350 260 210 330S20 440 166 550S375 700 231 790S31 943 165 1020S310 1120 211 1285"
    : "M190 350C240 460 452 481 478 325S611 61 791 190S1090 228 1010 410S783 541 641 438S408 548 445 558";
  return (
    <svg
      className={mobile ? "garden-background garden-mobile" : "garden-background garden-desktop"}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <filter id={mobile ? "wash-m" : "wash-d"}>
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <pattern
          id={mobile ? "stones-m" : "stones-d"}
          width="25"
          height="18"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(20)"
        >
          <rect x="2" y="2" width="20" height="12" rx="5" className="art-stone" />
        </pattern>
      </defs>
      <path
        d={path}
        className="art-meadow-line"
        fill="none"
        strokeWidth={mobile ? 130 : 180}
        filter={`url(#${mobile ? "wash-m" : "wash-d"})`}
      />
      <path d={path} className="art-path-edge" fill="none" strokeWidth="42" />
      <path d={path} className="art-path-line" fill="none" strokeWidth="36" />
      <path
        d={path}
        stroke={`url(#${mobile ? "stones-m" : "stones-d"})`}
        fill="none"
        strokeWidth="31"
      />
      {Array.from({ length: mobile ? 29 : 40 }, (_, i) => {
        const x = mobile ? (i % 2 ? 345 : 40) + (i % 3) * 5 : 40 + ((i * 173) % 1130);
        const y = mobile ? 30 + i * 46 : 15 + ((i * 97) % 560);
        if (
          !mobile &&
          [
            [192, 405],
            [468, 235],
            [780, 270],
            [1020, 465],
            [648, 565],
            [324, 580],
          ].some(([cx, cy]) => Math.abs(x - (cx ?? 0)) < 120 && Math.abs(y - (cy ?? 0)) < 50)
        )
          return null;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.23 + (i % 3) * 0.08})`}>
            <RoseBush />
            <path d="M-44 26Q-37 4-45-9M27 25Q31 3 46-2" className="art-stem" strokeWidth="3" />
            <circle cx="-43" cy="-12" r="9" className="art-petal-light" />
            <circle cx="46" cy="-3" r="7" className="art-cream" />
          </g>
        );
      })}
      {(mobile
        ? [
            [77, 220],
            [303, 580],
            [66, 893],
            [308, 1150],
          ]
        : [
            [311, 175],
            [582, 183],
            [931, 73],
            [711, 504],
            [106, 453],
          ]
      ).map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(.35) rotate(${i % 2 ? -20 : 18})`}>
          <Butterfly />
        </g>
      ))}
      {!mobile && (
        <>
          <path
            d="M26 334Q55 302 93 330M1100 483Q1138 446 1179 481"
            className="art-gold-line"
            fill="none"
            strokeWidth="1"
          />
          <g transform="translate(1040 112)">
            <path d="M-17 28H17L11 57H-11Z" className="art-cream" />
            <path d="M-26 22Q0-1 26 22L17 29H-17Z" className="art-gold" />
            <path d="M0 6V-15" className="art-gold-line" strokeWidth="2" />
          </g>
        </>
      )}
    </svg>
  );
}
