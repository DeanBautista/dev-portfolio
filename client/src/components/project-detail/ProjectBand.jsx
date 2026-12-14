import ShotFrame from "./ShotFrame";
import Highlights from "./Highlights";

const bandTones = ["peach", "mint", "lav"];

// `images` are the screenshots after the hero one
export default function ProjectBand({ images, highlights }) {
  const count = images.length;

  return (
    <section aria-label="Highlights" className="border-y-3 border-ink bg-card py-16">
      <div className="mx-auto max-w-[1080px] px-(--pad)">
        {/* hero image only: highlights alone */}
        {count === 0 && <Highlights items={highlights} row />}

        {/* 2 images total: second image beside stacked highlights */}
        {count === 1 && (
          <div className="grid grid-cols-[1.1fr_.9fr] items-center gap-11 max-[900px]:grid-cols-1">
            <ShotFrame image={images[0]} tone="peach" />
            <Highlights items={highlights} />
          </div>
        )}

        {/* 3 images total: a pair, then highlights in a row */}
        {count === 2 && (
          <>
            <div className="mb-11 grid grid-cols-2 gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-8">
              {images.map((img, i) => (
                <ShotFrame key={img.label} image={img} tone={bandTones[i]} />
              ))}
            </div>
            <Highlights items={highlights} row />
          </>
        )}

        {/* 4+ images total: highlights, then a sideways-scrolling strip */}
        {count >= 3 && (
          <>
            <Highlights items={highlights} row />
            <div
                tabIndex={0}
                role="region"
                aria-label="More screenshots, scroll sideways"
                className="strip-scroll mt-11 flex snap-x snap-mandatory gap-7 overflow-x-auto pt-1 pr-3 pb-6 pl-1"
                >
                {images.map((img, i) => (
                    <ShotFrame
                    key={img.label}
                    image={img}
                    tone={bandTones[i % bandTones.length]}
                    className="shrink-0 basis-[calc((100%_-_32px)/2)] snap-start max-[900px]:basis-[85%]"
                    />
                ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}