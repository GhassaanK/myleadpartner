/** Flowing contour lines, built once at render time. */
export function contourPaths() {
  const paths: string[] = [];
  const width = 1440;
  for (let i = 0; i < 16; i++) {
    const base = 40 + i * 52;
    const amp = 46 + (i % 5) * 14;
    const freq = 0.0042 + (i % 3) * 0.0007;
    const phase = i * 0.55;
    const pts: [number, number][] = [];
    for (let x = -80; x <= width + 80; x += 80) {
      const y = base + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.3 + phase * 1.7) * (amp * 0.35);
      pts.push([x, y]);
    }
    // Catmull-Rom to cubic Bezier for smooth curves
    let d = `M${pts[0][0]},${pts[0][1].toFixed(1)}`;
    for (let j = 0; j < pts.length - 1; j++) {
      const p0 = pts[j - 1] ?? pts[j];
      const p1 = pts[j];
      const p2 = pts[j + 1];
      const p3 = pts[j + 2] ?? p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1].toFixed(1)}`;
    }
    paths.push(d);
  }
  return paths;
}
