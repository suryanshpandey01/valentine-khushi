"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ValentineProposal() {
  const [accepted, setAccepted] = useState(false);
  const [noClicks, setNoClicks] = useState(0);

  const messages = [
    "Are you sure? 🥺",
    "Think again… I am very cute 😌",
    "Last chance… free hugs included 🤗",
    "Okay this is getting serious 😭",
    "You can’t escape destiny 💘",
  ];

  const currentMessage = messages[Math.min(noClicks, messages.length - 1)];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-200 to-red-300 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl shadow-2xl bg-white/80 backdrop-blur-md p-8 text-center space-y-6">
          {!accepted ? (
            <>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="flex justify-center text-6xl"
              >
                💖
              </motion.div>

              <h1 className="text-3xl font-bold text-gray-800">
                Khushi, will you be my Valentine? 💌
              </h1>

              <p className="text-gray-600">
                {noClicks > 0
                  ? currentMessage
                  : "I promise unlimited love, food, and stupid jokes 😌"}
              </p>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  className="text-lg px-6 py-3 rounded-2xl bg-pink-500 text-white hover:bg-pink-600 transition"
                  onClick={() => setAccepted(true)}
                >
                  Yes 💖
                </button>

                <motion.button
                  key={noClicks}
                  initial={{ x: 0 }}
                  animate={{ x: Math.random() * 100 - 50, y: Math.random() * 40 - 20 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="text-lg px-6 py-3 rounded-2xl border border-gray-400 bg-white hover:bg-gray-100 transition"
                  onClick={() => setNoClicks((prev) => prev + 1)}
                >
                  No 😢
                </motion.button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="space-y-4"
            >
              <div className="text-6xl">💖🎉💖</div>
              <h2 className="text-3xl font-bold text-pink-600">
                YAYYY!!! Khushi said YES 😭💘
              </h2>
              <p className="text-gray-700">
                Best decision of your life obviously 😌<br />
                Get ready for endless love, memes, and pani‑puri dates 🌮💕
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}