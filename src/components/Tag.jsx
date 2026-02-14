import React, {  useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

function Tag() {

  const [tag, setTag] = useState("");

  const {gif, loading, fetchData } = useGif(tag);

  return (
    <div className="w-1/2 bg-blue-500 rounded-lg border flex flex-col items-center gap-y-5 mt-[15px]">
      <h1 className="mt-[15px] text-2xl font-bold underline uppercase">
        Random {tag} Gif
      </h1>

      {loading ? <Spinner></Spinner> : <img src={gif} width="450"></img>}

      <input
        className="w-9/12 bg-white text-lg py-2 rounded-lg text-center"
        onChange={(event) => setTag(event.target.value)}
      ></input>

      <button
        className="cursor-pointer mb-[20px] w-9/12 bg-white text-lg py-2 rounded-lg"
        onClick={()=>fetchData(tag)}
        value={tag}
      >
        Generate
      </button>
    </div>
  );
}

export default Tag;
