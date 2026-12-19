"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";

export default function BaseNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // NAVLINKS
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/experience", label: "Experiences" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact Me" },
  ];

  /* RESPONSIVE SCREEN SIZE IMAGE SOURCE INCLUDING DARK AND LIGHT THEME */
  const [iconImg, setIconImg] = useState("");
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIconImg(
          isScrolled
            ? "/images/logo/nobg/dark/lg-logo-dark-nobg.png"
            : "/images/logo/nobg/lg-logo-nobg.png",
        );
      } else if (window.innerWidth >= 640) {
        setIconImg(
          isScrolled
            ? "/images/logo/nobg/dark/md-logo-dark-nobg.png"
            : "/images/logo/nobg/md-logo-nobg.png",
        );
      } else {
        setIconImg(
          isScrolled
            ? "/images/logo/nobg/dark/sm-logo-dark-nobg.png"
            : "/images/logo/nobg/sm-logo-nobg.png",
        );
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isScrolled]);
  return (
    <nav
      className={
        isScrolled
          ? `main-nav bg-secondary text-white shadow-md`
          : `main-nav bg-transparent shadow-md`
      }
    >
      <Link href="/" className="flex items-center">
        <Image
          className={`md:w-[160px]!
            md:h-[40px]!
            sm:w-[130px]!
            sm:h-[40px]! 
            w-[55px]!
            h-[55px]!
            object-cover`}
          src={iconImg}
          alt="logo"
          width={100}
          height={100}
        />
      </Link>
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`underline-hover text-sm md:text-lg sm:text-base ${
              isScrolled ? "after:border-b-white" : "after:border-b-black"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
