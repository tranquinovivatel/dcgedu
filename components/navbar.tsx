"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, Linkedin, ChevronDown } from "lucide-react"

const NAV_LINKS = [
  { name: "Início", href: "/#", external: false },
  { name: "Empresas", href: "/#empresas", external: false },
  { name: "Quem somos", href: "/#sobre", external: false },
  { name: "Vivatel", href: "#", external: true },
  { name: "7Smiles", href: "https://7smiles.vercel.app", external: true }
];

const ctaName = 'Inscrever-se';
const linkedinLink = 'https://www.linkedin.com/in/eng-EvandroFerreira/'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hash, setHash] = useState("")

  /* ===============================
     Scroll lock (mobile menu)
  =============================== */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  /* ===============================
     Fecha menu ao redimensionar
  =============================== */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 650) {
        setMobileOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  /* ===============================
     Pega hash atual do URL
  =============================== */
  useEffect(() => {
    if (typeof window !== "undefined") {
      setHash(window.location.hash || "")
    }
  }, [pathname])

  return (
    <>
      {/* NAVBAR FIXA */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logodcg-edu.png"
              alt="7Smile Logo"
              width={350}
              height={150}
              className="max-h-40 w-auto"
             

            />
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => {
              const isActive = pathname === link.href || pathname + hash === link.href
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative flex items-center gap-1 text-sm font-semibold transition-colors group ${
                    isActive ? "text-7smile-orange" : "text-7smile-blue-dark hover:text-7smile-orange"
                  }`}
                >
                  {link.name}
                  {link.href.startsWith("/#") && <ChevronDown className="h-3 w-3 opacity-50" />}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] bg-7smile-orange transition-all ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              )
            })}

            <div className="h-6 w-px bg-slate-200" />

            <Link
              href={linkedinLink}
              target="_blank"
              className="text-7smile-blue-dark hover:text-7smile-orange transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </Link>

            <Link
              href="/inscricao"
              className="rounded-full bg-7smile-blue-dark px-6 py-2 text-sm font-bold text-white hover:bg-7smile-orange transition-all"
            >
              Inscrever-se
            </Link>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-7smile-blue-dark"
            aria-label="Abrir menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* MOBILE DRAWER */}
      <aside
        className={`fixed inset-y-0 right-0 z-[9999] w-4/5 max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold tracking-wide text-slate-500">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-7smile-blue-dark hover:text-7smile-orange"
              aria-label="Fechar menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Links */}
          <nav className="mt-8 flex flex-col gap-4">
            {NAV_LINKS.map(link => {
              const active = pathname + hash === link.href
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  target={link.external ? "_blank" : "_self"}
                  className={`rounded-lg px-4 py-3 text-lg font-medium transition-colors ${
                    active ? "bg-7smile-orange text-white" : "text-7smile-blue-dark hover:bg-7smile-blue-dark/10"
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}

            <Link
              href="https://www.linkedin.com/in/eng-EvandroFerreira/"
              target="_blank"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-3 text-7smile-blue-dark hover:text-7smile-orange"
            >
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </Link>

            <Link
              href="/inscricao"
              onClick={() => setMobileOpen(false)}
              className="mt-6 rounded-full bg-7smile-blue-dark px-6 py-3 text-center font-bold text-white"
            >
              {ctaName}
            </Link>
          </nav>
        </div>
      </aside>
    </>
  )
}
