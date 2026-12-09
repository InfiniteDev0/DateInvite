import Image from "next/image";
import { CloudShader } from "@/components/cloud-shader";
import { DateFlow } from "@/components/date-flow";

/* Milo's day sky, over the whole page: until the shader draws, Milo's day gradient stands in */
const SKY = "bg-[linear-gradient(180deg,#7fb6ea_0%,#a9cff3_32%,#d4e7f7_62%,#f6dfcb_88%,#fbe6d4_100%)]";

export default function Home() {
  return (
    <main className={`relative h-dvh w-full overflow-hidden ${SKY}`}>
      {/* white clouds drifting across a blue sky */}
      <CloudShader />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* the sun's warm light, round the sun */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_8%,rgba(255,206,140,0.6),rgba(255,226,180,0.22)_22%,transparent_48%)]" />
        {/* the sun (Milo's public/sun-small.png), where the shader's glow is, its halo faded out in an oval so
            its faint haze shows no box, and laid on the sky as light (screen) so it brightens what's under it */}
        <Image
          src="/sun-small.png"
          alt=""
          width={246}
          height={164}
          priority
          className="absolute top-[8%] left-[78%] h-auto w-[246px] max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen [mask-image:radial-gradient(ellipse_closest-side,black_45%,transparent)]"
        />
      </div>
      <DateFlow />
    </main>
  );
}
