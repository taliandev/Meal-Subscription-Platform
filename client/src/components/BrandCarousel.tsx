'use client'
import React, { useRef, useEffect } from "react";
import Image from 'next/image';

interface Brand {
  id: number;
  name: string;
  logo: string;
}

interface BrandCardProps {
  brand: Brand;
}

const BrandCard: React.FC<BrandCardProps> = ({ brand }) => (
  <div className="flex-shrink-0 w-36 sm:w-28 md:w-36 mx-4 flex flex-col items-center group transition-transform duration-300 hover:scale-105">
    <div className="w-28 sm:w-24 md:w-28 h-28 sm:h-24 md:h-28 bg-white rounded-full shadow flex items-center justify-center overflow-hidden p-2 transition-shadow duration-300 group-hover:shadow-lg group-hover:bg-gray-50">
      <Image
        src={brand.logo}
        alt={brand.name}
        width={96}
        height={96}
        className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
        loading="lazy"
      />
    </div>
    <p className="text-sm font-medium text-gray-700 mt-2 text-center group-hover:text-gray-900 transition-colors duration-300">
      {brand.name}
    </p>
  </div>
);

const BrandCarousel: React.FC = () => {
  const brands: Brand[] = [
    { id: 1, name: "Brand 1", logo: "https://t3.ftcdn.net/jpg/04/98/42/64/360_F_498426499_uCtXeEK9VwGDjNRYkVCoMZl1JfZth53n.jpg" },
    { id: 2, name: "Brand 2", logo: "https://static.vecteezy.com/system/resources/previews/018/791/246/non_2x/three-letter-cube-h-alphabet-letter-logo-icon-design-with-polygon-design-creative-template-for-company-and-business-vector.jpg" },
    { id: 3, name: "Brand 3", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-GVF.png?dxx" },
    { id: 4, name: "Brand 4", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-wdf.png?dxx" },
    { id: 5, name: "Brand 5", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-AEG.png?dxx" },
    { id: 6, name: "Brand 6", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-viji.png?dxx" },
    {id: 7, name: "Brand 7", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-ABG.png?dxx" },
    { id: 8, name: "Brand 8", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-ABG.png?dxx" },
    { id: 9, name: "Brand 9", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-ABG.png?dxx" },
    { id: 10, name: "Brand 10", logo: "https://s3-ap-southeast-1.amazonaws.com/tm-public-file/trusted-logo-ABG.png?dxx" },
  ];

  const carouselRef = useRef<HTMLDivElement>(null);
  const speed = 0.5; // px per frame

  // Duplicate 3 lần để smooth infinite
  const carouselBrands = [...brands, ...brands, ...brands];

  useEffect(() => {
    let x = 0;
    let reqId: number;

    const step = () => {
      if (carouselRef.current) {
        x += speed;
        const setWidth = carouselRef.current.scrollWidth / 3; // 1 set
        if (x >= setWidth) x = 0;
        carouselRef.current.style.transform = `translateX(-${x}px)`;
      }
      reqId = requestAnimationFrame(step);
    };

    reqId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(reqId);
  }, [speed]);

  return (
    <div className="relative w-full overflow-hidden py-12 bg-green-200">
      {/* Gradient overlay fade edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/50 to-transparent pointer-events-none" />

      <div
        ref={carouselRef}
        className="flex whitespace-nowrap will-change-transform"
      >
        {carouselBrands.map((brand, idx) => (
          <BrandCard key={idx} brand={brand} />
        ))}
      </div>
    </div>
  );
};

export default BrandCarousel;
