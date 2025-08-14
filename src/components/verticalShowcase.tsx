// External libraries
import Image from "next/image";

// Components
import Title from "./title";
import ImageColumn from "./imageColumn";

// Utils
import { centerImages, leftImages, rightImages } from "@/utils/mock/images";

export default function VerticalShowcase() {
  return (
    <>
      <Title title="Vitrine Vertical" />
      <main className="grid grid-cols-3 h-screen p-0 m-0">
        <ImageColumn images={leftImages} direction="up" />

        <div className="flex flex-col items-center justify-start w-full pl-3 pr-3">
          {centerImages.map((image, index) => (
            <div key={index} className="relative w-full aspect-square mb-4">
              <Image
                src={image}
                alt={`Center Image ${index}`}
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>

        <ImageColumn images={rightImages} direction="up" />
      </main>
    </>
  )
}