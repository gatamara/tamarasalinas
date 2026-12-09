import { Cat } from "@/components/Cat";
import { orbits } from "@/data/profile";

const radii = [26, 38, 50]; // % del contenedor
const durations = [30, 45, 65]; // segundos por vuelta

export function StackOrbit() {
  return (
    <section id="stack" className="py-24 md:py-32">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-pink">05 · Stack</p>
        <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          Todo gira en torno a <span className="text-gradient">TypeScript</span>
        </h2>
        <p className="mt-4 text-star/70">React y Vue comparten órbita: hablo los dos.</p>
      </div>

      <div className="relative mx-auto mt-12 aspect-square w-full max-w-[560px]" aria-hidden>
        {/* planeta gata */}
        <div className="absolute inset-[38%] grid place-items-center rounded-full bg-gradient-to-br from-violet/40 to-pink/30 shadow-[0_0_80px_rgb(167_139_250/0.45)]">
          <Cat className="w-[70%]" />
        </div>

        {orbits.map((ring, r) => (
          <div
            key={r}
            className="absolute animate-orbit rounded-full border border-line"
            style={
              {
                inset: `${50 - radii[r]}%`,
                "--orbit-duration": `${durations[r]}s`,
                animationDirection: r % 2 ? "reverse" : "normal",
              } as React.CSSProperties
            }
          >
            {ring.map((tech, i) => {
              const angle = (i / ring.length) * Math.PI * 2;
              return (
                <div
                  key={tech}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                >
                  <span
                    className="block animate-orbit whitespace-nowrap rounded-full border border-line bg-space/80 px-3 py-1 font-mono text-[11px] text-star/90 backdrop-blur sm:text-xs"
                    style={
                      {
                        "--orbit-duration": `${durations[r]}s`,
                        animationDirection: r % 2 ? "normal" : "reverse",
                      } as React.CSSProperties
                    }
                  >
                    {tech}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* versión accesible */}
      <ul className="sr-only">
        {orbits.flat().map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}
