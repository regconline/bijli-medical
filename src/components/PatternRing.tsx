// Decorative ring of triangles, inspired by the circular African geometric border in the Bijli logo.
const palette = ["#a6c35f", "#4e755c", "#1c2230", "#7fa58b", "#6e8a33", "#3a433f"];

type Props = { size?: number; count?: number; className?: string; thickness?: number; muted?: boolean };

export default function PatternRing({ size = 600, count = 36, className = "", thickness = 0.13, muted = false }: Props) {
  const c = size / 2;
  const R = c - 2;
  const r = R * (1 - thickness);
  const step = (Math.PI * 2) / count;
  const pt = (rad: number, a: number) => `${(c + rad * Math.cos(a)).toFixed(2)},${(c + rad * Math.sin(a)).toFixed(2)}`;
  const shapes: { d: string; fill: string; inner: string }[] = [];
  for (let i = 0; i < count; i++) {
    const a0 = i * step - Math.PI / 2;
    const a1 = a0 + step;
    const am = a0 + step / 2;
    // outward-based triangle pointing inward
    const t1 = `M${pt(R, a0)} L${pt(R, a1)} L${pt(r, am)} Z`;
    // inward-based triangle pointing outward (between outer ones)
    const t2 = `M${pt(r, am)} L${pt(r, am + step)} L${pt(R, a1)} Z`;
    const ri = r + (R - r) * 0.62;
    const s = 0.22;
    const in1 = `M${pt(R - (R - r) * 0.12, am - step * s)} L${pt(R - (R - r) * 0.12, am + step * s)} L${pt(ri - (R - r) * 0.18, am)} Z`;
    const in2 = `M${pt(r + (R - r) * 0.12, a1 - step * s)} L${pt(r + (R - r) * 0.12, a1 + step * s)} L${pt(r + (R - r) * 0.6, a1)} Z`;
    shapes.push({ d: t1, fill: palette[i % palette.length], inner: in1 });
    shapes.push({ d: t2, fill: palette[(i + 3) % palette.length], inner: in2 });
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden="true" focusable="false">
      <g opacity={muted ? 0.18 : 1}>
        {shapes.map((s, i) => (
          <g key={i}>
            <path d={s.d} fill={s.fill} />
            <path d={s.inner} fill="#ffffff" opacity={0.9} />
          </g>
        ))}
      </g>
    </svg>
  );
}
