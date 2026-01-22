import { motion, useAnimation } from "framer-motion";
import React, { useState } from "react";

function Featured() {
  const cards = [useAnimation(), useAnimation()];

  const handleHover = (index) => {
    cards[index].start({ y: "0%" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-10 bg-slate-200">
      <div className="w-full px-20 border-b-[1px] border-zinc-800 pb-10">
        <h1 className="text-7xl text-[#016D5A]">Why Beangate</h1>
        <p className="mt-6 text-[20px] text-slate-500">At the heart of our company lies a team of visionary minds, fueled by a relentless passion for all things IT. </p>
        <p className="text-[20px] text-slate-500">Beangates, your most trusted IT company in India, stands tall as a beacon of creativity and excellence.</p>
      </div>

      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-10">
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="card-container relative rounded-xl w-1/2 h-[80vh]"
          >
            <h1 className="absolute flex text-[#1FF277] overflow-hidden left-[100vh]
            top-[40vh] -translate-x-1/2 -translate-y-1/2 z-[9] text-6xl leading-none tracking-tighter">
              {"CREATIVITY".split("").map((item, index) => (
                <motion.span
                  key={index} // Added key here
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://images.unsplash.com/photo-1502951682449-e5b93545d46e?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="card-container relative rounded-xl w-1/2 h-[80vh]"
          >
            <h1 className="absolute flex overflow-hidden text-[#016D5A] right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] text-6xl leading-none tracking-tighter">
              {"VISIONARY".split("").map((item, index) => (
                <motion.span
                  key={index} // Added key here
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://images.unsplash.com/photo-1522252234503-e356532cafd5?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
