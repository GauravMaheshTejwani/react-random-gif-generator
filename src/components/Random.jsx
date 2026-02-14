import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

function Random() {
  
  const { gif, loading, fetchData } = useGif();

  return (
    <div className="w-1/2 bg-green-500 rounded-lg border flex flex-col items-center gap-y-5 mt-[15px]">
      <h1 className="mt-[15px] text-2xl font-bold underline uppercase">
        A Random Gif
      </h1>

      {loading ? <Spinner></Spinner> : <img src={gif} width="450"></img>}

      <button
        className="cursor-pointer mb-[20px] w-9/12 bg-white text-lg py-2 rounded-lg"
        onClick={() => fetchData()}
      >
        Generate
      </button>
    </div>
  );
}

export default Random;
