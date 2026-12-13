import { useEffect, useState } from 'react'

// Décor et animations : fond, barre de progression, apparition des blocs, curseur, retour en haut.
export default function Effects() {
  const [progress, setProgress] = useState(0)
  const [showUp, setShowUp] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? window.scrollY / max : 0)
      setShowUp(window.scrollY > 500)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          target.classList.add('in')
          observer.unobserve(target)
          target.addEventListener('animationend', (e) => e.target === target && target.classList.remove('in'))
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('section.s h2, section.s .card').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const dot = document.createElement('div')
    const halo = document.createElement('div')
    dot.id = 'dot'
    halo.id = 'halo'
    dot.className = halo.className = 'cur'
    dot.hidden = halo.hidden = true
    document.body.append(dot, halo)
    let x = 0, y = 0, hx = 0, hy = 0, frame = 0
    const step = () => {
      hx += (x - hx) * 0.16
      hy += (y - hy) * 0.16
      halo.style.left = `${hx}px`
      halo.style.top = `${hy}px`
      frame = Math.abs(x - hx) + Math.abs(y - hy) > 0.3 ? requestAnimationFrame(step) : 0
    }
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      if (dot.hidden) {
        dot.hidden = halo.hidden = false
        hx = x
        hy = y
      }
      dot.style.left = `${x}px`
      dot.style.top = `${y}px`
      halo.classList.toggle('big', !!e.target.closest('a, button, .card'))
      if (!frame) frame = requestAnimationFrame(step)
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
      dot.remove()
      halo.remove()
    }
  }, [])

  const toTop = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
      <div id="progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <button id="up" type="button" aria-label="Revenir en haut" hidden={!showUp} onClick={toTop}>↑</button>
    </>
  )
}
