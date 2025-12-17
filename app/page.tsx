"use client";
import ServicesCard from "@/components/Cards/ServicesCard";
import Image from "next/image";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";
export default function Home() {
  type Service = {
    title: string;
    description: string;
    icon?: string;
  };

  const services: Service[] = [
    {
      title: "Branding",
      description:
        "Our branding services focus on creating a unique identity for your business.",
      icon: "brand.png",
    },
    {
      title: "Social Media Management",
      description:
        "We specialize in navigating the dynamic landscape of social media.",
      icon: "social-media.png",
    },
    {
      title: "Consulting",
      description:
        "Our consulting services involve in-depth analysis and expert advice on optimizing your software solutions.",
      icon: "conversation.png",
    },
    {
      title: "Desktop Application Development",
      description:
        "Our desktop development expertise focuses on crafting robust, user-friendly applications tailored to your specific needs.",
      icon: "app-development.png",
    },
    {
      title: "Website Development",
      description:
        "We excel in creating impactful websites that serve as the digital face of your brand.",

      icon: "applications.png",
    },
    {
      title: "Mobile App Development",
      description:
        "Our mobile app development services cater to the ever-growing demand for innovative and user-friendly mobile solutions.",
      icon: "app-settings.png",
    },
  ];

  const aboutUsPoints: string[] = [
    "We specialize in delivering bespoke software solutions that empower businesses to thrive in the digital age.",
    "Our team of seasoned developers, designers, and strategists work collaboratively to turn ideas into reality.",
    "From cutting-edge web applications to intuitive mobile apps, we harness the latest technologies to create impactful digital experiences.",
    "At Kodna AI, we don't just build software; we build lasting partnerships with our clients, driving growth and success together.",
  ];

  return (
    <div>
      <main
        className="
          flex
          flex-col
          items-center
          justify-center
          w-full
          flex-1
          text-center
          
          mt-16
          bg-[#E5E7EB] text-[#0F172A]
        "
      >
        <motion.div
          className="w-full bg-slate-600 text-[#E5E7EB] min-h-[50vh] md:min-h-[75vh]
             flex flex-col gap-6 items-center justify-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="md:text-6xl text-4xl font-bold text-center">
            Software Solution For Your Business
          </h1>

          <p className="mt-3 md:text-2xl text-sm w-11/12 md:w-3/4 mx-auto text-center text-gray-300">
            KodnaAI is a software development company that provides innovative
            solutions to help businesses thrive in the digital age.
          </p>
        </motion.div>

        {/* Our Story */}
        <motion.div
          id="our-story"
          className="w-full py-10 md:py-20 md:min-h-[75vh]
             flex flex-col md:flex-row md:gap-6 gap-10
             items-center justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Image - From Left */}
          <motion.div
            className="flex-1"
            whileInView={{ x: 0, opacity: 1 }}
            variants={{
              hidden: { opacity: 0, x: -80 },
              visible: { opacity: 1, x: 0 },
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Image
              src="/Assets/whiteboard planning.jpg"
              alt="Our Story Illustration"
              width={400}
              height={500}
              className="mx-auto"
            />
          </motion.div>

          {/* Text - From Right */}
          <motion.div
            className="flex-1 items-start justify-start text-start p-3"
            variants={{
              hidden: { opacity: 0, x: 80 },
              visible: { opacity: 1, x: 0 },
            }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="md:text-5xl text-3xl font-bold">Our Story</h2>
            <p className="mt-3 md:text-xl md:w-3/4">
              At Kodna AI, we’re not just writing code—we’re shaping the future.
              Our journey started with a small team of passionate tech
              enthusiasts who wanted to solve real-world problems. From crafting
              elegant solutions to tackling complex challenges, we believe in
              creating technology that makes a difference.
            </p>
          </motion.div>
        </motion.div>

        {/* Our Services */}
        <div
          id="services"
          className="w-full py-20 bg-slate-600 text-[#E5E7EB] md:min-h-[75vh] flex flex-col gap-6 items-center justify-center  shadow-lg"
        >
          <motion.h2
            className="md:text-5xl text-3xl font-bold"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Our Services
          </motion.h2>
          {/* Cards Services */}
          <div className="w-3/4 text-slate-600 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:min-h-[50vh]">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }} // start slightly below
                whileInView={{ opacity: 1, y: 0 }} // animate up
                viewport={{ once: true, amount: 0.3 }} // trigger when 30% is in view
                transition={{ duration: 0.6, delay: index * 0.1 }} // stagger effect
              >
                <ServicesCard
                  title={service.title}
                  icon={service.icon}
                  description={service.description}
                />
              </motion.div>
            ))}
          </div>
        </div>
        {/* About Us  */}
        <div
          id="about-us"
          className="w-full py-20  md:min-h-[75vh] flex flex-col gap-6  justify-center  shadow-lg"
        >
          <div className="w-11/12 mx-auto flex flex-col gap-4">
            <h2 className="md:text-5xl text-2xl font-bold mb-3">About Us</h2>

            <p className="mt-1 md:text-xl text-sm w-full mx-auto">
              At Kodna AI, we are more than a software agency; we are catalysts
              for innovation and transformation. With a passion for technology
              and a commitment to excellence,
            </p>

            <ul
              className="
              
              mt-3 
              w-full mx-auto
              flex
              flex-col
              items-start
              justify-start
              gap-1
              md:text-xl
              text-sm
            "
            >
              {aboutUsPoints.map((point, index) => (
                <li key={index}>
                  <div className="flex flex-row gap-2 items-center">
                    <Image
                      src="/AboutUs/task.png"
                      alt="Bullet Point"
                      width={35}
                      height={35}
                      className="md:inline-block mr-2 hidden"
                    />
                    {point}
                  </div>
                </li>
              ))}
            </ul>
            <div className="w-full flex items-start">
              <p>
                At the core of everything we do lies a commitment to quality,
                innovation, and the relentless pursuit of excellence.
              </p>
            </div>
          </div>
        </div>
        {/* Request a Quote */}
        <div
          id="request-a-quote"
          className="w-full py-10 bg-slate-600 text-[#E5E7EB] md:min-h-[75vh] flex flex-col gap-6 items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-11/12 md:w-1/2 rounded-4xl bg-[#E5E7EB] text-[#0F172A] p-3 flex flex-col gap-6"
          >
            <h2 className="md:text-xl text-sm font-bold text-center">
              Get Your Software Solution Today
            </h2>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="md:text-5xl text-3xl font-bold"
          >
            Get Your Software Solution Today
          </motion.h2>
          <p className="mt-3 md:text-2xl text-sm w-11/12 md:w-1/2 mx-auto">
            From concept to launch, KodnaAI delivers technology that moves
            businesses forward.
          </p>

          {/* Button to request a quote */}
          <button
            className="
            bg-[#0F172A]
            text-[#E5E7EB]
            px-6
            py-3
            flex flex-row
            items-center
            justify-center
            rounded-lg
            font-bold
            hover:bg-[#38BDF8]
            hover:text-[#0F172A]
            transition
            duration-300
            cursor-pointer
          "
            onClick={() => {
              window.location.href = "mailto:contact@kodnaai.com";
            }}
          >
            Request a Quote
            <Image
              src="/Assets/fast-forward.png"
              alt="Request a Quote Icon"
              width={25}
              height={25}
              className="inline-block ml-2 bg-white rounded-full p-1 "
            />
          </button>
        </div>
      </main>
    </div>
  );
}
