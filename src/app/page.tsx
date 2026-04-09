'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Wallet,
  ArrowRightLeft,
  MessageCircle,
  Users,
  Zap,
  TrendingUp,
  Globe,
  Shield,
  CheckCircle,
  ChevronRight,
  ArrowRight,
  Smartphone,
  Lock,
  Eye,
  Database,
  UserCheck,
  Building,
  Handshake,
  Target,
  Menu,
  X,
  ChevronDown
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useRef, useEffect } from "react"

const languages = [
  { code: "EN", label: "English" },
  { code: "FR", label: "Français" },
]

const translations = {
  EN: {
    nav: {
      getStarted: "Get Started",
      links: [
        { label: "Home", href: "#" },
        { label: "Features", href: "#features" },
        { label: "Ecosystem", href: "#ecosystem" },
        { label: "Security", href: "#security" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ]
    },
    hero: {
      badge: "Version 2.0 — Now Available",
      title1: "Welcome to",
      title2: "NEWWORLDCHAT",
      subtitle: "A new-generation digital ecosystem combining communication, wallet, smart operations, community, growth, and opportunities — all in one platform.",
      description: "NEWWORLDCHAT is designed to deliver a modern, seamless, and powerful experience. Manage your operations, connect with your community, grow your activities, and access a fully integrated ecosystem from a single place.",
      cta1: "Get Started",
      cta2: "Explore the Ecosystem",
    },
    vision: {
      title: "More than a platform — a vision",
      p1: "NEWWORLDCHAT is not just an application.",
      p2: "It is an ecosystem built to connect people, simplify digital operations, empower communities, and unlock new growth opportunities.",
      p3: "Our mission is clear: to create a unified platform where communication, innovation, and opportunity meet.",
    },
    features: {
      title: "Everything you need, in one place",
      subtitle: "Discover the powerful features that make NEWWORLDCHAT your complete digital ecosystem.",
      items: [
        { icon: Wallet, title: "Integrated Wallet", description: "Manage your balance, track your activity, and perform transactions easily within a secure wallet." },
        { icon: ArrowRightLeft, title: "Internal Transfers", description: "Send and receive funds instantly between users inside the ecosystem." },
        { icon: MessageCircle, title: "Real-Time Communication", description: "Chat with contacts, interact in groups, and stay connected at all times." },
        { icon: Users, title: "Groups & Communities", description: "Build teams, organize training sessions, and grow structured communities." },
        { icon: Zap, title: "Mining & Boosters", description: "Access built-in growth tools to increase engagement and activity within the platform." },
        { icon: TrendingUp, title: "Staking", description: "Explore new participation models and value-generation opportunities." },
        { icon: Globe, title: "Ecosystem Hub", description: "Access all NEWWORLDCHAT services and features from a centralized hub." },
        { icon: Shield, title: "Security & Control", description: "A system designed for reliability, traceability, and full operational control." },
      ]
    },
    why: {
      title: "Why choose NEWWORLDCHAT?",
      subtitle: "Because the future belongs to platforms that unify multiple needs into one seamless experience.",
      intro: "With NEWWORLDCHAT, you get:",
      items: [
        "A modern and scalable platform",
        "A simple and intuitive user interface",
        "A community-driven system",
        "Powerful digital growth tools",
        "Smooth and efficient operations",
        "A structured and centralized environment",
      ]
    },
    ecosystem: {
      title: "A fully connected ecosystem",
      subtitle: "NEWWORLDCHAT connects key elements into one unified experience:",
      footer: "Everything is designed to create a consistent, connected, and growth-oriented ecosystem.",
      items: [
        { icon: Users, label: "Users" },
        { icon: ArrowRightLeft, label: "Transactions" },
        { icon: MessageCircle, label: "Communication" },
        { icon: TrendingUp, label: "Community growth" },
        { icon: Globe, label: "Digital services" },
        { icon: Target, label: "Smart opportunities" },
      ]
    },
    security: {
      title: "Security, reliability, and control",
      subtitle: "Trust is at the core of NEWWORLDCHAT.",
      description: "Our system is built on a structured architecture that ensures:",
      footer: "NEWWORLDCHAT places security at the center of the user experience.",
      items: [
        { icon: Lock, label: "User account protection" },
        { icon: Eye, label: "Transaction tracking" },
        { icon: UserCheck, label: "Admin-level control and monitoring" },
        { icon: Database, label: "Secure data management" },
        { icon: Shield, label: "Transparency across the ecosystem" },
      ]
    },
    community: {
      title: "More than a platform — a community",
      subtitle: "NEWWORLDCHAT empowers the creation of active, dynamic, and well-structured communities.",
      description: "Whether you are a user, leader, business builder, partner, or part of a local team, the platform enables collaboration, communication, and growth in a unified environment.",
      roles: [
        { icon: Users, label: "Users" },
        { icon: Target, label: "Leaders" },
        { icon: Building, label: "Business builders" },
        { icon: Handshake, label: "Partners" },
        { icon: Users, label: "Local teams" },
      ]
    },
    cta: {
      title: "Ready to join the next generation?",
      subtitle: "Step into a smarter, more connected, and more powerful digital environment. Join NEWWORLDCHAT today and discover a new way to interact, operate, and grow.",
      btn1: "Join Now",
      btn2: "Download the App",
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { question: "What is NEWWORLDCHAT?", answer: "NEWWORLDCHAT is an integrated digital platform that combines communication, wallet, internal operations, community features, and growth tools in one ecosystem." },
        { question: "Who is the platform for?", answer: "It is designed for users, leaders, teams, partners, and communities looking to operate within a structured digital environment." },
        { question: "Is NEWWORLDCHAT available on mobile?", answer: "Yes. The platform is accessible via web and mobile applications." },
        { question: "Is the platform secure?", answer: "Yes. Security, traceability, and operational control are core components of the system." },
        { question: "Why should I join NEWWORLDCHAT?", answer: "Because it offers a centralized, modern, and scalable environment to communicate, manage operations, and grow your activities." },
      ]
    },
    footer: {
      tagline: "Building a smart, connected, and future-driven digital ecosystem.",
      quickLinks: "Quick Links",
      connect: "Connect",
      copyright: `© ${new Date().getFullYear()} NEWWORLDCHAT — Building a smart, connected, and future-driven digital ecosystem.`,
    }
  },
  FR: {
    nav: {
      getStarted: "Commencer",
      links: [
        { label: "Accueil", href: "#" },
        { label: "Fonctionnalités", href: "#features" },
        { label: "Écosystème", href: "#ecosystem" },
        { label: "Sécurité", href: "#security" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ]
    },
    hero: {
      badge: "Version 2.0 — Disponible Maintenant",
      title1: "Bienvenue sur",
      title2: "NEWWORLDCHAT",
      subtitle: "Un écosystème numérique nouvelle génération combinant communication, portefeuille, opérations intelligentes, communauté, croissance et opportunités — tout en une seule plateforme.",
      description: "NEWWORLDCHAT est conçu pour offrir une expérience moderne, fluide et puissante. Gérez vos opérations, connectez-vous à votre communauté, développez vos activités et accédez à un écosystème entièrement intégré depuis un seul endroit.",
      cta1: "Commencer",
      cta2: "Explorer l'Écosystème",
    },
    vision: {
      title: "Plus qu'une plateforme — une vision",
      p1: "NEWWORLDCHAT n'est pas qu'une simple application.",
      p2: "C'est un écosystème conçu pour connecter les personnes, simplifier les opérations numériques, autonomiser les communautés et débloquer de nouvelles opportunités de croissance.",
      p3: "Notre mission est claire : créer une plateforme unifiée où communication, innovation et opportunité se rejoignent.",
    },
    features: {
      title: "Tout ce dont vous avez besoin, en un seul endroit",
      subtitle: "Découvrez les fonctionnalités puissantes qui font de NEWWORLDCHAT votre écosystème numérique complet.",
      items: [
        { icon: Wallet, title: "Portefeuille Intégré", description: "Gérez votre solde, suivez votre activité et effectuez des transactions facilement dans un portefeuille sécurisé." },
        { icon: ArrowRightLeft, title: "Transferts Internes", description: "Envoyez et recevez des fonds instantanément entre utilisateurs au sein de l'écosystème." },
        { icon: MessageCircle, title: "Communication en Temps Réel", description: "Discutez avec vos contacts, interagissez en groupe et restez connecté à tout moment." },
        { icon: Users, title: "Groupes & Communautés", description: "Créez des équipes, organisez des formations et développez des communautés structurées." },
        { icon: Zap, title: "Minage & Boosters", description: "Accédez à des outils de croissance intégrés pour augmenter l'engagement et l'activité sur la plateforme." },
        { icon: TrendingUp, title: "Staking", description: "Explorez de nouveaux modèles de participation et des opportunités de génération de valeur." },
        { icon: Globe, title: "Hub de l'Écosystème", description: "Accédez à tous les services et fonctionnalités NEWWORLDCHAT depuis un hub centralisé." },
        { icon: Shield, title: "Sécurité & Contrôle", description: "Un système conçu pour la fiabilité, la traçabilité et le contrôle opérationnel complet." },
      ]
    },
    why: {
      title: "Pourquoi choisir NEWWORLDCHAT ?",
      subtitle: "Parce que l'avenir appartient aux plateformes qui unifient plusieurs besoins en une seule expérience fluide.",
      intro: "Avec NEWWORLDCHAT, vous bénéficiez de :",
      items: [
        "Une plateforme moderne et évolutive",
        "Une interface utilisateur simple et intuitive",
        "Un système orienté communauté",
        "Des outils puissants de croissance numérique",
        "Des opérations fluides et efficaces",
        "Un environnement structuré et centralisé",
      ]
    },
    ecosystem: {
      title: "Un écosystème entièrement connecté",
      subtitle: "NEWWORLDCHAT relie les éléments clés en une expérience unifiée :",
      footer: "Tout est conçu pour créer un écosystème cohérent, connecté et orienté vers la croissance.",
      items: [
        { icon: Users, label: "Utilisateurs" },
        { icon: ArrowRightLeft, label: "Transactions" },
        { icon: MessageCircle, label: "Communication" },
        { icon: TrendingUp, label: "Croissance communautaire" },
        { icon: Globe, label: "Services numériques" },
        { icon: Target, label: "Opportunités intelligentes" },
      ]
    },
    security: {
      title: "Sécurité, fiabilité et contrôle",
      subtitle: "La confiance est au cœur de NEWWORLDCHAT.",
      description: "Notre système est basé sur une architecture structurée qui garantit :",
      footer: "NEWWORLDCHAT place la sécurité au centre de l'expérience utilisateur.",
      items: [
        { icon: Lock, label: "Protection du compte utilisateur" },
        { icon: Eye, label: "Suivi des transactions" },
        { icon: UserCheck, label: "Contrôle et surveillance au niveau administrateur" },
        { icon: Database, label: "Gestion sécurisée des données" },
        { icon: Shield, label: "Transparence dans tout l'écosystème" },
      ]
    },
    community: {
      title: "Plus qu'une plateforme — une communauté",
      subtitle: "NEWWORLDCHAT favorise la création de communautés actives, dynamiques et bien structurées.",
      description: "Que vous soyez utilisateur, leader, bâtisseur d'entreprise, partenaire ou membre d'une équipe locale, la plateforme facilite la collaboration, la communication et la croissance dans un environnement unifié.",
      roles: [
        { icon: Users, label: "Utilisateurs" },
        { icon: Target, label: "Leaders" },
        { icon: Building, label: "Bâtisseurs d'entreprises" },
        { icon: Handshake, label: "Partenaires" },
        { icon: Users, label: "Équipes locales" },
      ]
    },
    cta: {
      title: "Prêt à rejoindre la prochaine génération ?",
      subtitle: "Entrez dans un environnement numérique plus intelligent, plus connecté et plus puissant. Rejoignez NEWWORLDCHAT aujourd'hui et découvrez une nouvelle façon d'interagir, d'opérer et de grandir.",
      btn1: "Rejoindre Maintenant",
      btn2: "Télécharger l'Application",
    },
    faq: {
      title: "Questions Fréquemment Posées",
      items: [
        { question: "Qu'est-ce que NEWWORLDCHAT ?", answer: "NEWWORLDCHAT est une plateforme numérique intégrée qui combine communication, portefeuille, opérations internes, fonctionnalités communautaires et outils de croissance dans un seul écosystème." },
        { question: "À qui s'adresse la plateforme ?", answer: "Elle est conçue pour les utilisateurs, les leaders, les équipes, les partenaires et les communautés souhaitant opérer dans un environnement numérique structuré." },
        { question: "NEWWORLDCHAT est-il disponible sur mobile ?", answer: "Oui. La plateforme est accessible via des applications web et mobile." },
        { question: "La plateforme est-elle sécurisée ?", answer: "Oui. La sécurité, la traçabilité et le contrôle opérationnel sont des composantes essentielles du système." },
        { question: "Pourquoi devrais-je rejoindre NEWWORLDCHAT ?", answer: "Parce qu'il offre un environnement centralisé, moderne et évolutif pour communiquer, gérer les opérations et développer vos activités." },
      ]
    },
    footer: {
      tagline: "Construire un écosystème numérique intelligent, connecté et tourné vers l'avenir.",
      quickLinks: "Liens Rapides",
      connect: "Se Connecter",
      copyright: `© ${new Date().getFullYear()} NEWWORLDCHAT — Construire un écosystème numérique intelligent, connecté et tourné vers l'avenir.`,
    }
  }
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [selectedLang, setSelectedLang] = useState(languages[0])
  const [mounted, setMounted] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const t = translations[selectedLang.code as keyof typeof translations]

  useEffect(() => {
    setMounted(true)
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [mounted])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4093]/10 via-transparent to-[#1a4093]/5" />
        
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-32 md:h-36">
              <Link href="#" className="flex items-center gap-2">
                <div className="relative w-56 h-56 md:w-64 md:h-64">
                  <Image
                    src="/images/logo.png"
                    alt="NEWWORLDCHAT Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-6">
                {t.nav.links.slice(0, -1).map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Language Dropdown */}
                <div className="relative" ref={langRef}>
                  <button
                    onClick={() => setLangOpen(!langOpen)}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
                  >
                    <Globe className="w-4 h-4" />
                    {selectedLang.code}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {langOpen && (
                    <div className="absolute right-0 mt-2 w-36 bg-background border border-border rounded-lg shadow-lg py-1 z-50">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => { setSelectedLang(lang); setLangOpen(false) }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors ${
                            selectedLang.code === lang.code ? 'text-[#1a4093] font-medium' : 'text-muted-foreground'
                          }`}
                        >
                          {lang.code} — {lang.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <Button size="sm" className="bg-[#1a4093] hover:bg-[#1a4093]/90 text-white">
                  {t.nav.getStarted}
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-background border-b">
              <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                {t.nav.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Mobile Language Selector */}
                <div className="border-t pt-3">
                  <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Language</p>
                  <div className="flex gap-2 flex-wrap">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLang(lang)}
                        className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                          selectedLang.code === lang.code
                            ? 'bg-[#1a4093] text-white border-[#1a4093]'
                            : 'border-border text-muted-foreground hover:border-[#1a4093] hover:text-[#1a4093]'
                        }`}
                      >
                        {lang.code}
                      </button>
                    ))}
                  </div>
                </div>

                <Button size="sm" className="bg-[#1a4093] hover:bg-[#1a4093]/90 text-white w-full">
                  {t.nav.getStarted}
                </Button>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative pt-36 md:pt-44 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            <div className="flex flex-col gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Badge variant="outline" className="w-fit border-[#1a4093]/50 text-[#1a4093] animate-fade-in" style={{ animationDelay: '0.4s' }}>
                {t.hero.badge}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up" style={{ animationDelay: '0.6s' }}>
                {t.hero.title1}{" "}
                <span className="text-[#1a4093] gradient-text">
                  {t.hero.title2}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in" style={{ animationDelay: '0.8s' }}>
                {t.hero.subtitle}
              </p>
              <p className="text-muted-foreground animate-fade-in" style={{ animationDelay: '1s' }}>
                {t.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4 animate-fade-in" style={{ animationDelay: '1.2s' }}>
                <Button size="lg" className="bg-[#1a4093] hover:bg-[#1a4093]/90 text-white text-lg px-8 btn-animate">
                  {t.hero.cta1}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 btn-animate">
                  {t.hero.cta2}
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl animate-scale-in" style={{ animationDelay: '0.5s' }}>
              <Image
                src="/images/hero.png"
                alt="NEWWORLDCHAT Digital Ecosystem"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t.vision.title}
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>{t.vision.p1}</p>
              <p>{t.vision.p2}</p>
              <p className="text-foreground font-medium text-xl">{t.vision.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.features.title}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.features.subtitle}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.features.items.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 card-hover animate-on-scroll slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-xl bg-[#1a4093]/10 flex items-center justify-center mb-4 group-hover:bg-[#1a4093]/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-[#1a4093]" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll slide-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t.why.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t.why.subtitle}
              </p>
              <p className="text-foreground font-medium mb-6">
                {t.why.intro}
              </p>
              <ul className="space-y-4">
                {t.why.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 animate-on-scroll slide-left" style={{ animationDelay: `${index * 100}ms` }}>
                    <CheckCircle className="w-5 h-5 text-[#1a4093] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl animate-on-scroll slide-right">
              <Image
                src="/images/wallet.png"
                alt="NEWWORLDCHAT Features"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.ecosystem.title}
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
              {t.ecosystem.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {t.ecosystem.items.map((element, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 card-hover animate-on-scroll slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-12 h-12 rounded-full bg-[#1a4093]/10 flex items-center justify-center mx-auto mb-3">
                  <element.icon className="w-6 h-6 text-[#1a4093]" />
                </div>
                <p className="font-medium text-sm">{element.label}</p>
              </Card>
            ))}
          </div>
          <p className="text-center text-lg text-muted-foreground max-w-2xl mx-auto animate-on-scroll slide-up">
            {t.ecosystem.footer}
          </p>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative aspect-square rounded-2xl overflow-hidden shadow-xl animate-on-scroll slide-right">
              <Image
                src="/images/security.png"
                alt="NEWWORLDCHAT Security"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 animate-on-scroll slide-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t.security.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t.security.subtitle}
              </p>
              <p className="text-muted-foreground mb-8">
                {t.security.description}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {t.security.items.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background animate-on-scroll slide-left" style={{ animationDelay: `${index * 100}ms` }}>
                    <feature.icon className="w-5 h-5 text-[#1a4093] flex-shrink-0" />
                    <span className="text-sm">{feature.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-foreground font-medium">
                {t.security.footer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll slide-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t.community.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t.community.subtitle}
              </p>
              <p className="text-muted-foreground mb-8">
                {t.community.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {t.community.roles.map((role, index) => (
                  <Badge key={index} variant="secondary" className="py-2 px-4 text-sm animate-on-scroll slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <role.icon className="w-4 h-4 mr-2" />
                    {role.label}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl animate-on-scroll slide-right">
              <Image
                src="/images/community.png"
                alt="NEWWORLDCHAT Community"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="py-16 md:py-24 bg-[#1a4093] text-white">
        <div className="container mx-auto px-4 text-center animate-on-scroll slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t.cta.title}
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8">
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#1a4093] hover:bg-white/95 font-bold text-base px-10 py-6 rounded-sm border-2 border-white shadow-lg btn-animate">
              {t.cta.btn1}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" className="bg-transparent text-white hover:bg-white hover:text-[#1a4093] font-bold text-base px-10 py-6 rounded-sm border-2 border-dashed border-white btn-animate">
              <Smartphone className="mr-2 w-5 h-5" />
              {t.cta.btn2}
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.faq.title}
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {t.faq.items.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="animate-on-scroll slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <AccordionTrigger className="text-left text-lg font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="mt-auto bg-muted/50 border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <Link href="#" className="flex items-center gap-2 mb-4">
                <div className="relative w-28 h-28">
                  <Image
                    src="/images/logo.png"
                    alt="NEWWORLDCHAT Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
              <p className="text-muted-foreground max-w-md">
                {t.footer.tagline}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t.footer.quickLinks}</h4>
              <ul className="space-y-2">
                {t.nav.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t.footer.connect}</h4>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Globe className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Users className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground text-sm">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
