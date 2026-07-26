import '@/styles/globals.css'
import { useEffect } from 'react'
import Router from 'next/router'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    let observer

    const initRevealObserver = () => {
      const elements = document.querySelectorAll('.reveal-up')
      if (!elements.length) {
        return
      }

      if (observer) {
        observer.disconnect()
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          })
        },
        {
          threshold: 0.18,
          rootMargin: '0px 0px -70px 0px',
        }
      )

      elements.forEach((el) => observer.observe(el))
    }

    initRevealObserver()
    Router.events.on('routeChangeComplete', initRevealObserver)

    return () => {
      Router.events.off('routeChangeComplete', initRevealObserver)
      if (observer) {
        observer.disconnect()
      }
    }
  }, [])

  return <Component {...pageProps} />
}
