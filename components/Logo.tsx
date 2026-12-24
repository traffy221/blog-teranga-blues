/** Une octave en miniature : 7 touches blanches (TÉRANGA), 5 noires (BLUES). */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 28" className={className} aria-hidden="true">
      <rect width="42" height="28" fill="#fcfcf8" />
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={i * 6 - 0.4} width="0.8" height="28" fill="#14503c" />
      ))}
      {[1, 2, 4, 5, 6].map((i) => (
        <rect key={i} x={i * 6 - 2} width="4" height="17" fill={i === 4 ? "#ff8f4f" : "#14503c"} />
      ))}
      <rect x="0.5" y="0.5" width="41" height="27" fill="none" stroke="#14503c" />
    </svg>
  );
}
