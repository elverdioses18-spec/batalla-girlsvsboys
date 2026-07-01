type RayoCaida = {
  id: number;
  x: number;
  y: number;
  delay: number;
  tipo: number;
};

type Props = {
  rayos: RayoCaida[];
};

export default function RayosCaida({ rayos }: Props) {
  return (
    <>
      {rayos.map((r) => (
        <img
          key={r.id}
          src={`/effects/rayo-caida${r.tipo}.png`}
          className="absolute z-20 h-screen w-[130px] object-fill pointer-events-none animate-rayo-flash"
          style={{
            left: `${r.x}%`,
            top: `${r.y}px`,
          }}
        />
      ))}
    </>
  );
}