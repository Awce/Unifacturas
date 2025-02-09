"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const testimonials = [
  {
    name: "Judith Black",
    role: "CEO of Workcation",
    image: "/yo.png",
    text: "“Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo expedita voluptas culpa sapiente alias molestiae.”",
  },
  {
    name: "Michael Scott",
    role: "Regional Manager",
    image: "/yo.png",
    text: "“That's what she said! But honestly, this is the best experience I've had with a service like this.”",
  },
  {
    name: "Pam Beesly",
    role: "Graphic Designer",
    image: "/yo.png",
    text: "“El diseño es increíble y la facilidad de uso es insuperable. Totalmente recomendado.”",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () =>
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  const prevTestimonial = () =>
    setIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );

  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">
            Más de 5000 Emprendedores y Empresas
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Ya confian en nosotros
          </p>
        </div>

        <div className="relative mt-10">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <blockquote className="text-xl font-semibold sm:text-2xl">
              <p>{testimonials[index].text}</p>
            </blockquote>

            <figcaption className="mt-10">
              <div className="flex justify-center">
                <Image
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full"
                />
              </div>
              <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                <div className="font-semibold">{testimonials[index].name}</div>
                <svg
                  width={3}
                  height={3}
                  viewBox="0 0 2 2"
                  aria-hidden="true"
                  className="fill-gray-900"
                >
                  <circle r={1} cx={1} cy={1} />
                </svg>
                <div>{testimonials[index].role}</div>
              </div>
            </figcaption>
          </motion.div>

          <div className="absolute inset-x-0 top-1/2 flex justify-between px-4">
            <button
              onClick={prevTestimonial}
              className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
            >
              <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
            >
              <ChevronRightIcon className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
