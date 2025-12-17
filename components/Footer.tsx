import Image from "next/image";

export default function Footer() {
  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="w-full  bg-black flex flex-col items-center justify-center text-white font-bold ">
      <div className=" p-3  w-3/4 flex flex-col gap-10 md:flex-row md:h-[50vh] items-center justify-center">
        <div className="flex-1 flex-col gap-3 ">
          <h1 className="text-5xl text-center">KODNAAI</h1>
          <p className="text-sm mt-4">
            Lebanese – based company, mainly focused on development, consultancy
            and digital transformation
          </p>
          {/* Contact information */}
          <div className="mt-4">
            <div className="flex flex-row gap-2 justify-start items-center">
              <Image
                src="/contactIcons/gmail.png"
                alt="Hero illustration"
                width={25}
                height={25}
              />

              <a href="mailto:contact@kodnaai.com">Email:kodnaai@gmail.com</a>
            </div>

            <div className="flex flex-row gap-2 justify-start items-center">
              <Image
                src="/contactIcons/phone-call.png"
                alt="Hero illustration"
                width={25}
                height={25}
              />

              <p>
                Phone:+961 81 450 136
                <a href="tel:+96170123456" className="ml-2 underline" />
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1 flex-row w-11/12 justify-center mb-1 ">
          <div className="w-full flex flex-col md:justify-center md:items-center">
            <h2 className="md:text-2xl mb-4">Quick Links</h2>

            <div>
              <ul className="flex flex-col gap-2 justify-center items-start">
                <li
                  className="
                    cursor-pointer

                "
                  onClick={() => scrollToSection("home")}
                >
                  Home
                </li>
                <li
                  className="
                    cursor-pointer

                "
                  onClick={() => scrollToSection("about-us")}
                >
                  About Us
                </li>
                <li
                  className="
                    cursor-pointer
                "
                  onClick={() => scrollToSection("our-story")}
                >
                  Contact
                </li>
                <li
                  className="
                    cursor-pointer
                "
                  onClick={() => scrollToSection("services")}
                >
                  Services
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div>
        <p className="text-center p-4">
          &copy; 2024 KodnaAI. All rights reserved.
        </p>
      </div>
    </div>
  );
}
