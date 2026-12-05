"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./ZoomableShot.module.css";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

/**
 * A screenshot that opens full size in a modal dialog. The dialog closes with
 * its Close button, the Escape key, or a click outside the image, so it never
 * strands a reader the way a bare link to the image file does on a phone.
 */
export function ZoomableShot({ src, alt, width, height, className }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // A click on the backdrop lands on the dialog itself: close it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", onClick);
    return () => dialog.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <button type="button" className={`${styles.trigger} ${className ?? ""}`} onClick={open} aria-label={`${alt}. Open full size`}>
        <Image src={src} alt="" width={width} height={height} />
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={alt}
      >
        <div className={styles.bar}>
          <span>{alt}</span>
          <button type="button" className={styles.close} onClick={close} autoFocus>
            Close
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an already optimised file */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" className={styles.full} />
      </dialog>
    </>
  );
}
