import {
  ArrowDownIcon,
  CalendarDaysIcon,
  CheckIcon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import HostEventForm from "../../forms/HostEvent";

interface Service {
  title: string;
  description: string;
  icon: typeof TrophyIcon;
}

const SERVICES: Service[] = [
  {
    title: "Tournament Planning",
    description:
      "From registrations and pairings to scoring and prize giving, we manage every aspect of your golf event.",
    icon: TrophyIcon,
  },
  {
    title: "Partnerships",
    description:
      "We help secure sponsors, create brand activations, and maximise value for your partners.",
    icon: UserGroupIcon,
  },
  {
    title: "Event Experience",
    description:
      "Hospitality, entertainment, photography, branding, and player experience, all under one roof.",
    icon: CalendarDaysIcon,
  },
];

const WHY_GOLF_N_VIBES = [
  "Professional Tournament Management",
  "Sponsorship Strategy & Activation",
  "Corporate & Charity Golf Days",
  "Seamless Player Registration",
  "Memorable Guest Experiences",
];

export default function HostEvent() {
  return (
    <section
      id="host-event"
      aria-labelledby="host-event-heading"
      className="relative m-2 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 p-5 shadow-xl sm:m-4 sm:rounded-4xl sm:p-8 lg:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#bd982e]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="bg-[#1f2937] p-2 rounded-lg items-center justify-center" >
            <span className="text-[10px] text-center font-semibold uppercase tracking-[0.25em] text-white text-xs">
              Bespoke Corporate &amp; Private Hostings
            </span>
            </div>
            <h2
              id="host-event-heading"
              className="text-2xl font-bold leading-tight tracking-tight text-black sm:text-3xl lg:text-4xl"
            >
              Need Help Organising Your Next Golf Tournament?
            </h2>
            <div className="h-0.5 w-12 bg-[#D4AF37]" />
            <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
              Whether you&rsquo;re planning a corporate golf day, charity
              tournament, club championship or private golf event, Golf N
              Vibes will manage every detail from concept to prize giving, so
              you can enjoy the day while we do the work.
            </p>
            <a
              href="#host-event-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a4d30] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-[#083d26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a4d30] focus-visible:ring-offset-2 lg:hidden"
            >
              Request a Proposal
              <ArrowDownIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="space-y-3">
            {SERVICES.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0a4d30] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-black">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Why Golf N Vibes
            </h3>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {WHY_GOLF_N_VIBES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-xs text-zinc-800 shadow-sm ring-1 ring-black/5 sm:text-sm sm:last:odd:col-span-2"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0a4d30]/10 text-[#0a4d30]">
                    <CheckIcon
                      className="h-3.5 w-3.5 stroke-3"
                      aria-hidden="true"
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          id="host-event-form"
          className="scroll-mt-24 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-black/5 sm:p-8"
        >
          <HostEventForm />
        </div>
      </div>
    </section>
  );
}