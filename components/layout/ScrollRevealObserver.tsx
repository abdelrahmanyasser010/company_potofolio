"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("has-scroll-reveal");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".scroll-reveal"));
    if (!elements.length) return;

    const showAll = () => elements.forEach((element) => element.classList.add("is-visible"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showAll();
      return;
    }

    const observed = new WeakSet<HTMLElement>();
    const viewportBottom = window.innerHeight * 0.9;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 12% 0px", threshold: 0.01 }
    );

    const observeElement = (element: HTMLElement) => {
      if (element.classList.contains("is-visible")) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.top < viewportBottom && bounds.bottom > 0) {
        element.classList.add("is-visible");
        return;
      }
      if (observed.has(element)) return;
      observed.add(element);
      observer.observe(element);
    };

    const observeTree = (root: Node) => {
      if (!(root instanceof HTMLElement)) return;
      if (root.matches(".scroll-reveal")) observeElement(root);
      root.querySelectorAll<HTMLElement>(".scroll-reveal").forEach(observeElement);
    };

    elements.forEach(observeElement);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes") observeTree(record.target);
        record.addedNodes.forEach(observeTree);
      }
    });
    mutations.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
