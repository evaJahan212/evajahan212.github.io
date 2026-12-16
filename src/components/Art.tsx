export function Art({ index = 0 }: { index?: number }) {
  return (
    <svg
      className="art"
      viewBox="-282 -250 564 500"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {!index && (
        <g opacity=".45" strokeWidth=".8">
          <circle r="206" strokeDasharray="2 6" />
          <path d="M-240 0H240M0 -218V218" strokeDasharray="3 8" />
        </g>
      )}
      <g transform={`rotate(${[-34, 0, 24, -40, 65, 45][index]})`}>
        {Array.from({ length: 92 }, (_, i) => {
          const a = (i * Math.PI) / 46;
          const wave = Math.sin(a * (index + 2));
          const radius = index === 1 ? 115 : 142 + wave * 19;
          return (
            <ellipse
              key={i}
              transform={`rotate(${(i * 360) / 92}) translate(${radius} 0) rotate(${wave * 38})`}
              rx={57 + 16 * Math.cos(a * 3)}
              ry={index === 1 ? 120 : 95 + 32 * wave}
              strokeWidth=".85"
              opacity={0.55 + 0.4 * Math.cos(a)}
            />
          );
        })}
      </g>
      {!index && (
        <>
          {[
            [168, -152],
            [-187, 123],
            [213, 68],
          ].map(([x, y]) => (
            <path
              key={x}
              transform={`translate(${x} ${y})`}
              fill="currentColor"
              d="M0 -13 Q1 0 11 0 Q1 1 0 13 Q-1 1 -11 0 Q-1 -1 0 -13"
            />
          ))}
          <text
            y="14"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontWeight="600"
            fontSize="42"
            letterSpacing="-3"
          >
            EJ
          </text>
        </>
      )}
    </svg>
  );
}
