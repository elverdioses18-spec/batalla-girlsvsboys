"use client";

type Props = {
  equipo: "girls" | "boys";
  estado: string;
  respirar?: boolean;
  glow?: boolean;
  pequeno?: boolean;
};

export default function Personaje({
  equipo,
  estado,
  respirar = true,
  glow = false,
  pequeno = false,
}: Props) {
  return (
    <img
      src={`/${equipo}/${estado}.png`}
      alt={equipo}
      draggable={false}
      className={`
        h-[270px]
        w-[270px]
        object-contain
        select-none
        pointer-events-none
        transition-all
        duration-200
        ${respirar ? "animate-respirar" : ""}
        ${glow ? "brillo-personaje" : ""}
        ${pequeno ? "scale-95" : ""}
      `}
    />
  );
}