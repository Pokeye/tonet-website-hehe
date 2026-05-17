import { motion, AnimatePresence } from 'framer-motion'

type LoadingScreenProps = {
  show: boolean
}

export function LoadingScreen({ show }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-antique"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass rounded-3xl px-8 py-10 shadow-soft">
            <motion.div
              className="mx-auto mb-4 h-14 w-14 rounded-full border border-puce/35 bg-antique/50"
              animate={{
                scale: [1, 1.06, 1],
                boxShadow: [
                  '0 0 0 0 rgba(204,136,153,0.0)',
                  '0 0 0 12px rgba(204,136,153,0.10)',
                  '0 0 0 0 rgba(204,136,153,0.0)',
                ],
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="text-center">
              <div className="font-display text-2xl tracking-tight">kopi</div>
              <div className="mt-1 text-sm text-neutral-700">
                arranging petals…
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
