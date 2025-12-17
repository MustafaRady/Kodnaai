"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollTo = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className=" fixed top-0 z-20 left-0 w-full h-16 bg-[#0F172A] text-[#E5E7EB] flex flex-row items-center justify-center font-bold">
      <div className="flex flex-row w-3/4 justify-between items-center">
        <div
          className="w-1/4 text-3xl cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          KodnaAI
        </div>
        <div className="w-3/4 md:flex hidden">
          <ul className="flex flex-row items-center justify-center w-full gap-x-10">
            <li
              onClick={() => scrollTo("about-us")}
              className="cursor-pointer transition duration-300 hover:text-[#38BDF8]"
            >
              About Us
            </li>
            <li
              onClick={() => scrollTo("our-story")}
              className="cursor-pointer transition duration-300 hover:text-[#38BDF8]"
            >
              Our Story
            </li>
            <li
              onClick={() => scrollTo("services")}
              className="cursor-pointer transition duration-300 hover:text-[#38BDF8]"
            >
              Services
            </li>

            <li
              onClick={() => scrollTo("request-a-quote")}
              className="cursor-pointer transition duration-300 hover:text-[#38BDF8]"
            >
              Request a Quote
            </li>
          </ul>
        </div>

        {/* Menu bar */}

        {!isMenuOpen && (
          <div>
            <Image
              src="/Assets/burger-menu.png"
              alt="Menu"
              width={40}
              height={40}
              onClick={() => setIsMenuOpen(true)}
              className="cursor-pointer md:hidden block "
            ></Image>
          </div>
        )}

        {isMenuOpen && (
          <div>
            <Image
              src="/Assets/close.png"
              alt="Menu"
              width={40}
              height={40}
              onClick={() => setIsMenuOpen(false)}
              className="cursor-pointer md:hidden block fill-white"
            ></Image>
          </div>
        )}

        {isMenuOpen && (
          <div className="fixed top-16 left-0 w-full bg-[#0F172A] text-[#E5E7EB] md:hidden z-40">
            <ul className="flex flex-col items-center gap-6 py-6 font-semibold">
              <li
                onClick={() => {
                  scrollTo("about-us");
                  setIsMenuOpen(false);
                }}
                className="hover:text-[#38BDF8]"
              >
                About Us
              </li>
              <li
                onClick={() => {
                  scrollTo("our-story");
                  setIsMenuOpen(false);
                }}
                className="hover:text-[#38BDF8]"
              >
                Our Story
              </li>
              <li
                onClick={() => {
                  scrollTo("services");
                  setIsMenuOpen(false);
                }}
                className="hover:text-[#38BDF8]"
              >
                Services
              </li>
              <li
                onClick={() => {
                  scrollTo("request-a-quote");
                  setIsMenuOpen(false);
                }}
                className="hover:text-[#38BDF8]"
              >
                Request a Quote
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
