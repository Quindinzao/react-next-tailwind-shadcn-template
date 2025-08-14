// Components
import Card from "./card";

// Utils
import { cardsData } from "@/utils/mock/cardsData";

export default function CardsGroup() {
  return (
    <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {cardsData.map((card, index) => (
        <Card key={index} index={index} title={card.title} description={card.description} image={card.image}  />
      ))}
    </section>
  )
}