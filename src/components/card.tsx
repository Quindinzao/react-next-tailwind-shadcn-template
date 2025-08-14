"use client";

// External Libraries
import Image from "next/image";

// Components/UI
import { Button } from "@/components/ui/button";
import { 
  Card as SDCCard,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";

// Interfaces
import { CardProps } from "@/interfaces/CardProps";

export default function Card(card: CardProps) {
  return (
    <SDCCard key={card.index} className="hover:shadow-lg transition-shadow duration-200">
      {card.image && (
        <div className="relative w-full h-48">
          <Image
            src={card.image}
            alt={card.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 400px"
            priority={card.index === 0}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{card.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{card.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm" onClick={() => console.log('Secondary button was pressed!')}>
          Saiba Mais
        </Button>
      </CardFooter>
    </SDCCard>
  )
}