import { motion, type MotionProps } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type RevealProps = PropsWithChildren<{
  className?: string
  delay?: number
  once?: boolean
}>

export function Reveal({
  className,
  children,
  delay = 0,
  once = true,
}: RevealProps) {
  const motionProps: MotionProps = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once, margin: '0px 0px -120px 0px' },
    transition: { duration: 0.7, ease: [0.21, 0.8, 0.22, 1], delay },
  }

  return (
    <motion.div {...motionProps} className={className}>
      {children}
    </motion.div>
  )
}
