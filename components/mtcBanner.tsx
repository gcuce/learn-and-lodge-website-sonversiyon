"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const revealItem = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      delay: delay * 0.2,
    },
  },
});

export default function MtcBanner() {
  return (
    <section className="bg-[#efeee5] border-y border-[#d9d6c8] py-10 md:py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between md:gap-10"
        >
          <motion.div variants={revealItem(0)} className="flex-shrink-0">
            <img
              src="/logo-mtc.webp"
              alt="MTC London logo"
              width={96}
              height={96}
              className="h-20 w-auto object-contain md:h-24"
            />
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <motion.h2
              variants={revealItem(1)}
              className="text-2xl font-bold text-[#4f6238] md:text-3xl"
            >
              Explore University Programmes in the UK
            </motion.h2>
            <motion.p
              variants={revealItem(2)}
              className="mt-2 text-sm text-[#6b7652] md:text-base"
            >
              Get expert support for Undergraduate, Postgraduate and PhD admissions with MTC London
            </motion.p>
          </div>

          <motion.div variants={revealItem(3)} className="flex-shrink-0">
            <a
              href="https://www.mtclondon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#4f6238] px-5 py-3 text-white transition-all duration-300 hover:bg-[#445631] hover:-translate-y-0.5"
            >
              View University Programmes <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}