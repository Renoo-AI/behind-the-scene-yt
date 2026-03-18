import { useEffect, useRef, useState } from 'react'
import { 
  Play, 
  Youtube, 
  Twitter, 
  Instagram, 
  ArrowRight, 
  ShieldAlert, 
  FileText, 
  Users, 
  Gavel,
  ChevronRight,
  Mail
} from 'lucide-react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-scam-black text-scam-white">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-scam-black/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}>
        <div className="w-full px-6 lg:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-scam-red" />
            <span className="font-sora font-bold text-lg tracking-tight">BEHIND THE SCAM</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('cases')} className="nav-link">Cases</button>
            <button onClick={() => scrollToSection('breakdown')} className="nav-link">Breakdown</button>
            <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
            <button onClick={() => scrollToSection('newsletter')} className="nav-link">Newsletter</button>
          </div>
          
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-scam-red text-scam-black px-4 py-2 rounded-sm font-sora font-semibold text-sm transition-all duration-300 hover:brightness-110"
          >
            <Youtube className="w-4 h-4" />
            <span className="hidden sm:inline">Subscribe</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/case01-hero.jpg" 
            alt="Behind The Scam" 
            className="w-full h-full object-cover scale-105 animate-scale-in"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-scam-black/90 via-scam-black/70 to-scam-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-scam-black via-transparent to-scam-black/30" />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 w-full px-6 lg:px-12 pt-32 pb-20">
          <div className="max-w-4xl">
            {/* Case Label */}
            <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <span className="section-label">YouTube Channel</span>
              <div className="w-16 h-[2px] bg-scam-red" />
            </div>
            
            {/* Main Headline */}
            <h1 className="font-sora font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
              Behind<br />
              <span className="text-scam-red">The Scam</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-scam-gray font-light max-w-xl mb-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              The Truth Behind Every Scam
            </p>
            
            {/* Description */}
            <p className="text-base text-scam-gray/80 max-w-lg mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}>
              Exposing the psychology, tactics, and real stories behind the world's most fascinating frauds. From fake heiresses to crypto collapses.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Watch Latest Video
              </a>
              <button 
                onClick={() => scrollToSection('cases')}
                className="btn-outline flex items-center gap-2"
              >
                Explore Cases
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            {/* Meta Info */}
            <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
              <div>
                <p className="font-mono text-xs text-scam-gray uppercase tracking-widest mb-1">Content Type</p>
                <p className="font-sora font-semibold">True Crime Documentary</p>
              </div>
              <div>
                <p className="font-mono text-xs text-scam-gray uppercase tracking-widest mb-1">Focus</p>
                <p className="font-sora font-semibold">Fraud & Scams</p>
              </div>
              <div>
                <p className="font-mono text-xs text-scam-gray uppercase tracking-widest mb-1">Format</p>
                <p className="font-sora font-semibold">Weekly Episodes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section id="featured" className="relative py-24 lg:py-32 bg-scam-black">
        <div className="w-full px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="section-label">Featured Episode</span>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>
          
          {/* Featured Video Card */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Video Thumbnail */}
            <div className="relative group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-card">
                <img 
                  src="/images/case01-portrait.jpg" 
                  alt="Featured Video" 
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-scam-black/40 transition-opacity duration-300 group-hover:bg-scam-black/30" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-scam-red rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-glow">
                    <Play className="w-8 h-8 text-scam-black ml-1" fill="currentColor" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-scam-black/80 px-3 py-1 rounded-sm font-mono text-sm">
                  24:32
                </div>
              </div>
            </div>
            
            {/* Video Info */}
            <div className="lg:pl-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-scam-red text-scam-black text-xs font-mono uppercase tracking-wider px-2 py-1 rounded-sm">New</span>
                <span className="text-scam-gray font-mono text-sm">Case 01</span>
              </div>
              
              <h2 className="font-sora font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">
                The Fake Heiress
              </h2>
              
              <p className="text-scam-gray text-lg leading-relaxed mb-6">
                How Anna Sorokin, a 25-year-old Russian-German woman, convinced New York's elite that she was a wealthy German heiress worth $60 million. She lived in luxury hotels, dined at the finest restaurants, and almost secured a $22 million loan—forging bank documents and faking wire transfers along the way.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-scam-charcoal border border-white/10 rounded-full text-sm text-scam-gray">Social Fraud</span>
                <span className="px-4 py-2 bg-scam-charcoal border border-white/10 rounded-full text-sm text-scam-gray">NYC</span>
                <span className="px-4 py-2 bg-scam-charcoal border border-white/10 rounded-full text-sm text-scam-gray">2013-2017</span>
              </div>
              
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Youtube className="w-5 h-5" />
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scam Breakdown Section */}
      <section id="breakdown" className="relative py-24 lg:py-32 bg-scam-charcoal">
        <div className="w-full px-6 lg:px-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="section-label mb-4 block">How The Scam Worked</span>
            <h2 className="font-sora font-bold text-4xl sm:text-5xl lg:text-6xl mb-6">
              The Breakdown
            </h2>
            <p className="text-scam-gray text-lg">
              Every scam follows a pattern. Understanding the tactics helps you spot them before it's too late.
            </p>
          </div>
          
          {/* Breakdown Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Setup Card */}
            <div className="card-dark p-8 hover-lift group">
              <div className="w-14 h-14 bg-scam-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-scam-red/20 transition-colors">
                <FileText className="w-7 h-7 text-scam-red" />
              </div>
              <div className="font-mono text-xs text-scam-red uppercase tracking-widest mb-3">Phase 01</div>
              <h3 className="font-sora font-bold text-2xl mb-4">The Setup</h3>
              <p className="text-scam-gray leading-relaxed">
                Create a convincing backstory. Anna forged bank documents, rented private jets, and crafted an elaborate persona as "Anna Delvey," a German heiress with a $60 million trust fund.
              </p>
            </div>
            
            {/* Manipulation Card */}
            <div className="card-dark p-8 hover-lift group">
              <div className="w-14 h-14 bg-scam-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-scam-red/20 transition-colors">
                <Users className="w-7 h-7 text-scam-red" />
              </div>
              <div className="font-mono text-xs text-scam-red uppercase tracking-widest mb-3">Phase 02</div>
              <h3 className="font-sora font-bold text-2xl mb-4">Manipulation</h3>
              <p className="text-scam-gray leading-relaxed">
                Build trust through social proof. Anna networked with NYC's elite, stayed at luxury hotels, and convinced friends to pay for dinners and trips while she "waited for wire transfers."
              </p>
            </div>
            
            {/* Execution Card */}
            <div className="card-dark p-8 hover-lift group">
              <div className="w-14 h-14 bg-scam-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-scam-red/20 transition-colors">
                <ShieldAlert className="w-7 h-7 text-scam-red" />
              </div>
              <div className="font-mono text-xs text-scam-red uppercase tracking-widest mb-3">Phase 03</div>
              <h3 className="font-sora font-bold text-2xl mb-4">Execution</h3>
              <p className="text-scam-gray leading-relaxed">
                Exploit the system. She submitted fake wire transfer confirmations, opened credit lines based on forged documents, and convinced a bank to loan her $100,000 with fake collateral.
              </p>
            </div>
            
            {/* Outcome Card */}
            <div className="card-dark p-8 hover-lift group">
              <div className="w-14 h-14 bg-scam-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-scam-red/20 transition-colors">
                <Gavel className="w-7 h-7 text-scam-red" />
              </div>
              <div className="font-mono text-xs text-scam-red uppercase tracking-widest mb-3">Phase 04</div>
              <h3 className="font-sora font-bold text-2xl mb-4">Outcome</h3>
              <p className="text-scam-gray leading-relaxed">
                The house of cards collapses. When bills came due and wires never arrived, the truth emerged. Anna was arrested, convicted of theft and grand larceny, and sentenced to 4-12 years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More Cases Section */}
      <section id="cases" className="relative py-24 lg:py-32 bg-scam-black">
        <div className="w-full px-6 lg:px-12">
          {/* Section Header */}
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="section-label mb-4 block">More Episodes</span>
              <h2 className="font-sora font-bold text-4xl sm:text-5xl">
                Other Cases
              </h2>
            </div>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-scam-red font-sora font-semibold hover:gap-3 transition-all"
            >
              View All
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
          
          {/* Cases Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Case 2 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-5">
                <img 
                  src="/images/case02-hero.jpg" 
                  alt="The Crypto Castle" 
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-scam-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-scam-red text-scam-black text-xs font-mono uppercase tracking-wider px-2 py-1 rounded-sm">Case 02</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 bg-scam-red rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-scam-black ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </div>
              <h3 className="font-sora font-bold text-xl mb-2 group-hover:text-scam-red transition-colors">The Crypto Castle</h3>
              <p className="text-scam-gray text-sm leading-relaxed">
                A startup house that turned into a multi-million dollar deception. How hype marketing and paid promoters created a cycle of false promises.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs text-scam-gray font-mono">Securities Fraud</span>
                <span className="text-scam-gray">•</span>
                <span className="text-xs text-scam-gray font-mono">SF / Miami</span>
              </div>
            </div>
            
            {/* Case 3 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-5">
                <img 
                  src="/images/case03-hero.jpg" 
                  alt="The Wellness Hoax" 
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-scam-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-scam-red text-scam-black text-xs font-mono uppercase tracking-wider px-2 py-1 rounded-sm">Case 03</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 bg-scam-red rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-scam-black ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </div>
              <h3 className="font-sora font-bold text-xl mb-2 group-hover:text-scam-red transition-colors">The Wellness Hoax</h3>
              <p className="text-scam-gray text-sm leading-relaxed">
                A blood-testing startup that fooled investors, partners, and the public. The device that couldn't deliver on its revolutionary promises.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs text-scam-gray font-mono">Healthcare Fraud</span>
                <span className="text-scam-gray">•</span>
                <span className="text-xs text-scam-gray font-mono">Silicon Valley</span>
              </div>
            </div>
            
            {/* Case 4 - Coming Soon */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-5 bg-scam-charcoal border border-white/5">
                <div className="w-full aspect-video flex items-center justify-center">
                  <div className="text-center">
                    <ShieldAlert className="w-12 h-12 text-scam-gray/30 mx-auto mb-3" />
                    <span className="font-mono text-sm text-scam-gray/50 uppercase tracking-widest">Coming Soon</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-scam-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-white/10 text-scam-white text-xs font-mono uppercase tracking-wider px-2 py-1 rounded-sm">Case 04</span>
                </div>
              </div>
              <h3 className="font-sora font-bold text-xl mb-2 text-scam-gray">The Art Forger</h3>
              <p className="text-scam-gray/60 text-sm leading-relaxed">
                How a master forger fooled the art world for decades, creating works so convincing they hung in museums and sold for millions.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="text-xs text-scam-gray/50 font-mono">Art Fraud</span>
                <span className="text-scam-gray/50">•</span>
                <span className="text-xs text-scam-gray/50 font-mono">Europe</span>
              </div>
            </div>
          </div>
          
          {/* Mobile View All Button */}
          <div className="sm:hidden mt-8 text-center">
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2"
            >
              View All Episodes
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* About / Mission Section */}
      <section id="about" className="relative py-24 lg:py-32 bg-scam-charcoal">
        <div className="w-full px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div>
              <span className="section-label mb-4 block">About The Channel</span>
              <h2 className="font-sora font-bold text-4xl sm:text-5xl mb-6">
                Exposing The Truth
              </h2>
              <p className="text-scam-gray text-lg leading-relaxed mb-6">
                Behind The Scam is a documentary series that dives deep into the world's most fascinating frauds. We don't just tell you what happened—we show you <em>how</em> it happened.
              </p>
              <p className="text-scam-gray leading-relaxed mb-8">
                Every episode breaks down the psychology, the tactics, and the warning signs. From social engineering to financial fraud, we explore the patterns that repeat across scams of all sizes.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-sora font-bold text-3xl text-scam-red mb-1">50+</p>
                  <p className="text-scam-gray text-sm">Cases Covered</p>
                </div>
                <div>
                  <p className="font-sora font-bold text-3xl text-scam-red mb-1">2M+</p>
                  <p className="text-scam-gray text-sm">Subscribers</p>
                </div>
                <div>
                  <p className="font-sora font-bold text-3xl text-scam-red mb-1">Weekly</p>
                  <p className="text-scam-gray text-sm">New Episodes</p>
                </div>
              </div>
            </div>
            
            {/* Right Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="/images/case01-tactics.jpg" 
                    alt="Behind the scenes" 
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="/images/case02-tactics.jpg" 
                    alt="Investigation" 
                    className="w-full aspect-square object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="/images/case02-portrait.jpg" 
                    alt="Research" 
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img 
                    src="/images/case01-outcome.jpg" 
                    alt="Documentation" 
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="relative py-24 lg:py-32 bg-scam-black">
        <div className="w-full px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="section-label mb-4 block">Stay Updated</span>
            <h2 className="font-sora font-bold text-4xl sm:text-5xl mb-6">
              Get The Next Case File First
            </h2>
            <p className="text-scam-gray text-lg mb-10 max-w-2xl mx-auto">
              One email per week. No noise. Just the tactics, the psychology, and the verdict delivered straight to your inbox.
            </p>
            
            {/* Newsletter Form */}
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-scam-gray" />
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full bg-scam-charcoal border border-white/10 rounded-sm pl-12 pr-4 py-4 text-scam-white placeholder:text-scam-gray/50 focus:outline-none focus:border-scam-red transition-colors"
                />
              </div>
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
            
            <p className="text-scam-gray/50 text-sm mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 bg-scam-charcoal border-t border-white/5">
        <div className="w-full px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <ShieldAlert className="w-8 h-8 text-scam-red" />
                <span className="font-sora font-bold text-2xl tracking-tight">BEHIND THE SCAM</span>
              </div>
              <p className="text-scam-gray max-w-md mb-6">
                Exposing the psychology, tactics, and real stories behind the world's most fascinating frauds.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-scam-black border border-white/10 rounded-full flex items-center justify-center text-scam-gray hover:text-scam-red hover:border-scam-red transition-all"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-scam-black border border-white/10 rounded-full flex items-center justify-center text-scam-gray hover:text-scam-red hover:border-scam-red transition-all"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-scam-black border border-white/10 rounded-full flex items-center justify-center text-scam-gray hover:text-scam-red hover:border-scam-red transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="font-sora font-semibold mb-6">Explore</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollToSection('cases')} className="text-scam-gray hover:text-scam-white transition-colors">All Cases</button></li>
                <li><button onClick={() => scrollToSection('breakdown')} className="text-scam-gray hover:text-scam-white transition-colors">Breakdowns</button></li>
                <li><button onClick={() => scrollToSection('about')} className="text-scam-gray hover:text-scam-white transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('newsletter')} className="text-scam-gray hover:text-scam-white transition-colors">Newsletter</button></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-sora font-semibold mb-6">Contact</h4>
              <ul className="space-y-3">
                <li><a href="mailto:hi@behindthescam.com" className="text-scam-gray hover:text-scam-white transition-colors">hi@behindthescam.com</a></li>
                <li><span className="text-scam-gray">For business inquiries</span></li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-scam-gray/50 text-sm">
              © 2026 Behind The Scam. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-scam-gray/50 hover:text-scam-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-scam-gray/50 hover:text-scam-white text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
