import { useEffect } from "react";
import { LuArrowLeft } from "react-icons/lu";

export default function AccessibilityStatementPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#edf5f7] px-6 py-12 text-[#102b3d] lg:px-8">
      <article className="mx-auto max-w-4xl">
        <a
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#006b8f] hover:text-[#102b3d]"
        >
          <LuArrowLeft aria-hidden="true" size={16} />
          Back to home
        </a>

        <div className="rounded-3xl bg-white px-6 py-10 shadow-sm sm:px-10 lg:px-16 lg:py-14">
          <h1 className="text-4xl font-bold tracking-[-0.02em] text-[#102b3d] md:text-5xl">
            Accessibility Statement for Jupyter4NFDI
          </h1>

          <div className="mt-10 space-y-10 text-base leading-relaxed text-[#40586a]">
            <p>
              This accessibility statement applies to the digital service
              “Jupyter4NFDI” available at{" "}
              <a
                href="https://hub.nfdi-jupyter.de/hub/home"
                className="font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
              >
                https://hub.nfdi-jupyter.de/hub/home
              </a>{" "}
              as well as the homepage of the Jupyter4NFDI project at{" "}
              <a
                href="https://jupyter4nfdi.de"
                className="font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
              >
                https://jupyter4nfdi.de
              </a>
              .
            </p>

            <section aria-labelledby="commitment-to-accessibility">
              <h2
                id="commitment-to-accessibility"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Commitment to Accessibility
              </h2>
              <p>
                We are committed to ensuring digital accessibility for all
                users, including people with disabilities. We strive to
                continuously improve usability and accessibility in accordance
                with applicable legal requirements and best practices.
              </p>
            </section>

            <section aria-labelledby="development-status">
              <h2
                id="development-status"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Development Status
              </h2>
              <p>
                <strong className="font-semibold text-[#102b3d]">
                  Jupyter4NFDI is currently in active development.
                </strong>{" "}
                We are actively working to ensure full accessibility and will
                continue to improve the service&apos;s accessibility as
                development progresses. At this time, some areas of the service
                may not yet be fully accessible.
              </p>
            </section>

            <section aria-labelledby="compliance-status">
              <h2
                id="compliance-status"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Compliance Status
              </h2>
              <p>
                This website is{" "}
                <strong className="font-semibold text-[#102b3d]">
                  partially compliant
                </strong>{" "}
                with the Web Content Accessibility Guidelines (WCAG) 2.1, Level
                AA, and conforms to the requirements of Directive (EU) 2016/2102
                as implemented by the German Accessibility Act (BGG) and
                Barrierefreie-Informationstechnik-Verordnung (BITV 2.0).
              </p>
            </section>

            <section aria-labelledby="preparation-of-this-accessibility-statement">
              <h2
                id="preparation-of-this-accessibility-statement"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Preparation of This Accessibility Statement
              </h2>
              <p>
                This statement was prepared on{" "}
                <strong className="font-semibold text-[#102b3d]">
                  01.01.2026
                </strong>
                .
              </p>
              <p>The assessment of accessibility was based on:</p>
              <ul className="list-disc pl-6">
                <li>A self-assessment by the service provider</li>
                <li>Automated testing tools</li>
              </ul>
              <p>
                The statement was last reviewed on{" "}
                <strong className="font-semibold text-[#102b3d]">
                  09.12.1999
                </strong>
                .
              </p>
            </section>

            <section aria-labelledby="known-accessibility-limitations">
              <h2
                id="known-accessibility-limitations"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Known Accessibility Limitations
              </h2>
              <p>We are aware of the following accessibility issues:</p>
              <ul className="list-disc pl-6">
                <li>
                  Some text may not have sufficient color contrast, making it
                  difficult for users with visual impairments to read.
                </li>
                <li>
                  Some images may lack descriptive alternative text, which can
                  hinder users who rely on screen readers.
                </li>
              </ul>
              <p>
                We are actively working on addressing these issues as part of
                our ongoing development.
              </p>
            </section>

            <section aria-labelledby="feedback-and-contact-information">
              <h2
                id="feedback-and-contact-information"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Feedback and Contact Information
              </h2>
              <p>
                If you notice any issues not listed here or require information
                in a different format, please contact us:
              </p>
              <address className="mt-5 not-italic sm:max-w-3xl">
                <p className="font-semibold text-[#102b3d]">
                  Contact for Accessibility Issues
                </p>
                <p>
                  <strong className="font-semibold text-[#102b3d]">
                    Alexander Faldix
                  </strong>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:a.faldix@fz-juelich.de"
                    className="rounded-sm bg-[#edf5f7] px-1.5 py-1 font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:bg-[#dfeef2] hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
                  >
                    a.faldix@fz-juelich.de
                  </a>
                </p>
                <p>
                  We aim to respond to accessibility feedback as quickly as
                  possible
                </p>
              </address>
            </section>

            <section aria-labelledby="enforcement-procedure">
              <h2
                id="enforcement-procedure"
                className="mb-3 text-2xl font-bold tracking-[-0.02em] text-[#102b3d]"
              >
                Enforcement Procedure
              </h2>
              <p>
                If a satisfactory conclusion cannot be reached with the operator
                of the website, you have the option of contacting the federal
                Arbitration Service for accessible information technology by
                email at{" "}
                <a
                  href="mailto:info@schlichtungsstelle-bgg.de"
                  className="font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
                >
                  info@schlichtungsstelle-bgg.de
                </a>
                . They will then try to determine the circumstances of the
                infraction and to remedy it by including all stakeholders.
              </p>
              <p>
                If you would like to request an arbitration procedure, please
                complete the application to initiate an arbitration procedure on
                the{" "}
                <a
                  href="https://www.behindertenbeauftragter.de/Languages/EN/english-node.html"
                  className="font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
                >
                  website of the Arbitration Service{" "}
                </a>{" "}
                according to Section 16 BGG and send it to{" "}
                <a
                  href="mailto:info@schlichtungsstelle-bgg.de"
                  className="font-semibold text-[#006b8f] underline decoration-[#9dbdc8] underline-offset-4 hover:text-[#102b3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b8f]"
                >
                  info@schlichtungsstelle-bgg.de
                </a>
                .
              </p>
              <p>
                Postal address of the Arbitration Service: Schlichtungsstelle
                nach dem Behindertengleichstellungsgesetz bei dem Beauftragten
                der Bundesregierung für die Belange von Menschen mit
                Behinderungen Mauerstraße 53 10117 Berlin, Germany
              </p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
