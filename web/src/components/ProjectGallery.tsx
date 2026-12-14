"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
    images: string[];
    title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [active, setActive] = useState(0);

    return (
        <figure className="space-y-3">
            <div className="relative aspect-video w-full overflow-hidden border border-ink bg-ink">
                <Image
                    src={images[active]}
                    alt={`Screenshot ${active + 1} of ${title}`}
                    fill
                    className="object-contain"
                    priority
                    unoptimized
                />
            </div>
            {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                    {images.map((image, index) => (
                        <button
                            key={image}
                            onClick={() => setActive(index)}
                            aria-label={`Show screenshot ${index + 1}`}
                            className={cn(
                                "relative aspect-video w-28 shrink-0 overflow-hidden border bg-ink transition",
                                active === index ? "border-signal outline outline-2 outline-signal" : "border-ink opacity-60 hover:opacity-100"
                            )}
                        >
                            <Image src={image} alt="" fill className="object-cover" unoptimized />
                        </button>
                    ))}
                </div>
            )}
            <figcaption className="font-mono text-xs text-ink-3">
                fig. {active + 1}/{images.length}
            </figcaption>
        </figure>
    );
}
