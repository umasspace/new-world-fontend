'use client'

import Image from "next/image"
import { useState, useEffect } from "react"

export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  if (!loading) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-32 h-32 animate-pulse">
          <Image
            src="/images/logo.png"
            alt="NEWWORLDCHAT"
            fill
            className="object-contain"
          />
        </div>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#1a4093] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
          <span className="w-2 h-2 bg-[#1a4093] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
          <span className="w-2 h-2 bg-[#1a4093] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
        </div>
      </div>
    </div>
  )
}