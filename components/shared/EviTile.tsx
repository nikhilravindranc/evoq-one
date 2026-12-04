/* EVI as the EVOQ AI symbol in a violet-ringed tile. One place for every section that shows EVI at a larger size.
   `pose` is kept so older callers still compile; it is ignored, EVI has no character. */
export function EviTile({ className, style }: { pose?: "idle" | "mirror" | "working" | "done"; className?: string; style?: React.CSSProperties }) {
  return (
    <span
      className={className}
      style={{
        display: "block",
        aspectRatio: "1 / 1",
        borderRadius: "26%",
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 0 0 2.5px #8F7BFF, 0 0 0 6px rgba(255,255,255,0.35), 0 18px 30px -12px rgba(60,50,200,0.45)",
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ai/evi-symbol.png" alt="EVI" width={512} height={512} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "16%", display: "block" }} />
    </span>
  );
}
