import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
    images: string[];
    title: string;
}

const variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? '100%' : '-100%',
        opacity: 0,
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        zIndex: 0,
        x: direction < 0 ? '100%' : '-100%',
        opacity: 0,
    }),
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
};

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, title }) => {
    const [[page, direction], setPage] = useState([0, 0]);

    // We use a modulo operator to wrap the index around, which is safer for negative numbers
    const imageIndex = ((page % images.length) + images.length) % images.length;

    const paginate = (newDirection: number) => {
        setPage([page + newDirection, newDirection]);
    };

    return (
        <div className="relative w-full aspect-video flex items-center justify-center bg-black/20 rounded-lg overflow-hidden shadow-2xl shadow-black/30">
            <AnimatePresence initial={false} custom={direction}>
                <motion.img
                    key={page}
                    src={images[imageIndex]}
                    alt={`${title} - view ${imageIndex + 1}`}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={1}
                    onDragEnd={(e, { offset, velocity }) => {
                        const swipe = swipePower(offset.x, velocity.x);
                        if (swipe < -swipeConfidenceThreshold) {
                            paginate(1);
                        } else if (swipe > swipeConfidenceThreshold) {
                            paginate(-1);
                        }
                    }}
                    className="absolute w-full h-full object-contain"
                />
            </AnimatePresence>
            
            <button
                onClick={() => paginate(-1)}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Previous image"
            >
                <ChevronLeft size={32} />
            </button>
            
            <button
                onClick={() => paginate(1)}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Next image"
            >
                <ChevronRight size={32} />
            </button>

            <div className="absolute bottom-4 flex gap-2 z-10">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            const newDirection = i > imageIndex ? 1 : -1;
                            setPage([i, newDirection]);
                        }}
                        className={`w-3 h-3 rounded-full transition-colors ${
                            i === imageIndex ? 'bg-amber-400' : 'bg-gray-500 hover:bg-gray-300'
                        }`}
                        aria-label={`Go to image ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;