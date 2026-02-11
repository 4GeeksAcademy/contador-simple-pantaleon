import React, { useEffect, useState } from "react";
import SecondsCounter from "./SecondsCounter";

export default function Home() {
 
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); 
  }, []);

  return <SecondsCounter seconds={seconds} />;
}