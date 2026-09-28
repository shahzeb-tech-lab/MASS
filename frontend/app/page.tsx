"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import WelcomeScreen from "@/components/welcome/WelcomeScreen";

export default function HomePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const alreadyShown =
      sessionStorage.getItem("welcomeShown") === "true";

    if (alreadyShown) {
      router.replace("/dashboard");
      return;
    }

    setReady(true);
  }, [router]);

  if (!ready) {
    return null;
  }

  return <WelcomeScreen />;
}