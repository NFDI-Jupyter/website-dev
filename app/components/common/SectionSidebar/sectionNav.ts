import { useEffect, useState } from "react";

export interface SectionNavigationItem {
  id: string;
  label: string;
}

export type SectionId = string;

export const EASE_STANDARD = [0.4, 0, 0.2, 1] as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Tracks which section currently sits under the "reading line" near the top of the viewport. */
export function useActiveSection(
  sections: readonly SectionNavigationItem[],
): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sections[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (sections.length === 0) return;

      const readingLine = Math.max(176, window.innerHeight * 0.28);
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      let next: SectionId = sections[0].id;
      if (atBottom) {
        next = sections[sections.length - 1].id;
      } else {
        for (const { id } of sections) {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          if (top !== undefined && top <= readingLine) next = id;
        }
      }

      setActiveId(next);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  return activeId;
}
