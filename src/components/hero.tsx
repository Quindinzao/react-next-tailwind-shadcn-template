"use client";

// External Libraries
import { useRouter } from "next/router";
 
// Components
import Title from "./title";

// Components/UI
import { Button } from "@/components/ui/button";

export default function Hero() {
  const router = useRouter();
  return (
    <section className="text-center mb-12">
      <Title title="Bem-vindo ao Meu Template" />
      <p className="text-lg text-secondary mb-6">
        Explore os cards abaixo, interaja com os botões e veja o menu em ação.
      </p>
      <Button onClick={() => router.push('/showcase')}>Veja nossa vitrine!</Button>
    </section>
  )
}