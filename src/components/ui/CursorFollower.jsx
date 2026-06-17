import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CursorFollower() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }

    const handleHoverIn = () => setIsHovering(true)
    const handleHoverOut = () => setIsHovering(false)

    document.addEventListener('mousemove', handleMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', handleHoverIn)
      el.addEventListener('mouseleave', handleHoverOut)
    })

    return () => {
      document.removeEventListener('mousemove', handleMove)
    }
  }, [visible])

  if (!visible) return null

  return (
    <motion.div
      className="fixed pointer-events-none z-[200] mix-blend-difference"
      animate={{
        x: mouse.x - (isHovering ? 20 : 6),
        y: mouse.y - (isHovering ? 20 : 6),
        width: isHovering ? 40 : 12,
        height: isHovering ? 40 : 12,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      <div
        className={`rounded-full bg-white transition-all duration-200 w-full h-full ${
          isHovering ? 'opacity-80' : 'opacity-100'
        }`}
      />
    </motion.div>
  )
}
