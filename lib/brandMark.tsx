/** Satori-safe (div-based) version of the logo mark for generated images. */
const H = [21, 21, 15, 16, 17, 20, 24, 27, 30, 32, 33, 33, 33, 32, 28, 23, 19, 17, 16, 16, 15, 15, 14, 13, 12, 10, 8, 6];
export function BrandMark({ scale = 1 }: { scale?: number }) {
  const bar = 3.8 * scale, gap = 1.8 * scale, base = 40 * scale;
  const wheel = (i: number) => (
    <div key={i} style={{ position: "absolute", left: (i * (bar + gap)) + bar / 2 - 8 * scale, top: base - 8 * scale, width: 16 * scale, height: 16 * scale, borderRadius: 999, background: "#0f0b18", border: `${3 * scale}px solid #ffc629`, display: "flex" }} />
  );
  return (
    <div style={{ display: "flex", position: "relative", height: 52 * scale, width: H.length * (bar + gap) }}>
      {H.map((h, i) => (
        <div key={i} style={{ position: "absolute", left: i * (bar + gap), top: base - h * 1.2 * scale, width: bar, height: h * 1.2 * scale, borderRadius: bar / 2, background: i === H.length - 1 ? "#ffc629" : "#8a4dff", display: "flex" }} />
      ))}
      {wheel(5)}{wheel(22)}
    </div>
  );
}
