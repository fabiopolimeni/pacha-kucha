import React, { useEffect, useState } from 'react'
import { ChevronDown, Mic, Info } from 'lucide-react'

// --- DATA & CONTENT ---

type Slide = {
  id: number
  title: string
  content: string
  colors: string[]
  imageUrl: string
  imagePrompt: string
}

const slides: Slide[] = [
  { id: 1, title: 'The Senior... something.', content: "Hi everyone. I’m your most senior engineer, and I am here to help you give your best. I’m a thoughtful person who loves building. I believe in empowering others, not ranking them.", colors: ['#FF9A9E', '#FECFEF', '#F6D365'], imageUrl: '/images/backgrounds/01.webp', imagePrompt: 'Casual friendly portrait' },
  { id: 2, title: 'A European Byproduct', content: "If you want to understand me, you have to look at my map. I am a 'European Byproduct.' My life has been a ping-pong match across the continent, driven by education, love, and work.", colors: ['#a18cd1', '#fbc2eb', '#8fd3f4'], imageUrl: '/images/backgrounds/02.webp', imagePrompt: 'Stylized map of Europe' },
  { id: 3, title: 'Reggio Calabria', content: "It started in Reggio Calabria, South Italy. Sun, sea, beauty and chaos. I lived with my parents until I was 18. This place rooted me, nudged me into what I didn’t want to become and what I wanted to be.", colors: ['#fa709a', '#fee140', '#ffba93'], imageUrl: '/images/backgrounds/03.webp', imagePrompt: 'Sunny coastal Italy' },
  { id: 4, title: 'The Headquarters (Age 14)', content: "When I was 14, I built a treehouse with my friends. For two years, I practically lived there. It was my first engineering project. It taught me that I love building imaginary worlds.", colors: ['#84fab0', '#8fd3f4', '#d299c2'], imageUrl: '/images/backgrounds/04.webp', imagePrompt: 'Treehouse' },
  { id: 5, title: 'The Metal Phase', content: "I took my degree in Turin. I entered my 'Metal Phase', playing drums and loud music. But what Uni really taught me was I am intuition and logic, not memory. I’m a 'memory adversary'.", colors: ['#434343', '#000000', '#e63946'], imageUrl: '/images/backgrounds/05.webp', imagePrompt: 'Drum kit, metal band' },
  { id: 6, title: 'Rome -> Hull', content: "Moved to UK for a Master's in video games. This was the turning point. Not for the degree, but because I met Marian. In retrospective, this is where and when everything started.", colors: ['#cd9cf2', '#f6f3ff', '#a1c4fd'], imageUrl: '/images/backgrounds/06.webp', imagePrompt: 'University logos collage' },
  { id: 7, title: 'The Love vs. Career Tug-of-War', content: "Cambridge, then Oviedo. Love won. But then career called back. Joined Lionhead Studios in the UK. Met Nuno. We planted a seed.", colors: ['#ff9a9e', '#fecfef', '#96e6a1'], imageUrl: '/images/backgrounds/07.webp', imagePrompt: 'Map arrow UK to Spain' },
  { id: 8, title: '5 Years of Spinning', content: "2009 knee surgery triggered a loss of balance. Lived with a constantly spinning head for 5 years. Meditation became my safety and strength.", colors: ['#d4fc79', '#96e6a1', '#84fab0'], imageUrl: '/images/backgrounds/08.webp', imagePrompt: 'Balancing stones' },
  { id: 9, title: 'London -> Strasbourg', content: "Principal Engineer at Framestore. Then Marian got a job at the Tribunal of Human Rights. Off to France for a year.", colors: ['#a18cd1', '#fbc2eb', '#e0c3fc'], imageUrl: '/images/backgrounds/09.webp', imagePrompt: 'Framestore logo + French flag' },
  { id: 10, title: 'First Startup: Play2Speak', content: "Madrid. Co-founded Play2Speak (AI &amp; VR). Ambitious, cool tech, but too early. No market fit. Closed in 2019.", colors: ['#30cfd0', '#330867', '#7028e4'], imageUrl: '/images/backgrounds/10.webp', imagePrompt: 'VR Headset' },
  { id: 11, title: 'Remote Life & Vitoria', content: "Cadiz, then Polystream remotely. Finally settled in Vitoria, North of Spain. This is home now.", colors: ['#fbc2eb', '#a6c1ee', '#96e6a1'], imageUrl: '/images/backgrounds/11.webp', imagePrompt: 'Serene beach' },
  { id: 12, title: 'The Rollercoaster (2023-2024)', content: "Ambient shut down. Tried to launch Backdrop. Failed to raise capital. High risk, high learnings.", colors: ['#ff758c', '#ff7eb3', '#2c3e50'], imageUrl: '/images/backgrounds/12.webp', imagePrompt: 'Rollercoaster / Shutdown' },
  { id: 13, title: 'Why Nilo?', content: "Because ideas are cheap. Nuno builds. He builds teams, cap tables, startups. We won't just dream, we will make it happen.", colors: ['#4facfe', '#00f2fe', '#fff'], imageUrl: '/images/backgrounds/13.webp', imagePrompt: 'Nilo Logo' },
  { id: 14, title: 'The Prey', content: "I have a specific mindset: I don't lose the prey until it dies. Perseverance is my engine. I don't give up until it's solved.", colors: ['#f093fb', '#f5576c', '#434343'], imageUrl: '/images/backgrounds/14.webp', imagePrompt: 'Lion or predator' },
  { id: 15, title: 'Anti-Multitasking', content: "I cannot multitask. It feels superficial. I need to go down the rabbit hole. Let me focus on one thing, and I will master it.", colors: ['#43e97b', '#38f9d7', '#000'], imageUrl: '/images/backgrounds/15.webp', imagePrompt: 'Headphones / Tunnel vision' },
  { id: 16, title: 'Communication Style', content: "I am direct. I value efficiency. If you think I'm wrong, tell me. I love being wrong. It means I’ve learned something.", colors: ['#fa709a', '#fee140', '#fff'], imageUrl: '/images/backgrounds/16.webp', imagePrompt: 'Direct arrow' },
  { id: 17, title: 'The Joy of Being Wrong', content: "Admitting I am wrong is liberating. No ego attached. Logic leads.", colors: ['#8ec5fc', '#e0c3fc', '#fff'], imageUrl: '/images/backgrounds/17.webp', imagePrompt: 'Dropping weight' },
  { id: 18, title: 'Ownership is Caring', content: "If you own a feature, you care about it. I want to collaborate and help you own your part of the puzzle.", colors: ['#fccb90', '#d57eeb', '#e0c3fc'], imageUrl: '/images/backgrounds/18.webp', imagePrompt: 'Handshake / Puzzle' },
  { id: 19, title: 'The Next Level', content: "My life is now in Vitoria. The travel map slowed down, but the building is stronger. Still that kid in the treehouse, just building digital worlds.", colors: ['#e0c3fc', '#8ec5fc', '#96e6a1'], imageUrl: '/images/backgrounds/19.webp', imagePrompt: 'Child drawing / Controller' },
  { id: 20, title: "Let's Build.", content: "I am here to execute, to focus, and to empower you. Let's own the space together, Nilonians.", colors: ['#000000', '#434343', '#ffffff'], imageUrl: '/images/backgrounds/20.webp', imagePrompt: "Text: Let's Build" }
]

// --- SVG GENERATOR (To create punchy watercolour effects without external images) ---
const generateWatercolourSVG = (colors: string[], index: number) => {
  const c1 = colors[0] || '#ccc'
  const c2 = colors[1] || '#eee'
  const c3 = colors[2] || '#fff'

  const seed = (index * 9301 + 49297) % 233280

  return `data:image/svg+xml;utf8,` + encodeURIComponent(
    `
    <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <defs>
        <filter id="watercolour-${index}">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" result="noise" />
          <!-- Reduced displacement for a more focused, less distorted look -->
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
          <!-- Removed Gaussian blur so backgrounds stay sharp and focused -->
        </filter>
        <linearGradient id="grad-${index}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${c1};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${c2};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${c3};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="${c1}" opacity="0.3"/>
      <g filter="url(#watercolour-${index})">
        <circle cx="${20 + (seed % 60)}%" cy="${20 + (seed % 50)}%" r="40%" fill="url(#grad-${index})" opacity="0.8" />
        <circle cx="${60 + (seed % 30)}%" cy="${60 + (seed % 30)}%" r="35%" fill="${c2}" opacity="0.6" />
        <circle cx="${40 + (seed % 50)}%" cy="${50 + (seed % 40)}%" r="30%" fill="${c3}" opacity="0.5" />
      </g>
      <rect width="100%" height="100%" fill="url(#grad-${index})" style="mix-blend-mode: overlay; opacity: 0.3" />
    </svg>
    `
  )
}

export default function PresentationApp() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0)
  const [showScript, setShowScript] = useState<boolean>(false)
  const [isScrolling, setIsScrolling] = useState<boolean>(false)
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false)
  const [countdown, setCountdown] = useState<number>(20)

  const currentSlide = slides[currentSlideIndex]
  const totalSlides = slides.length

  // Handle Navigation
  const changeSlide = (direction: 'next' | 'prev') => {
    if (direction === 'next' && currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex((prev: number) => prev + 1)
    } else if (direction === 'prev' && currentSlideIndex > 0) {
      setCurrentSlideIndex((prev: number) => prev - 1)
    }
    if (isPresentationMode) {
      setCountdown(20)
    }
  }

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = (e as KeyboardEvent).key
      if (key === ' ') {
        e.preventDefault()
        setIsPresentationMode((prev) => !prev)
        setCountdown(20)
      } else if (key === 'ArrowDown' || key === 'ArrowRight') {
        changeSlide('next')
      } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
        changeSlide('prev')
      } else if (key.toLowerCase() === 's') {
          setShowScript((prev: boolean) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlideIndex])

  // Scroll wheel debounce
  useEffect(() => {
    let timeout: any
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return
      setIsScrolling(true)
      if (e.deltaY > 0) {
        changeSlide('next')
      } else {
        changeSlide('prev')
      }

      timeout = setTimeout(() => setIsScrolling(false), 800)
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => {
      window.removeEventListener('wheel', handleWheel)
      clearTimeout(timeout)
    }
  }, [currentSlideIndex, isScrolling])

  // Presentation mode auto-advance
  useEffect(() => {
    if (!isPresentationMode) return

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          changeSlide('next')
          return 20
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPresentationMode, currentSlideIndex])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900 text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* BACKGROUND LAYER */}
          <div className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out">
        {slides.map((slide, index) => (
            <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentSlideIndex ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url('${slide.imageUrl}'), url('${generateWatercolourSVG(slide.colors, index)}')`,
              backgroundSize: 'cover, cover',
              backgroundPosition: 'center, center',
            }}
          >
            {/* Keep a subtle dark overlay for legibility, remove the blur so background remains sharp */}
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ))}
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 flex w-full h-full">
        {/* LEFT NAVIGATION */}
        <div className="w-24 md:w-32 h-full flex flex-col justify-center items-center space-y-6 pl-4 md:pl-8">
          <div className="relative h-3/4 w-full flex flex-col items-center justify-center mask-gradient-vertical overflow-hidden">
            <div
              className="flex flex-col items-center space-y-8 transition-transform duration-700 ease-spring"
              style={{ transform: `translateY(calc(50vh - ${currentSlideIndex * 80 - 40}px))` }}
            >
              {slides.map((slide, index) => {
                const isActive = index === currentSlideIndex
                const opacity = isActive ? 1 : 0.7
                const borderWidth = '0px'
                const shadowIntensity = isActive ? '0 0 20px rgba(255,255,255,0.8)' : '0 0 12px rgba(255,255,255,0.4)'

                return (
                  <div key={slide.id} onClick={() => setCurrentSlideIndex(index)} className="cursor-pointer transition-all duration-500 ease-out relative group" style={{ opacity, zIndex: totalSlides }}>
                    <div className="w-16 h-16 rounded-full overflow-hidden border-white transition-all duration-300" style={{ backgroundImage: `url('${generateWatercolourSVG(slide.colors, index)}')`, backgroundSize: 'cover', borderWidth, boxShadow: shadowIntensity }}>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div className="flex-1 h-full flex flex-col justify-center px-8 md:px-24 lg:px-32 relative">
          <div key={currentSlide.id} className="animate-slide-up">
            <div className="mb-6 p-2 border-white/30 bg-white/10 rounded-r-2xl rounded-l-2xl max-w-4xl">
              <div className="text-white/70 text-8xl md:text-9xl font-bold absolute -top-20 -left-12 select-none z-[-1] font-handwritten">{currentSlide.id < 10 ? `0${currentSlide.id}` : currentSlide.id}</div>
              <h1 className="font-handwritten text-5xl md:text-7xl font-bold mb-8 ml-10 leading-tight drop-shadow-lg text-white">{currentSlide.title}</h1>
            </div>
          </div>
        </div>

        {/* RIGHT DECORATIVE ELEMENTS (Glass Panels) */}
        <div className="hidden lg:flex w-48 h-full items-center justify-center space-x-4 pr-10 opacity-60">
          <div className="w-12 h-3/4 rounded-full bg-gradient-to-b from-white/5 to-white/20 border border-white/10 shadow-2xl transform translate-y-12"></div>
          <div className="w-12 h-2/3 rounded-full bg-gradient-to-b from-white/5 to-white/20 border border-white/10 shadow-2xl"></div>
          <div className="w-12 h-4/5 rounded-full bg-gradient-to-b from-white/5 to-white/20 border border-white/10 shadow-2xl transform -translate-y-12"></div>
        </div>
      </div>

      {/* SCRIPT OVERLAY (Bottom) */}
      <div className={`fixed bottom-0 left-0 w-full transition-transform duration-500 ease-in-out z-50 ${showScript ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="bg-black/90 text-white p-8 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-gray-700">
          <div className="max-w-4xl mx-auto flex gap-6">
            <div className="text-pink-500 mt-1">
              <Mic size={24} />
            </div>
            <div>
              <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2 font-bold">Speaker Script</h3>
              <p className="text-xl md:text-2xl leading-relaxed font-light font-serif text-gray-100">{currentSlide.content}</p>
            </div>
          </div>
          <button onClick={() => setShowScript(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white">
            <ChevronDown />
          </button>
        </div>
      </div>

      {/* TOGGLE HINT */}
      <div className={`fixed bottom-4 right-4 z-50 pointer-events-none transition-opacity duration-300 opacity-70`}>
        <div className="flex items-center gap-4 bg-black/50 px-3 py-1.5 rounded-full text-xs text-gray-300 border border-white/10">
          <div className="flex items-center gap-2">
            <Info size={14} />
            <span>Press <strong>S</strong> for script</span>
          </div>
          {isPresentationMode && (
            <div className="text-white/40 font-light tracking-wider border-l border-white/10 pl-3">
              {String(countdown).padStart(2, '0')}s
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .ease-spring { transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); }
        .mask-gradient-vertical { mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent); -webkit-mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent); }
      `}</style>
    </div>
  )
}
