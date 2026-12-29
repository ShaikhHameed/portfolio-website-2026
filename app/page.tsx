'use client';

import HomeComponent from "@/components/home/HomeComponent";
import LoaderComponent from "@/components/loader/LoaderComponent";
import { useEffect, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    // setTimeout(() => {
    //   setLoading(false);
    // }, 5000);
  }, []);

  return (
    <>
      {loading ? <LoaderComponent /> :
        <HomeComponent />
      }
    </>
  );
}
