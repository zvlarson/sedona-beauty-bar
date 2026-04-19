"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQAccordionProps {
  question: string;
  answer: string;
}

export function FAQAccordion({ question, answer }: FAQAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-sandstone-light/30 rounded-sm overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left bg-champagne-light/50 hover:bg-champagne-light transition-colors duration-300"
        aria-expanded={open}
      >
        <span className="text-sm md:text-base font-medium text-charcoal pr-4">{question}</span>
        <ChevronDown size={18} className={`shrink-0 text-warm-gray transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-2 text-sm text-warm-gray leading-relaxed bg-warm-white">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
