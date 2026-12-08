import { Heading } from "./Heading";
import { Photo } from "./Photo";
import type { PhotoName } from "@/content/photos";

type Props = {
  eyebrow?: string;
  title: string;
  subhead?: string;
  children?: React.ReactNode;
  /** Optional photo under the hero (content/photos.ts). Loads eagerly: it is above the fold. */
  photo?: PhotoName;
  /** Extra classes for the photo, e.g. an aspect crop for portrait shots */
  photoClassName?: string;
};

/** Top of every inner page: one h1, one sentence. Static (no reveal) so it paints instantly. */
export function PageHero({ eyebrow, title, subhead, children, photo, photoClassName }: Props) {
  return (
    <section className="pb-16 pt-20 md:pb-20 md:pt-28">
      <div className="container-page">
        <Heading as="h1" size="display" eyebrow={eyebrow} title={title} subhead={subhead} />
        {children && <div className="mt-10 flex flex-wrap justify-center gap-3">{children}</div>}
        {photo && <Photo name={photo} priority className={`mt-14 md:mt-20 ${photoClassName ?? ""}`} />}
      </div>
    </section>
  );
}
