import { useState } from 'react'

interface Props {
    images: string[]
    alt: string
}

export default function ProductGallery({ images, alt }: Props) {
    const [active, setActive] = useState(0)

    return (
        <div>
            <div className="aspect-square overflow-hidden bg-ivory">
                <img src={images[active]} alt={alt} className="h-full w-full object-cover" />
            </div>

            {images.length > 1 && (
                <ul className="mt-3 flex gap-3">
                    {images.map((src, i) => (
                        <li key={`${src}-${i}`}>
                            <button
                                type="button"
                                onClick={() => setActive(i)}
                                aria-label={`${alt} ${i + 1}`}
                                aria-current={i === active}
                                className={`h-16 w-16 overflow-hidden border bg-ivory transition-colors duration-300 ${i === active ? 'border-accent' : 'border-brown/20 hover:border-brown/50'
                                    }`}
                            >
                                <img src={src} alt="" className="h-full w-full object-cover" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
