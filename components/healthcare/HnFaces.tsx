import Image from "next/image";

/* Small round portraits for the drawn app views and the hero activity cards. The people are stock portraits and the names used with them are
   made up. */

const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=96&q=75`;

export const FACE = {
  priya: { src: U("1706943262459-3ef6ce03305c"), pos: "50% 46%" },
  anika: { src: U("1494790108377-be9c29b29330"), pos: "50% 34%" },
  vikram: { src: U("1718209881007-c0ecdfc00f9d"), pos: "50% 24%" },
  desk: { src: U("1573497019940-1c28c88b4f3e"), pos: "50% 34%" },
  doctor: { src: "/healthcare/stock/org-clinic-doctor.jpg", pos: "50% 8%" },
} as const;

export type Face = keyof typeof FACE;

export function Av({ who, size = 26 }: { who: Face; size?: number }) {
  const f = FACE[who];
  return (
    <span className="hv-av" style={{ position: "relative", flex: "none", display: "block", overflow: "hidden", borderRadius: "50%", background: "#F1F5F7", boxShadow: "0 0 0 2px #fff", width: size, height: size }}>
      <Image src={f.src} alt="" fill sizes={`${size}px`} style={{ objectFit: "cover", objectPosition: f.pos }} />
    </span>
  );
}
