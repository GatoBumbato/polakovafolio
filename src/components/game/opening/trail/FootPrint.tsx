import type { Print } from './prints';

const TOE_WIDTH = 0.055;
const CLAW = { gap: 0.09, radius: 0.04 };

/** One foot's print: its pads, the heel a hind foot drags, and its toes with their claws. */
export function FootPrint({ foot, x, y, heading, ink }: Print) {
  return (
    <g
      transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${heading.toFixed(1)})`}
      opacity={ink.toFixed(2)}
    >
      {foot.pads.map(([along, across, radius]) => (
        <circle key={`${along} ${across}`} cx={along} cy={across} r={radius} />
      ))}
      {foot.heel && (
        <ellipse cx={foot.heel.along} cy={0} rx={foot.heel.length / 2} ry={foot.heel.width / 2} />
      )}
      {foot.toes.map(({ fan, from, length }) => (
        <g key={fan} transform={`rotate(${fan})`}>
          <ellipse cx={from + length / 2} cy={0} rx={length / 2} ry={TOE_WIDTH / 2} />
          <circle cx={from + length + CLAW.gap} cy={0} r={CLAW.radius} />
        </g>
      ))}
    </g>
  );
}
