import { asset } from "@/lib/utils";
/** The animated grain overlay. Full-bleed; it was never position-dependent. */
export function RisoTexture() {
  return (
    <div
      aria-hidden
      className="riso-animated pointer-events-none absolute inset-[-10%] z-10"
      style={{
        backgroundImage: `url('${asset("/images/riso-texture.jpg")}')`,
        backgroundSize: "336px 449px",
        mixBlendMode: "soft-light",
        opacity: 0.25,
      }}
    />
  );
}
