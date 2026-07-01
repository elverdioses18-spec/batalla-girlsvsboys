type Props = {
    girls: number;
    boys: number;
  };
  
  export default function Marcador({ girls, boys }: Props) {
    return (
      <>
        <div className="absolute top-5 left-5 flex shadow-xl">
  
          <div className="bg-black text-white w-16 h-14 flex items-center justify-center text-3xl font-black">
            {girls}
          </div>
  
          <div className="bg-pink-400 text-white w-40 h-14 flex items-center justify-center text-2xl font-black">
            TEAM G
          </div>
  
        </div>
  
        <div className="absolute top-5 right-5 flex shadow-xl">
  
          <div className="bg-sky-300 text-white w-40 h-14 flex items-center justify-center text-2xl font-black">
            TEAM B
          </div>
  
          <div className="bg-black text-white w-16 h-14 flex items-center justify-center text-3xl font-black">
            {boys}
          </div>
  
        </div>
  
        <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded bg-red-600 px-4 py-2 font-bold shadow-lg">
          ● LIVE
        </div>
      </>
    );
  }