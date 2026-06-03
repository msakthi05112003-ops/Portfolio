'use client'

import { useEffect } from 'react'
import { useRef } from 'react'
import React from 'react'

export const useScrollAnimation = () => {
  const ref = useRef(null)

  return { ref }
}

export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = React.useState<'up' | 'down'>('down')
  const [prevScrollY, setPrevScrollY] = React.useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (Math.abs(currentScrollY - prevScrollY) < 5) return

      setScrollDirection(currentScrollY > prevScrollY ? 'down' : 'up')
      setPrevScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevScrollY])

  return scrollDirection
}
