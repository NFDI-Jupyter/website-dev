import { LuArrowUpRight } from "react-icons/lu";
import { data } from "@/data/learn";
import SectionSidebar from "@/components/common/SectionSidebar/SectionSidebar";
import { scrollToSection } from "@/hooks/SectionScroll";

const LEARN_SECTIONS = [
  { id: "paths", label: "Learning paths" },
  { id: "modules", label: "Learning modules" },
  { id: "trainers", label: "Trainers guide" },
] as const;

export default function LearnPage() {
  return (
    <>
      <SectionSidebar sections={LEARN_SECTIONS} />
      <main
        id="main-content"
        className="min-h-screen bg-[#f5f8fa] text-[#102b3d]"
      >
        <section
          id="hero"
          className="relative overflow-hidden bg-[#102b3d] px-6 pb-8 pt-24 text-white sm:pb-10 lg:px-8 lg:pt-28"
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-12 h-36 w-36 rounded-full border border-white/10"
          />
          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                Explore Jupyter4NFDI
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
                Find a learning path for your goals or browse hands-on modules
                about JupyterHub, notebooks, data, and reproducible research.
              </p>
              <nav aria-label="Learn page sections" className="mt-4 flex gap-5">
                <button
                  type="button"
                  onClick={() => scrollToSection("paths")}
                  className="cursor-pointer rounded-sm border-0 bg-transparent p-0 text-sm font-semibold text-[#b8e9f2] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Explore learning paths
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("modules")}
                  className="cursor-pointer rounded-sm border-0 bg-transparent p-0 text-sm font-semibold text-[#b8e9f2] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Browse modules
                </button>
              </nav>
            </div>
          </div>
        </section>

        <section
          id="paths"
          aria-labelledby="paths-heading"
          className="bg-[#e6f2f5] px-6 py-10 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 max-w-3xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#006b8f]">
                Suggested learning paths
              </p>
              <h2
                id="paths-heading"
                className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
              >
                Find a path for your goal
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#40586a] sm:text-base">
                The modules are independent, but the following sequences can
                help if you have a particular goal.
              </p>
            </div>

            <div className="divide-y divide-[#dce6eb] border-y border-[#dce6eb]">
              {data.paths.map((path) => (
                <article
                  key={path.title}
                  className="grid gap-6 py-7 md:grid-cols-[minmax(14rem,0.8fr)_2fr] md:gap-10"
                >
                  <h3 className="max-w-sm text-lg font-semibold leading-snug tracking-[-0.02em] text-[#102b3d]">
                    {path.title}
                  </h3>
                  <ol className="grid list-none gap-5 sm:grid-cols-3 sm:gap-6">
                    {path.steps.map((step) => (
                      <li
                        key={`${path.title}-${step.module.id}`}
                        className="border-t border-[#b8d5dc] pt-3"
                      >
                        <div>
                          <a
                            href={step.module.moduleHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-start gap-1 rounded-sm text-sm font-semibold leading-5 text-[#006b8f] underline decoration-[#b6c8d0] underline-offset-4 hover:text-[#102b3d] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006b8f]"
                          >
                            {step.module.title}
                            <LuArrowUpRight
                              aria-hidden="true"
                              className="mt-0.5 shrink-0"
                              size={14}
                            />
                            <span className="sr-only">
                              (opens in a new tab)
                            </span>
                          </a>
                          <p className="mt-1 text-sm leading-5 text-[#40586a]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-[#63b6c8] pl-4 text-sm leading-6 text-[#334d5e]">
              The suggested orders are guides, not prerequisites. Pick the
              modules most relevant to your work.
            </p>
          </div>
        </section>

        <section
          id="modules"
          aria-labelledby="modules-heading"
          className="bg-white px-6 py-12 sm:py-16 lg:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col gap-4 border-b border-[#dce6eb] pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#006b8f]">
                  The learning library
                </p>
                <h2
                  id="modules-heading"
                  className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
                >
                  Pick up a new skill
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#40586a]">
                Start anywhere. Each module includes a guided topic and links to
                practical materials.
              </p>
            </div>

            <div className="divide-y divide-[#dce6eb] border-y border-[#dce6eb]">
              {data.modules.map((module) => {
                const Icon = module.icon;

                return (
                  <article
                    key={module.title}
                    className="grid gap-4 py-6 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
                  >
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full ${module.accent}`}
                    >
                      <Icon aria-hidden="true" size={20} />
                    </span>

                    <div>
                      <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#102b3d] sm:text-xl">
                        <a
                          href={module.moduleHref}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-sm transition-colors hover:text-[#006b8f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006b8f]"
                        >
                          {module.title}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#40586a]">
                        {module.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:justify-end">
                      <a
                        href={module.moduleHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-[#006b8f] underline decoration-transparent underline-offset-4 transition-colors hover:text-[#102b3d] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006b8f]"
                      >
                        Open module
                        <LuArrowUpRight aria-hidden="true" size={16} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                      {module.repositoryHref && (
                        <a
                          href={module.repositoryHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-[#334d5e] underline decoration-[#b6c8d0] underline-offset-4 transition-colors hover:text-[#006b8f] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006b8f]"
                        >
                          Repository
                          <LuArrowUpRight aria-hidden="true" size={15} />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="trainers-heading"
          id="trainers"
          className="bg-[#f5f8fa] px-6 py-12 sm:py-16 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#006b8f]">
                For educators
              </p>
              <h2
                id="trainers-heading"
                className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
              >
                For trainers and workshop organisers
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#40586a] sm:text-base">
                {data.trainerSection.intro}
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-[#102b3d]">
                  {data.trainerSection.usageHeading}
                </h3>
                <ul className="relative ml-1 border-l-2 border-[#b8d5dc] pl-6">
                  {data.trainerSection.guidance.map((item) => (
                    <li key={item.title} className="relative pb-6 last:pb-0">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full border-2 border-[#006b8f] bg-[#f5f8fa]"
                      />
                      <h4 className="text-sm font-semibold text-[#102b3d]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-[#40586a]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-semibold text-[#102b3d]">
                  {data.trainerSection.workshopHeading}
                </h3>
                <dl className="divide-y divide-[#dce6eb] border-y border-[#dce6eb] md:hidden">
                  {data.trainerSection.agenda.map((item) => (
                    <div key={item.part} className="py-4">
                      <dt className="text-sm font-semibold text-[#102b3d]">
                        {item.part}
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-[#334d5e]">
                        {item.activity}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="hidden md:block">
                  <table className="w-full table-fixed border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Possible workshop structure: part and activity
                    </caption>
                    <thead className="bg-[#102b3d] text-white">
                      <tr>
                        <th
                          scope="col"
                          className="w-2/5 py-3 pl-4 pr-5 font-semibold"
                        >
                          Part
                        </th>
                        <th
                          scope="col"
                          className="w-3/5 py-3 pr-4 font-semibold"
                        >
                          Activity
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dce6eb] text-[#334d5e]">
                      {data.trainerSection.agenda.map((item) => (
                        <tr
                          key={item.part}
                          className="odd:bg-white even:bg-[#e6f2f5]"
                        >
                          <th
                            scope="row"
                            className="break-words py-3 pl-4 pr-5 align-top font-semibold text-[#102b3d]"
                          >
                            {item.part}
                          </th>
                          <td className="break-words py-3 pr-4 leading-5">
                            {item.activity}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
