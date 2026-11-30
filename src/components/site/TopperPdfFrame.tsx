"use client";

import { useEffect, useRef, useState } from "react";

export function TopperPdfFrame({ title, path }: { title: string; path: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Opening toppers PDF…");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let resizeTimer = 0;

    async function draw() {
      const target = hostRef.current;
      if (!target) return;
      setStatus("Opening toppers PDF…");
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const pdf = await pdfjs.getDocument({ url: path, withCredentials: false }).promise;
      if (cancelled) return;
      target.replaceChildren();
      const width = target.clientWidth || target.parentElement?.clientWidth || window.innerWidth - 32;
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;
        const unscaled = page.getViewport({ scale: 1 });
        const scale = Math.max(1, width / unscaled.width);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) continue;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);
        canvas.style.width = "100%";
        canvas.style.height = "auto";
        canvas.style.display = "block";
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        target.appendChild(canvas);
        await page.render({ canvas, canvasContext: context, viewport }).promise;
      }
      if (!cancelled) setStatus("");
    }

    draw().catch(() => {
      if (!cancelled) setStatus("The PDF could not be shown here. Use Open PDF.");
    });

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        draw().catch(() => undefined);
      }, 250);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [path]);

  return (
    <article className="overflow-hidden rounded-[1.6rem] bg-white text-plum shadow-card">
      <div ref={hostRef} className="w-full bg-white" />
      {status ? <p className="px-4 py-8 text-center text-sm text-slate-500">{status}</p> : null}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="font-semibold">{title}</p>
        <a className="btn-ghost" href={path} target="_blank" rel="noreferrer">
          Download PDF
        </a>
      </div>
    </article>
  );
}
