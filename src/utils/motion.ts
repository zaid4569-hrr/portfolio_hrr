export const novaReveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1] as const
  }
};

export const novaStagger = (index: number, baseDelay = 0.06) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: {
    duration: 0.65,
    delay: Math.min(index * baseDelay, 0.36),
    ease: [0.22, 1, 0.36, 1] as const
  }
});
