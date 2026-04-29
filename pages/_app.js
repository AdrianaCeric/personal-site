import 'nextra-theme-blog/style.css'
import Head from 'next/head'
import { Analytics } from '@vercel/analytics/react'
import dynamic from 'next/dynamic'
import { useEffect, useRef } from 'react'
import '../styles/main.css'

function BusCursorInner() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let x = -100, y = -100
    let targetX = -100, targetY = -100
    let rafId

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const animate = () => {
      x += (targetX - x) * 0.14
      y += (targetY - y) * 0.14
      el.style.left = `${x}px`
      el.style.top = `${y}px`
      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMove)
    rafId = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9999,
        fontSize: '18px',
        transform: 'translate(-50%, -50%)',
        userSelect: 'none',
        lineHeight: 1,
        top: 0,
        left: 0,
      }}
    >
      🚌
    </div>
  )
}

const BusCursor = dynamic(() => Promise.resolve({ default: BusCursorInner }), { ssr: false })

export default function Nextra({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS"
          href="/feed.xml"
        />
        <link
          rel="preload"
          href="/fonts/Inter-roman.latin.var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <BusCursor />
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
