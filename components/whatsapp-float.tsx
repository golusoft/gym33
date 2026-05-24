"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import { site, telLink, waLink } from "@/lib/site";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-end gap-3"
          >
            {/* Speech bubble */}
            <div className="max-w-[260px] rounded-2xl rounded-br-sm border border-white/10 bg-black/80 p-4 text-sm text-white shadow-glass backdrop-blur-xl">
              <p className="font-semibold text-white">
                Ready to transform your life?
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Get a <span className="text-neon-red">FREE trial</span> session
                today. Quick reply via WhatsApp.
              </p>
            </div>

            {/* Action buttons */}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full border border-emerald-500/40 bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.7)]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            <a
              href={telLink}
              aria-label={`Call ${site.phone}`}
              className="flex items-center gap-3 rounded-full border border-neon-red/50 bg-neon-red px-5 py-3 text-sm font-semibold text-white shadow-neon transition-all hover:scale-105"
            >
              <Phone className="h-4 w-4" />
              Call {site.phone}
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        aria-expanded={open}
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_0_30px_rgba(16,185,129,0.55)]"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40"
        />
        <span className="relative">
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-7 w-7" />
          )}
        </span>
      </motion.button>
    </div>
  );
}
