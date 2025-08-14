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
        <Image src={card.image} alt={card.title} width={400} height={200} className="object-cover w-full h-48" />
      )}
      <CardHeader>
        <CardTitle>{card.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{card.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm">Saiba Mais</Button>
      </CardFooter>
    </SDCCard>
  )
}