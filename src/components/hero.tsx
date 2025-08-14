// Components/UI
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="text-center mb-12">
      <h2 className="text-4xl font-bold mb-4">Bem-vindo ao Meu Template</h2>
      <p className="text-lg text-secondary mb-6">
        Explore os cards abaixo, interaja com os botões e veja o menu em ação.
      </p>
      <Button onClick={() => console.log('Button was clicked')}>Botão de Ação</Button>
    </section>
  )
}