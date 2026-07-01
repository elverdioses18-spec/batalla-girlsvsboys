type Equipo = "girls" | "boys";

type Proyectil = {
  id: number;
  equipo: Equipo;
  index: number;
};

type Props = {
  proyectiles: Proyectil[];
};

export default function Proyectiles({ proyectiles }: Props) {
  return (
    <>
      {proyectiles.map((p) => {
        const esGirls = p.equipo === "girls";

        return (
          <img
            key={p.id}
            src={esGirls ? "/effects/varita.png" : "/effects/rayo.png"}
            className={`
              absolute z-30 h-16 w-16 object-contain
              ${esGirls ? "animate-energia-girls" : "animate-energia-boys"}
            `}
            style={{
                left: esGirls ? "-80px" : "calc(100% + 80px)",
                top: `${250 + (p.index % 3) * 22}px`,
                animationDelay: `${p.index * 220}ms`,
              }}
          />
        );
      })}
    </>
  );
}