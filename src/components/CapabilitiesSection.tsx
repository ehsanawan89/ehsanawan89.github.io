import { CAPABILITIES } from '../data/projects';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-b border-[#DCE2DE] bg-white py-16 md:py-20 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.04em] text-[#1E6B52]">
            Core Practice
          </p>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#111F1B] sm:text-4xl">
            Engineering &amp; Leadership Capabilities
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5A54] sm:text-base">
            Structured around long-term code health, reliable commercial storefronts, and calm cross-functional delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {CAPABILITIES.map((cap) => (
            <div key={cap.index} className="border-t border-[#111F1B]/15 pt-6">
              <p className="font-mono text-xs font-medium text-[#1E6B52]">{cap.index}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#111F1B]">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5A54]">{cap.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-[#E8ECEA] pt-4 text-xs text-[#283631]">
                {cap.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1E6B52]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
