"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

// Step types
type Step = "landing" | "boxes" | "reveal" | "final"

const catCafeDate = {
  id: "cat-cafe",
  title: "Cat Café Adventure",
  icon: "🐱",
  description: "Sip coffee, pet adorable cats, and see who can befriend the grumpiest kitty",
  challenges: [
    "Pet at least 5 different cats (bonus if you remember their names)",
    "Find the laziest cat and take a photo with them",
    "Try to make the grumpiest cat purr - whoever succeeds picks dessert spot after",
  ],
}

const cuteNames = ["my little pumpkin spicy latte", "sweet cookie", "sunshine muffin", "cutie patootie", "honey bun"]

export default function DateInvitation() {
  const [step, setStep] = useState<Step>("landing")
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [noAttempts, setNoAttempts] = useState(0)
  const [hoveredBox, setHoveredBox] = useState<number | null>(null)

  const handleNoHover = () => {
    setNoAttempts((prev) => prev + 1)
    const randomX = Math.random() * 300 - 150
    const randomY = Math.random() * 300 - 150
    setNoButtonPosition({ x: randomX, y: randomY })
  }

  const getRandomCuteName = () => cuteNames[Math.floor(Math.random() * cuteNames.length)]

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean via-sky to-mint relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-5xl opacity-40"
          animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          ☕
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-6xl opacity-35"
          animate={{ y: [0, 20, 0], rotate: [0, -15, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
        >
          🐈
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-20 text-4xl opacity-40"
          animate={{ y: [0, -20, 0], x: [0, 15, 0], rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-32 text-5xl opacity-35"
          animate={{ y: [0, 25, 0], rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
        >
          ♡
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-10 text-4xl opacity-30"
          animate={{ x: [0, -20, 0], y: [0, 15, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 6.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.5 }}
        >
          🌙
        </motion.div>
        <motion.div
          className="absolute top-1/3 left-1/4 text-3xl opacity-25"
          animate={{ y: [0, -15, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 3 }}
        >
          🎀
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 right-1/4 text-4xl opacity-30"
          animate={{ x: [0, 20, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2.5 }}
        >
          💫
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        <AnimatePresence mode="wait">
          {/* Landing Screen */}
          {step === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-2xl"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-slate mb-6 text-balance leading-tight"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1, y: [0, -10, 0] }}
                transition={{
                  scale: { duration: 0.5 },
                  y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 },
                }}
              >
                Hey there,
                <br />
                <span className="text-coral">sweet cookie</span> 💕
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-charcoal mb-10 text-pretty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                I've got something special planned... but first, you gotta pick a mystery box
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  onClick={() => setStep("boxes")}
                  size="lg"
                  className="text-xl px-12 py-7 rounded-3xl bg-coral hover:bg-coral/90 text-white shadow-2xl hover:shadow-coral/50 transition-all hover:scale-110 font-semibold"
                >
                  <motion.span
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    Show me the boxes
                  </motion.span>
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* Mystery Boxes */}
          {step === "boxes" && (
            <motion.div
              key="boxes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-5xl"
            >
              <motion.h2
                className="text-4xl md:text-6xl font-bold text-slate text-center mb-3"
                animate={{ rotate: [-1, 1, -1] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                Pick your fate
              </motion.h2>
              <p className="text-center text-charcoal/70 mb-12 text-lg">
                Psst... they all lead to the same place, but where's the fun in telling you that?
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {[1, 2, 3, 4, 5, 6].map((boxNum, index) => (
                  <motion.div
                    key={boxNum}
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1, type: "spring", bounce: 0.5 }}
                    whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card
                      className="bg-white/95 backdrop-blur-sm border-2 border-slate/20 hover:border-coral cursor-pointer p-8 md:p-12 text-center transition-all hover:shadow-2xl hover:shadow-coral/20 aspect-square flex flex-col items-center justify-center group relative overflow-hidden rounded-3xl"
                      onClick={() => {
                        setTimeout(() => setStep("reveal"), 300)
                      }}
                      onMouseEnter={() => setHoveredBox(boxNum)}
                      onMouseLeave={() => setHoveredBox(null)}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-coral/10 via-ocean/10 to-mint/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredBox === boxNum ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      <div className="relative">
                        <motion.div
                          className="text-7xl md:text-8xl mb-4"
                          animate={{
                            rotate: hoveredBox === boxNum ? [0, -10, 10, -10, 10, 0] : 0,
                            scale: hoveredBox === boxNum ? 1.2 : 1,
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          ?
                        </motion.div>
                        <p className="text-sm md:text-base font-semibold text-charcoal/60">Box {boxNum}</p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Date Reveal */}
          {step === "reveal" && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-2xl"
            >
              <motion.div
                className="text-center mb-8"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <motion.div
                  className="text-8xl mb-6"
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  {catCafeDate.icon}
                </motion.div>
                <motion.p
                  className="text-lg text-coral/80 mb-2 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Surprise, {getRandomCuteName()}!
                </motion.p>
                <h2 className="text-4xl md:text-6xl font-bold text-slate mb-4">{catCafeDate.title}</h2>
                <p className="text-lg md:text-xl text-charcoal/80 text-pretty">{catCafeDate.description}</p>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                <Card className="bg-white/95 backdrop-blur-sm p-6 md:p-8 border-2 border-slate/20 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-bold text-slate mb-6 text-center">Our Cat Café Missions</h3>
                  <div className="space-y-4">
                    {catCafeDate.challenges.map((challenge, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.15, type: "spring", bounce: 0.4 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-ocean/10 to-mint/10 hover:from-ocean/15 hover:to-mint/15 transition-all border border-slate/10"
                      >
                        <motion.span
                          className="text-coral font-bold text-xl bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm flex-shrink-0"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          {index + 1}
                        </motion.span>
                        <p className="text-charcoal flex-1 leading-relaxed">{challenge}</p>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-center"
              >
                <Button
                  onClick={() => setStep("final")}
                  size="lg"
                  className="text-xl px-14 py-7 rounded-3xl bg-coral hover:bg-coral/90 text-white shadow-2xl hover:shadow-coral/50 hover:scale-110 transition-all w-full max-w-xs font-semibold"
                >
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    Ready for the real question?
                  </motion.span>
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* Final Yes/No */}
          {step === "final" && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-xl text-center"
            >
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                <motion.h2
                  className="text-5xl md:text-6xl font-bold text-slate mb-6 text-balance"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  So... cat café date?
                </motion.h2>
                <p className="text-xl text-charcoal/70 mb-3">
                  Just you, me, and a bunch of adorable cats who will probably ignore us
                </p>
                <p className="text-base text-charcoal/60 mb-12 italic">
                  (Spoiler: the "no" button doesn't work... oops)
                </p>
              </motion.div>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col gap-6 items-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Button
                    size="lg"
                    className="text-xl px-20 py-8 rounded-3xl bg-gradient-to-r from-coral to-coral/80 hover:from-coral/90 hover:to-coral/70 text-white shadow-2xl hover:shadow-coral/50 hover:scale-110 transition-all w-full max-w-xs font-bold"
                    onClick={() => {
                      alert("YES! Best decision ever! I'll send you all the details soon 🐱💕")
                    }}
                  >
                    Yes! Let's go!
                  </Button>
                </motion.div>

                <motion.div
                  className="relative"
                  animate={{ x: noButtonPosition.x, y: noButtonPosition.y }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-20 py-7 rounded-3xl border-2 border-slate/30 text-charcoal/60 hover:bg-slate/5 w-full max-w-xs bg-white/80 backdrop-blur-sm"
                    onMouseEnter={handleNoHover}
                    onTouchStart={handleNoHover}
                  >
                    No
                  </Button>
                </motion.div>

                {noAttempts > 0 && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-base text-charcoal/70 mt-2 italic"
                  >
                    {noAttempts === 1 && "Oops, that button's being shy... kinda like the cats we'll meet"}
                    {noAttempts === 2 && "Still trying, huh? The cats are judging you right now"}
                    {noAttempts === 3 && "The universe (and the cats) have spoken, sunshine muffin"}
                    {noAttempts >= 4 && "Come on, my little pumpkin spicy latte, you know you wanna go"}
                  </motion.p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
