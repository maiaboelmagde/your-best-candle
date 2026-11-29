import { useEffect, useRef, useState } from "react";

const images: string[] = [
  "/images/candles/collection1.jpeg",
  "/images/candles/collection2.jpeg",
  "/images/candles/collection3.jpeg",
];

export default function ImageGallery() {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const scrollToImage = (index: number): void => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const image = gallery.children[index] as HTMLElement | undefined;

    // image?.scrollIntoView({      //JavaScript DOM API,make selected element scroll into view
    //   behavior: "smooth",
    //   block: "nearest",
    //   inline: "start",
    // });
    
    if (!image) return;

    gallery.scrollTo({
      left: image.offsetLeft - gallery.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      scrollToImage((activeIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  })

  return (
    <div className="relative mx-auto w-full">
      {/* Gallery */}
      <div
        ref={galleryRef}
        className="flex h-80 snap-x snap-mandatory overflow-x-auto scroll-smooth scrollbar-hide md:h-96"
      >
        {images.map((image, index) => (
          <div
            key={image}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <img
              src={image}
              alt={`Candle collection ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Decorative border */}
      <div className="pointer-events-none absolute inset-3 border border-gold" />

      {/* Previous button */}
      <button
        onClick={() =>
          scrollToImage(
            (activeIndex - 1 + images.length) % images.length
          )
        }
        aria-label="Previous image"
        className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-ivory/80 p-3 text-slate-800 shadow transition hover:bg-cream/80"
      >
        {'<'}
      </button>

      {/* Next button */}
      <button
        onClick={() =>
          scrollToImage((activeIndex + 1) % images.length)
        }
        aria-label="Next image"
        className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-ivory/80 p-3 text-slate-800 shadow transition hover:bg-cream/80"
      >
        {'>'}
      </button>

      {/* Pagination dots */}
      <div className="mt-5 flex justify-center gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToImage(index)}
            aria-label={`Go to image ${index + 1}`}
            className={`h-2 rounded-full transition-all ${activeIndex === index
              ? "w-7 bg-gold"
              : "w-2 bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}
