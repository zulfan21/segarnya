import { useState, useEffect, useRef, useCallback } from 'react'
import confetti from 'canvas-confetti'
import {
  Menu,
  X,
  ShoppingCart,
  Droplets,
  Leaf,
  Sparkles,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Phone,
  Instagram,
  MessageCircle,
  CheckCircle2,
  XCircle,
  MapPin,
  Clock,
  Mail,
  ExternalLink,
  Zap,
  ShieldCheck,
  Truck,
  Award,
  Users,
  ThumbsUp,
} from 'lucide-react'

/* ===== DATA ===== */
const FLAVORS = [
  {
    id: 1,
    name: 'Mango Bliss',
    tagline: 'Manis \u0026 Segar',
    description: 'Perpaduan sempurna antara mangga matang pilihan dan sentuhan jeruk yang menyegarkan. Rasa manis alami tanpa tambahan gula!',
    price: 'Rp 18.000',
    color: 'bg-gradient-to-br from-amber-400 to-orange-500',
    image: '/mango-juice.jpg',
  },
  {
    id: 2,
    name: 'Strawberry Fresh',
    tagline: 'Asam Manis',
    description: 'Stroberi segar dari petani lokal dengan keseimbangan rasa asam dan manis yang pas. Diperkaya dengan vitamin C alami!',
    price: 'Rp 20.000',
    color: 'bg-gradient-to-br from-rose-400 to-red-500',
    image: '/strawberry-juice.jpg',
  },
  {
    id: 3,
    name: 'Green Apple Zest',
    tagline: 'Renyah \u0026 Menyegarkan',
    description: 'Apel hijau premium dengan sensasi renyah dan rasa segar yang melekat. Minuman sempurna untuk hari-hari panas!',
    price: 'Rp 18.000',
    color: 'bg-gradient-to-br from-lime-400 to-green-500',
    image: '/apple-juice.jpg',
  },
]

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dewi Kartika',
    role: 'Pelanggan Setia',
    text: 'Segarnya benar-benar beda! Rasa buahnya terasa alami, tidak terlalu manis, dan bikin ketagihan. Anak-anakku juga suka banget!',
    rating: 5,
    avatar: 'DK',
    color: 'bg-amber-500',
  },
  {
    id: 2,
    name: 'Rizky Pratama',
    role: 'Pengusaha Kafe',
    text: 'Sebagai pemilik kafe, saya sangat selektif memilih produk. Segarnya konsisten kualitasnya dan pelanggan kafe saya selalu positif!',
    rating: 5,
    avatar: 'RP',
    color: 'bg-sky-500',
  },
  {
    id: 3,
    name: 'Maya Sari',
    role: 'Ibu Rumah Tangga',
    text: 'Akhirnya nemu minuman sehat yang disukai seluruh keluarga. Bahan alaminya bikin tenang, harganya juga terjangkau.',
    rating: 5,
    avatar: 'MS',
    color: 'bg-rose-500',
  },
]

const STATS = [
  { icon: Users, value: '50K+', label: 'Pelanggan Puas' },
  { icon: Leaf, value: '100%', label: 'Bahan Alami' },
  { icon: Award, value: '12', label: 'Varian Rasa' },
  { icon: Truck, value: '24jam', label: 'Pengiriman' },
]

/* ===== ORDER MODAL ===== */
function OrderModal({ product, onClose }: { product: typeof FLAVORS[0] | null; onClose: () => void }) {
  if (!product) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`${product.color} p-6 text-white relative`}>
          <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white btn-bounce">
            <XCircle size={24} />
          </button>
          <img src={product.image} alt={product.name} className="w-32 h-32 object-contain mx-auto mb-3 drop-shadow-lg" />
          <h3 className="text-2xl font-bold text-center">{product.name}</h3>
          <p className="text-white/80 text-center text-sm">{product.tagline}</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Harga</span>
            <span className="text-2xl font-bold">{product.price}</span>
          </div>
          <p className="text-sm text-muted-foreground">{product.description}</p>
          <div className="space-y-2 pt-2">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Segarnya!%20Saya%20ingin%20pesan%20"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-500 text-white rounded-xl font-semibold btn-bounce hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={20} />
              Pesan via WhatsApp
            </a>
            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 border border-border rounded-xl font-medium text-muted-foreground hover:bg-muted transition-colors"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ===== SUCCESS TOAST ===== */
function SuccessToast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] bg-black text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 modal-in">
      <CheckCircle2 size={18} className="text-green-400" />
      <span className="font-medium text-sm">{message}</span>
    </div>
  )
}

/* ===== NAVIGATION ===== */
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Produk', href: '#produk' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Testimoni', href: '#testimoni' },
    { label: 'Kontak', href: '#kontak' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-300 ${scrolled ? 'nav-blur bg-white/80 shadow-soft py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cobalt to-skyblue flex items-center justify-center">
            <Droplets size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Segarnya</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-black transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#kontak"
          className="hidden md:flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium btn-bounce hover:bg-cobalt transition-colors"
        >
          Pesan Sekarang
          <ArrowRight size={16} />
        </a>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border shadow-lg">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-sm font-medium text-muted-foreground hover:text-black"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-full text-sm font-medium mt-3"
              onClick={() => setMobileOpen(false)}
            >
              Pesan Sekarang
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ===== HERO SECTION ===== */
function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-8 text-center md:text-left">
          <div className="hero-badge inline-flex items-center gap-2 bg-lemon/30 text-cobalt px-4 py-2 rounded-full text-sm font-semibold border border-lemon/50">
            <Sparkles size={16} />
            100% Bahan Alami
          </div>
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Nikmati{' '}
            <span className="text-cobalt">Kesegaran</span>
            <br />
            dalam Setiap
            <br />
            Tegukan
          </h1>
          <p className="hero-desc text-lg text-muted-foreground max-w-md mx-auto md:mx-0 leading-relaxed">
            Minuman segar dari buah-buahan pilihan terbaik. Tanpa pengawet, tanpa pemanis buatan — cuma rasa alami yang bikin hari-harimu lebih segar!
          </p>
          <div className="hero-cta flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#produk"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold btn-bounce hover:bg-cobalt transition-colors"
            >
              Lihat Produk
              <ArrowRight size={18} />
            </a>
            <a
              href="#keunggulan"
              className="inline-flex items-center gap-2 bg-white border border-border text-black px-8 py-4 rounded-full font-semibold btn-bounce hover:bg-muted transition-colors"
            >
              Kenapa Kami?
            </a>
          </div>
          <div className="hero-cta flex items-center gap-6 justify-center md:justify-start pt-2">
            {STATS.slice(0, 3).map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image relative flex items-center justify-center">
          <div className="hero-float relative">
            <div className="absolute inset-0 bg-gradient-to-br from-lemon/20 to-cobalt/10 rounded-full blur-3xl scale-110" />
            <img
              src="/hero-juices.jpg"
              alt="Segarnya Juice Collection"
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl"
            />
          </div>
          {/* Decorative dots */}
          <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-lemon" />
          <div className="absolute bottom-20 right-10 w-6 h-6 rounded-full bg-cobalt/20" />
          <div className="absolute top-1/2 right-0 w-3 h-3 rounded-full bg-fresh" />
        </div>
      </div>
    </section>
  )
}

/* ===== FLAVOR CARDS SECTION ===== */
function FlavorSection({ onOrder }: { onOrder: (f: typeof FLAVORS[0]) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal')
            els.forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 120)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="produk" className="py-24 md:py-32" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-cobalt font-semibold text-sm mb-4">
            <Heart size={16} />
            Pilihan Rasa
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Tiga Rasa,{' '}
            <span className="text-cobalt">Satu Kesegaran</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Setiap varian diracik dengan cinta menggunakan buah segar berkualitas premium. Pilih favoritmu!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FLAVORS.map((flavor, i) => (
            <div
              key={flavor.id}
              className={`reveal reveal-delay-${i + 1} group bg-white rounded-3xl border border-border overflow-hidden shadow-soft hover:shadow-card transition-all duration-300`}
            >
              <div className={`${flavor.color} p-6 relative overflow-hidden`}>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {flavor.tagline}
                </div>
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className="w-full h-48 object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{flavor.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{flavor.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-cobalt">{flavor.price}</span>
                  <button
                    onClick={() => onOrder(flavor)}
                    className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold btn-bounce hover:bg-cobalt transition-colors"
                  >
                    <ShoppingCart size={16} />
                    Pesan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== CONTENT FLOW SECTION ===== */
function ContentFlowSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 150)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Leaf,
      title: '100% Bahan Alami',
      desc: 'Kami hanya menggunakan buah segar berkualitas dari petani lokal. Tanpa pengawet, tanpa pewarna buatan.',
      color: 'text-green-500',
      bg: 'bg-green-50',
    },
    {
      icon: ShieldCheck,
      title: 'Proses Higienis',
      desc: 'Setiap botol diproduksi dengan standar kebersihan tertinggi di fasilitas bersertifikat. Aman untuk keluarga!',
      color: 'text-sky-500',
      bg: 'bg-sky-50',
    },
    {
      icon: Zap,
      title: 'Nutrisi Terjaga',
      desc: 'Teknologi cold-press menjaga vitamin dan mineral tetap utuh. Segar dari alam, langsung ke botolmu.',
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      icon: ThumbsUp,
      title: 'Rasa Autentik',
      desc: 'Tidak ada pemanis buatan. Rasa manis dan segar yang kamu rasakan 100% dari buah asli.',
      color: 'text-rose-500',
      bg: 'bg-rose-50',
    },
  ]

  return (
    <section id="keunggulan" className="py-24 md:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 text-cobalt font-semibold text-sm mb-4">
                <Sparkles size={16} />
                Keunggulan Kami
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Dari Alam,{' '}
                <span className="text-cobalt">Untukmu</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Kami percaya bahwa minuman terbaik datang dari bahan-bahan terbaik. Itulah mengapa setiap tetes Segarnya dibuat dengan standar kualitas tertinggi.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((f, i) => (
                <div key={i} className={`reveal reveal-delay-${i + 1} flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors`}>
                  <div className={`${f.bg} w-12 h-12 rounded-xl flex items-center justify-center shrink-0`}>
                    <f.icon size={24} className={f.color} />
                  </div>
                  <div>
                    <h4 className="font-semibold">{f.title}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative">
            <div className="relative bg-gradient-to-br from-lemon/30 to-cobalt/10 rounded-3xl p-8 md:p-12">
              <img
                src="/hero-juices.jpg"
                alt="Segarnya Products"
                className="w-full rounded-2xl shadow-elevated"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-green-500" />
                </div>
                <div>
                  <div className="font-bold text-sm">Tersertifikasi</div>
                  <div className="text-xs text-muted-foreground">Halal &amp; BPOM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===== PRODUCT CARDS SECTION ===== */
function ProductCardsSection({ onOrder }: { onOrder: (f: typeof FLAVORS[0]) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 200)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-muted/30" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Pilih <span className="text-cobalt">Favoritmu</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Setiap varian punya karakter unik. Coba semua dan temukan yang paling cocok untuk selera Anda!
          </p>
        </div>

        <div className="space-y-8">
          {FLAVORS.map((flavor, i) => (
            <div
              key={flavor.id}
              className={`reveal reveal-delay-${i + 1} product-perspective`}
            >
              <div className={`product-inner bg-white rounded-3xl border border-border overflow-hidden shadow-soft`}>
                <div className={`grid md:grid-cols-2 gap-0 ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}>
                  <div className={`${flavor.color} p-8 md:p-12 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
                    </div>
                    <img
                      src={flavor.image}
                      alt={flavor.name}
                      className="w-full max-w-xs relative z-10 drop-shadow-xl hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center space-y-5">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-cobalt/10 text-cobalt px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        <Star size={12} />
                        Best Seller
                      </div>
                      <h3 className="text-2xl md:text-3xl font-extrabold">{flavor.name}</h3>
                      <p className="text-muted-foreground mt-2 leading-relaxed">{flavor.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-medium">
                        <Leaf size={12} /> Alami
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-xs font-medium">
                        <Sparkles size={12} /> Segar
                      </span>
                      <span className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 px-3 py-1.5 rounded-full text-xs font-medium">
                        <ShieldCheck size={12} /> BPOM
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-3xl font-extrabold text-cobalt">{flavor.price}</span>
                      <button
                        onClick={() => onOrder(flavor)}
                        className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-semibold btn-bounce hover:bg-cobalt transition-colors"
                      >
                        <ShoppingCart size={18} />
                        Pesan Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== TESTIMONIALS SECTION ===== */
function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 150)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length)
  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section id="testimoni" className="py-24 md:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-cobalt font-semibold text-sm mb-4">
            <Heart size={16} />
            Testimoni
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Apa Kata <span className="text-cobalt">Mereka?</span>
          </h2>
        </div>

        <div className="reveal max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-lemon/20 to-cobalt/10 rounded-3xl p-8 md:p-12 relative">
            <div className="flex justify-center mb-6">
              <div className={`w-16 h-16 rounded-full ${TESTIMONIALS[active].color} flex items-center justify-center text-white text-xl font-bold`}>
                {TESTIMONIALS[active].avatar}
              </div>
            </div>
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: TESTIMONIALS[active].rating }).map((_, i) => (
                <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-center text-lg leading-relaxed mb-6 italic">
              &ldquo;{TESTIMONIALS[active].text}&rdquo;
            </p>
            <div className="text-center">
              <div className="font-bold">{TESTIMONIALS[active].name}</div>
              <div className="text-sm text-muted-foreground">{TESTIMONIALS[active].role}</div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center btn-bounce hover:bg-muted transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center btn-bounce hover:bg-muted transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===== CTA / CONTACT SECTION ===== */
function CTASection({ onConfetti }: { onConfetti: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 150)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="kontak" className="py-24 md:py-32 bg-gradient-to-br from-cobalt to-skyblue text-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="reveal text-3xl md:text-5xl font-extrabold tracking-tight">
              Siap Merasakan Kesegarannya?
            </h2>
            <p className="reveal reveal-delay-1 text-white/80 text-lg leading-relaxed">
              Pesan sekarang dan nikmati minuman segar langsung di depan pintu Anda. Pengiriman cepat, harga terjangkau!
            </p>
            <div className="reveal reveal-delay-2 flex flex-wrap gap-4">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Segarnya!%20Saya%20ingin%20pesan%20minuman%20segarnya"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onConfetti}
                className="inline-flex items-center gap-2 bg-lemon text-black px-8 py-4 rounded-full font-bold btn-bounce hover:bg-white transition-colors"
              >
                <Phone size={20} />
                Hubungi Kami
              </a>
              <a
                href="#produk"
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold btn-bounce hover:bg-white/30 transition-colors"
              >
                <ShoppingCart size={20} />
                Lihat Produk
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-2 space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MapPin size={22} />
              </div>
              <div>
                <div className="font-semibold">Lokasi</div>
                <div className="text-sm text-white/70">Jl. Segar No. 123, Jakarta Selatan</div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Clock size={22} />
              </div>
              <div>
                <div className="font-semibold">Jam Operasional</div>
                <div className="text-sm text-white/70">Senin - Minggu: 08.00 - 21.00 WIB</div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail size={22} />
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-sm text-white/70">hello@segarnya.id</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1 space-y-4">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cobalt to-skyblue flex items-center justify-center">
                <Droplets size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold">Segarnya</span>
            </a>
            <p className="text-sm text-white/60 leading-relaxed">
              Minuman segar dari bahan alami pilihan. Nikmati kesegaran dalam setiap tegukan!
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Menu</h4>
            <ul className="space-y-2">
              {['Home', 'Produk', 'Keunggulan', 'Testimoni', 'Kontak'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-sm text-white/60 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produk</h4>
            <ul className="space-y-2">
              {FLAVORS.map((f) => (
                <li key={f.id}>
                  <a href="#produk" className="text-sm text-white/60 hover:text-white transition-colors">
                    {f.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Ikuti Kami</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cobalt transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-sky-500 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Segarnya. Semua hak dilindungi. Dibuat dengan{' '}
            <Heart size={12} className="inline text-rose-500" /> untuk Indonesia.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ===== MARQUEE BANNER ===== */
function MarqueeBanner() {
  const items = [
    '100% Bahan Alami',
    'Tanpa Pengawet',
    'Cold-Pressed',
    'Segar Setiap Hari',
    'Pengiriman Cepat',
    'Harga Terjangkau',
    'BPOM Certified',
    'Halal',
  ]

  return (
    <div className="bg-lemon py-3 overflow-hidden">
      <div className="flex whitespace-nowrap marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-6 text-sm font-semibold text-black/70">
            <Droplets size={14} className="text-cobalt" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ===== STATS BANNER ===== */
function StatsBanner() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-16 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} text-center p-6 rounded-2xl bg-muted/30`}>
              <s.icon size={28} className="mx-auto mb-3 text-cobalt" />
              <div className="text-2xl md:text-3xl font-extrabold">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===== MAIN APP ===== */
export default function App() {
  const [orderProduct, setOrderProduct] = useState<typeof FLAVORS[0] | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const handleOrder = useCallback((product: typeof FLAVORS[0]) => {
    setOrderProduct(product)
  }, [])

  const handleConfetti = useCallback(() => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#F5FF00', '#0F4CFF', '#4CD7A2', '#FF8F50'],
    })
    setToast('Pesanan berhasil dibuat!')
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <MarqueeBanner />
      <FlavorSection onOrder={handleOrder} />
      <ContentFlowSection />
      <ProductCardsSection onOrder={handleOrder} />
      <StatsBanner />
      <TestimonialsSection />
      <CTASection onConfetti={handleConfetti} />
      <Footer />

      {orderProduct && <OrderModal product={orderProduct} onClose={() => setOrderProduct(null)} />}
      {toast && <SuccessToast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
