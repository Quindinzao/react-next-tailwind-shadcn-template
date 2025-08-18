import { TitleProps } from "@/interfaces/TitleProps";

export default function Title(props: TitleProps) { 
  return (
    <h2 className="text-4xl font-bold mb-4 text-center">{props.title}</h2>
  )
}