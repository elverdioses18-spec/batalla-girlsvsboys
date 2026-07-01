"use client";

import { useRef, useState } from "react";
import Personaje from "./Personaje";
import Marcador from "./Marcador";
import Proyectiles from "./Proyectiles";
import RayosCaida from "./RayosCaida";

type Equipo = "girls" | "boys";
type TipoAccion = "empuje" | "puno" | "patada";

type Proyectil = {
  id: number;
  equipo: Equipo;
  index: number;
};

export default function Arena() {
  const [estadoGirls, setEstadoGirls] = useState("normal");
  const [estadoBoys, setEstadoBoys] = useState("normal");
  const [glowGirls, setGlowGirls] = useState(false);
  const [glowBoys, setGlowBoys] = useState(false);
  const [proyectiles, setProyectiles] = useState<Proyectil[]>([]);
  const [rayosCaida, setRayosCaida] = useState<
  {
    id: number;
    x: number;
    y: number;
    delay: number;
    tipo: number;
  }[]
>([]);
  const [contadorGirls, setContadorGirls] = useState(0);
const [contadorBoys, setContadorBoys] = useState(0);
const [empuje, setEmpuje] = useState(0);
const [scoreGirls, setScoreGirls] = useState(0);
const [scoreBoys, setScoreBoys] = useState(0);
const [ganador, setGanador] = useState<Equipo | null>(null);
const ganadorRef = useRef(false);

  function reproducirAudio(equipoAtacado: Equipo) {
    const audio = new Audio(
      equipoAtacado === "girls" ? "/audio/girls.mp3" : "/audio/boys.mp3"
    );
    audio.volume = 0.8;
    audio.play().catch(() => {});
  }
  function reproducirVictoria() {
    const audio = new Audio("/effects/victoria.mp3");
    audio.volume = 0.9;
    audio.play().catch(() => {});
  }
  function moverLinea(equipo: Equipo) {
    if (ganadorRef.current) return;
  
    setEmpuje((prev) => {
      const nuevo = equipo === "girls" ? prev + 1 : prev - 1;
  
      if (nuevo >= 80 && !ganadorRef.current) {
        setGanador("girls");
        ganadorRef.current = true;
        setScoreGirls((s) => s + 1);
        reproducirVictoria();
      
        setEstadoGirls("celebrando");
        setEstadoBoys("sorprendida");
      
        setTimeout(() => {
          setEmpuje(0);
          setGanador(null);
          ganadorRef.current = false;
          setEstadoGirls("normal");
          setEstadoBoys("normal");
      
          }, 3200);
      
        return 80;
      }
      
      if (nuevo <= -80 && !ganadorRef.current) {
        setGanador("boys");
        ganadorRef.current = true;
        setScoreBoys((s) => s + 1);
        reproducirVictoria();
      
        setEstadoBoys("celebrando");
        setEstadoGirls("sorprendida");
      
        setTimeout(() => {
          setEmpuje(0);
          setGanador(null);
          ganadorRef.current = false;
          setEstadoGirls("normal");
          setEstadoBoys("normal");
      
        }, 3200);
      
        return -80;
      }
  
      return nuevo;
    });
  }
  function crearRayosCaida(equipo: Equipo, cantidad: number) {
    const cantidadRayos = Math.floor(cantidad / 3);
    if (cantidadRayos <= 0) return;
  
    const baseX = equipo === "girls" ? 25 : 75;
  
    for (let i = 0; i < cantidadRayos; i++) {
      setTimeout(() => {
        const caeEncima = Math.random() < 0.2;
  
        const nuevo = {
          id: Date.now() + Math.random(),
          x: caeEncima
            ? baseX + (Math.random() * 6 - 3)
            : baseX + (Math.random() * 34 - 17),
          y: 0,
          delay: 0,
          tipo: Math.floor(Math.random() * 5) + 1,
        };
  
        setRayosCaida((prev) => [...prev, nuevo]);
  
        setTimeout(() => {
          setRayosCaida((prev) => prev.filter((r) => r.id !== nuevo.id));
        }, 90);
      }, i * 350);
    }
  }
  function crearProyectiles(equipo: Equipo, cantidad: number) {
    const nuevos = Array.from({ length: cantidad }, (_, index) => ({
      id: Date.now() + index + Math.random(),
      equipo,
      index,
    }));
  
    setProyectiles((prev) => [...prev, ...nuevos]);
    crearRayosCaida(equipo, cantidad);
  
    nuevos.forEach((p) => {
      setTimeout(() => {
        if (ganadorRef.current) return;
  
        reproducirAudio(equipo);
        moverLinea(equipo);
  
        setTimeout(() => {
          if (ganadorRef.current) return;
  
          if (equipo === "girls") {
            setContadorGirls((prev) => {
              const nuevo = prev + 1;
              setEstadoGirls(nuevo % 3 === 0 ? "patada" : "puno");
              return nuevo;
            });
  
            setEstadoBoys("sorprendido");
            setGlowGirls(true);
  
            setTimeout(() => {
              if (ganadorRef.current) return;
              setEstadoGirls("normal");
              setEstadoBoys("normal");
              setGlowGirls(false);
            }, 180);
          } else {
            setContadorBoys((prev) => {
              const nuevo = prev + 1;
              setEstadoBoys(nuevo % 3 === 0 ? "patada" : "puno");
              return nuevo;
            });
  
            setEstadoGirls("sorprendida");
            setGlowBoys(true);
  
            setTimeout(() => {
              if (ganadorRef.current) return;
              setEstadoBoys("normal");
              setEstadoGirls("normal");
              setGlowBoys(false);
            }, 180);
          }
        }, 20);
      }, 850 + p.index * 220);
    });
  
    setTimeout(() => {
      setProyectiles((prev) =>
        prev.filter((p) => !nuevos.some((n) => n.id === p.id))
      );
    }, 3200);
  }
  function accion(equipo: Equipo, tipo: TipoAccion, puntos: number) {
    const esGirls = equipo === "girls";
  
    if (tipo === "empuje") {
      moverLinea(equipo);
    
      if (esGirls) {
        setEstadoGirls("empujando");
        setEstadoBoys("normal");
      } else {
        setEstadoBoys("empujando");
        setEstadoGirls("normal");
      }
    }
  
    if (tipo === "puno") {
      if (esGirls) {
        setEstadoGirls("puno");
        setEstadoBoys("sorprendido");
        setGlowGirls(true); // Solo Girls se ilumina
      } else {
        setEstadoBoys("puno");
        setEstadoGirls("sorprendida");
        setGlowBoys(true); // Solo Boys se ilumina
      }
  
      crearProyectiles(equipo, puntos);
    }
  
    if (tipo === "patada") {
      if (esGirls) {
        setEstadoGirls("patada");
        setEstadoBoys("sorprendido");
        setGlowGirls(true); // Solo Girls se ilumina
      } else {
        setEstadoBoys("patada");
        setEstadoGirls("sorprendida");
        setGlowBoys(true); // Solo Boys se ilumina
      }
  
      crearProyectiles(equipo, puntos);
    }
  
    setTimeout(() => {
      if (!ganadorRef.current) {
        setEstadoGirls("normal");
        setEstadoBoys("normal");
      }
      
      setGlowGirls(false);
      setGlowBoys(false);
    }, 700);
  }
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
  <div
    className="absolute left-0 top-0 h-full bg-gradient-to-br from-pink-400 via-pink-500 to-fuchsia-600 transition-all duration-200"
    style={{
      width: `calc(50% + ${empuje * 6}px)`,
    }}
  />

  <div
    className="absolute right-0 top-0 h-full bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500 transition-all duration-200"
    style={{
      width: `calc(50% - ${empuje * 6}px)`,
    }}
  />
</div>
<img
  src="/effects/publico.png"
  className="absolute top-20 left-0 w-full h-[45%] object-cover opacity-30 pointer-events-none select-none z-[1]"
/>
      <Marcador girls={scoreGirls} boys={scoreBoys} />

      <div
  className="absolute top-0 h-full w-[4px] bg-white shadow-[0_0_40px_white] transition-all duration-300"
  style={{
    left: `calc(50% + ${empuje * 6}px)`,
  }}
/>

<Proyectiles proyectiles={proyectiles} />
<RayosCaida rayos={rayosCaida} />

      <div
  className="absolute bottom-35 left-1/2 z-10 transition-all duration-200"
  style={{ transform: `translateX(${-257 + empuje * 6}px)` }}
>
        <Personaje equipo="girls" estado={estadoGirls} glow={glowGirls} />
      </div>

      <div
  className="absolute bottom-35 left-1/2 z-10 transition-all duration-200"
  style={{ transform: `translateX(${-10 + empuje * 6}px)` }}
>
        <Personaje equipo="boys" estado={estadoBoys} glow={glowBoys} />
      </div>

      <div className="absolute bottom-5 left-1/2 z-50 flex -translate-x-1/2 gap-3">
        <button onClick={() => accion("girls", "empuje", 1)} className="rounded-lg bg-pink-500 px-4 py-3 font-bold text-white">
          G comenta
        </button>

        <button onClick={() => accion("girls", "puno", 3)} className="rounded-lg bg-pink-700 px-4 py-3 font-bold text-white">
          G rosa +3
        </button>

        <button onClick={() => accion("girls", "patada", 15)} className="rounded-lg bg-pink-900 px-4 py-3 font-bold text-white">
          G fuerte +15
        </button>

        <button onClick={() => accion("boys", "empuje", 1)} className="rounded-lg bg-blue-500 px-4 py-3 font-bold text-white">
          B comenta
        </button>

        <button onClick={() => accion("boys", "puno", 3)} className="rounded-lg bg-blue-700 px-4 py-3 font-bold text-white">
          B regalo +3
        </button>

        <button onClick={() => accion("boys", "patada", 15)} className="rounded-lg bg-blue-900 px-4 py-3 font-bold text-white">
          B fuerte +15
        </button>
      </div>
    </div>
  );
}