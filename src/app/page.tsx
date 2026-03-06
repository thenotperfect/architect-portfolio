'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  Building2,
  Hammer,
  Paintbrush,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  ArrowDown,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

const projects = [
  {
    title: 'Villa am See',
    category: 'Wohnbau',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  },
  {
    title: 'Bürokomplex Mitte',
    category: 'Gewerbebau',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop',
  },
  {
    title: 'Penthouse Zürich',
    category: 'Innenarchitektur',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
  },
  {
    title: 'Stadthaus Modern',
    category: 'Wohnbau',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
  },
  {
    title: 'Galerie Raum',
    category: 'Gewerbebau',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop',
  },
  {
    title: 'Residenz Park',
    category: 'Wohnbau',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
  },
]

const services = [
  { icon: Building2, title: 'Neubau', description: 'Vom Entwurf bis zur Schlüsselübergabe - wir realisieren Ihre Vision.' },
  { icon: Hammer, title: 'Umbau & Sanierung', description: 'Bestehende Räume neu gedacht und zeitgemäss transformiert.' },
  { icon: Paintbrush, title: 'Innenarchitektur', description: 'Harmonische Raumkonzepte die Funktion und Ästhetik vereinen.' },
  { icon: MessageSquare, title: 'Beratung', description: 'Individuelle Beratung für Ihr Bauvorhaben - von der Idee bis zur Umsetzung.' },
]

const stats = [
  { number: '25+', label: 'Jahre Erfahrung' },
  { number: '150+', label: 'Projekte' },
  { number: '40+', label: 'Auszeichnungen' },
  { number: '12', label: 'Architekten' },
]

const navLinks = [
  { href: '#projekte', label: 'Projekte' },
  { href: '#philosophie', label: 'Philosophie' },
  { href: '#leistungen', label: 'Leistungen' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-heading text-lg tracking-widest text-primary font-semibold">
            BAUHAUS
          </a>
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-wider text-text/70 hover:text-primary transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden cursor-pointer text-primary"
            aria-label="Menü öffnen"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-background border-b border-primary/10 px-6 pb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm tracking-wider text-text/70 hover:text-primary transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&h=1080&fit=crop"
            alt="Moderne Architektur"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-text/50" />
        </div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-background/80 text-sm tracking-[0.3em] uppercase mb-4 font-body"
          >
            Architektur & Design
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-heading text-5xl md:text-7xl lg:text-8xl text-white tracking-wider mb-6"
          >
            BAUHAUS
            <br />
            ARCHITEKTEN
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-background/90 text-lg md:text-xl tracking-widest font-light font-body"
          >
            Räume die inspirieren
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="#projekte"
            className="inline-flex items-center gap-2 mt-12 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <ArrowDown size={20} className="animate-bounce" />
          </motion.a>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projekte" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-secondary text-sm tracking-[0.3em] uppercase mb-3">
              Portfolio
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-primary tracking-wider">
              Unsere Projekte
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={fadeUp}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-text/0 group-hover:bg-text/60 transition-colors duration-300 flex items-end">
                  <div className="p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-secondary text-xs tracking-[0.2em] uppercase mb-1">
                      {project.category}
                    </p>
                    <h3 className="font-heading text-xl text-white tracking-wider">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Philosophy / About Section */}
      <section id="philosophie" className="py-24 md:py-32 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeUp}>
              <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-3">
                Philosophie
              </p>
              <h2 className="font-heading text-3xl md:text-5xl text-white tracking-wider mb-8">
                Weniger ist mehr
              </h2>
              <p className="text-white/80 leading-relaxed mb-6 font-body">
                Unsere Architektur folgt dem Prinzip der Reduktion auf das Wesentliche.
                Jeder Raum, jede Linie, jedes Material wird mit Bedacht gewählt - nicht um zu
                beeindrucken, sondern um zu funktionieren und zu inspirieren.
              </p>
              <p className="text-white/80 leading-relaxed font-body">
                Seit über 25 Jahren verbinden wir Schweizer Präzision mit zeitloser Ästhetik.
                Unsere Projekte stehen für klare Formen, nachhaltige Materialien und
                Räume, die den Menschen in den Mittelpunkt stellen.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
                alt="Architektur-Philosophie"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-white/20"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <p className="font-heading text-4xl md:text-5xl text-white mb-2">{stat.number}</p>
                <p className="text-white/60 text-sm tracking-wider uppercase font-body">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="leistungen" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-secondary text-sm tracking-[0.3em] uppercase mb-3">
              Was wir bieten
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-primary tracking-wider">
              Leistungen
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="p-8 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-colors duration-200">
                  <service.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-heading text-lg text-primary tracking-wider mb-3">{service.title}</h3>
                <p className="text-text/70 text-sm leading-relaxed font-body">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <div className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-secondary text-sm tracking-[0.3em] uppercase mb-3">
                Kontakt
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-primary tracking-wider">
                Lassen Sie uns sprechen
              </motion.h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Info */}
              <motion.div variants={fadeUp} className="space-y-8">
                <p className="text-text/80 leading-relaxed font-body">
                  Haben Sie ein Projekt im Sinn? Wir freuen uns auf Ihre Nachricht
                  und beraten Sie gerne unverbindlich.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-text">Adresse</p>
                      <p className="text-text/60 text-sm font-body">Bahnhofstrasse 42, 8001 Zürich</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-text">Telefon</p>
                      <p className="text-text/60 text-sm font-body">+41 44 123 45 67</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-text">E-Mail</p>
                      <p className="text-text/60 text-sm font-body">info@bauhaus-architekten.ch</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.form
                variants={fadeUp}
                className="space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Vorname"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 font-body"
                  />
                  <input
                    type="text"
                    placeholder="Nachname"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 font-body"
                  />
                </div>
                <input
                  type="email"
                  placeholder="E-Mail"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 font-body"
                />
                <textarea
                  placeholder="Ihre Nachricht"
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none font-body"
                />
                <button
                  type="submit"
                  className="w-full bg-cta text-white py-3 px-6 rounded-lg font-semibold text-sm tracking-wider hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  Nachricht senden
                </button>
              </motion.form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-heading text-white tracking-widest text-sm">BAUHAUS ARCHITEKTEN</p>
          <p className="text-white/40 text-xs font-body">
            &copy; {new Date().getFullYear()} Bauhaus Architekten. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>
    </main>
  )
}
