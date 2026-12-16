"use client";
import { useRef } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import type { Project } from "@/data";
import { Art } from "./Art";

export default function ProjectPreview({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (!project.preview)
    return (
      <>
        <Art index={index + 1} />
        <figcaption>Concept illustration</figcaption>
      </>
    );
  const [file, label, alt] = project.preview;
  const src = "/projects/" + file + ".png";
  return (
    <>
      <button
        type="button"
        aria-label={"Enlarge " + project.title + " preview"}
        className="preview"
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} alt={alt} fill sizes="(max-width:700px) 90vw, 45vw" />
        <Expand />
      </button>
      <figcaption>{label}</figcaption>
      <dialog
        className="viewer"
        ref={dialog}
        aria-label={project.title + " preview"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <strong>{project.title}</strong>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close preview"
          >
            <X />
          </button>
        </div>
        <div className="full-image">
          <Image src={src} alt={alt} fill sizes="95vw" />
        </div>
        <small>{label}</small>
      </dialog>
    </>
  );
}
