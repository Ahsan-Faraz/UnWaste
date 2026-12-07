import { Clock, Hammer, Plug, Wallet } from "lucide-react";
import { H2, IconTile, Reveal, Section } from "../ui";

const tools = ["Google Ads", "Meta", "HubSpot", "GoHighLevel", "Looker Studio"];

const reasons = [
  {
    icon: Hammer,
    title: "We build, not just advise.",
    text: "Our engineers build custom AI agents and automations, not off-the-shelf templates.",
  },
  {
    icon: Plug,
    title: "Fits your stack.",
    text: "We work with the tools you already use: Google Ads, Meta, HubSpot, GoHighLevel, Looker Studio and more.",
    chips: true,
  },
  {
    icon: Clock,
    title: "Your hours, your time zone.",
    text: "Our team works full US Eastern business hours.",
  },
  {
    icon: Wallet,
    title: "Pay for results, not reports.",
    text: "The audit is free. You only invest when you want the fix built.",
  },
];

export function WhyUs() {
  return (
    <Section tone="soft" labelledBy="why-heading">
      <Reveal className="text-center">
        <H2 id="why-heading">Why agencies choose Unwaste</H2>
      </Reveal>

      <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
        {reasons.map((r, i) => (
          <Reveal
            as="li"
            key={r.title}
            delay={(i % 2) * 80}
            className="flex flex-col gap-4 rounded-[20px] border border-line bg-white p-6 shadow-soft sm:flex-row md:gap-5 md:p-7"
          >
            <IconTile icon={r.icon} />
            <div className="min-w-0">
              <h3 className="text-xl font-bold">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed md:text-base">{r.text}</p>
              {r.chips && (
                <ul aria-label="Tools we work with" className="mt-4 flex flex-wrap gap-2">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line bg-soft px-3 py-1 text-xs font-medium text-body"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
