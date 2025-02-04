"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "../context/ThemeProvider";
import { useEffect, useState } from "react";

const Logo = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const logoSrc = theme === "dark" ? "/logow.svg" : "/logob.svg";

  return (
    <div className="flex lg:flex-1">
      <span className="sr-only">Unifacturas</span>
      <Link href="/">
        <Image
          alt="Unifacturas Logo"
          src={logoSrc}
          width={500}
          height={500}
          className="h-8 w-auto"
        />
      </Link>
    </div>
  );
};

export default Logo;
