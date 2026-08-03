import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

export default function ProjectVisual({
  theme = "lime",
  number,
}) {
  const themes = {
    lime: {
      background: "bg-[#315BEF]",
      panel: "bg-[#111111]",
      text: "text-white",
      muted: "text-white/35",
    },

    dark: {
      background: "bg-[#1a1a1a]",
      panel: "bg-[#f3f0e9]",
      text: "text-black",
      muted: "text-black/35",
    },

    light: {
      background: "bg-[#dedad0]",
      panel: "bg-[#111111]",
      text: "text-white",
      muted: "text-white/35",
    },
  };

  const style = themes[theme];

  return (
    <div
      className={`
        relative
        h-[430px]
        overflow-hidden
        rounded-[28px]
        ${style.background}
        md:h-[570px]
        lg:h-[650px]
      `}
    >
      <span
        className="
          absolute
          left-6 top-6
          text-[10px]
          font-black
          uppercase
          tracking-[0.15em]
          text-black/40
        "
      >
        Project / {number}
      </span>

      <motion.div
        initial={{
          y: 60,
          rotate: 3,
        }}
        whileInView={{
          y: 0,
          rotate: -2,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`
          absolute
          left-[8%]
          top-[17%]
          h-[76%]
          w-[84%]
          overflow-hidden
          rounded-[24px]
          shadow-2xl
          ${style.panel}
        `}
      >
        <div
          className="
            flex h-14
            items-center
            justify-between
            border-b
            border-current/10
            px-5
          "
        >
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
            <span className="h-2 w-2 rounded-full bg-current opacity-20" />
          </div>

          <span
            className={`
              text-[9px]
              font-bold
              uppercase
              tracking-[0.14em]
              ${style.muted}
            `}
          >
            Tcongs / Studio
          </span>
        </div>

        <div className="grid h-[calc(100%-56px)] grid-cols-[.75fr_1.25fr]">
          <div className="border-r border-current/10 p-5">
            <div
              className={`
                text-[9px]
                font-bold
                uppercase
                tracking-[0.15em]
                ${style.muted}
              `}
            >
              Dashboard
            </div>

            <div className="mt-10 space-y-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="
                    h-2
                    rounded-full
                    bg-current
                    opacity-10
                  "
                  style={{
                    width: `${95 - item * 11}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col p-6 md:p-8">
            <div className="flex items-center justify-between">
              <BarChart3
                size={18}
                className={style.text}
              />

              <ArrowUpRight
                size={17}
                className={style.muted}
              />
            </div>

            <div className="mt-auto">
              <span
                className={`
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  ${style.muted}
                `}
              >
                Digital Experience
              </span>

              <p
                className={`
                  mt-3
                  text-[clamp(2rem,4vw,4.5rem)]
                  font-black
                  leading-[0.88]
                  tracking-[-0.07em]
                  ${style.text}
                `}
              >
                BUILT
                <br />
                TO MOVE.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-2">
                {[64, 82, 48].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="
                        flex h-20
                        items-end
                        overflow-hidden
                        rounded-lg
                        bg-current
                        opacity-10
                      "
                    >
                      <div
                        className="w-full bg-current"
                        style={{
                          height: `${height}%`,
                        }}
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
