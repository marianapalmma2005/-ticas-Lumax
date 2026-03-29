/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MessageCircle, 
  Eye, 
  Sun, 
  Cpu, 
  ChevronRight, 
  MapPin, 
  Instagram, 
  Facebook,
  CheckCircle2
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5515991827378";

const brands = [
  "Polaroid", "Guess", "Carrera", "Atitude", "Boss", 
  "David Beckham", "Ana Hickmann", "Gucci", "Fendi", 
  "Tommy Hilfiger", "Persol", "adidas", "HB", "Timberland", 
  "Ermenegildo Zegna", "Max&Co."
];

const services = [
  {
    title: "Óculos de Grau",
    icon: <Eye className="w-6 h-6 text-lumax-yellow" />,
    items: ["Lentes monofocais", "Lentes multifocais"]
  },
  {
    title: "Óculos de Sol",
    icon: <Sun className="w-6 h-6 text-lumax-yellow" />,
    items: ["Proteção UV", "Estilo e sofisticação"]
  },
  {
    title: "Tecnologia de Lentes",
    icon: <Cpu className="w-6 h-6 text-lumax-yellow" />,
    items: ["Essilor", "Hoya"]
  }
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center max-w-md mx-auto bg-white overflow-x-hidden">
      {/* Top Header/Logo */}
      <div className="w-full bg-white py-4 px-8 flex justify-center">
        <img 
          src="https://i.postimg.cc/Kvqs5F5F/Whats-App-Image-2026-03-29-at-14-45-37.jpg" 
          alt="Óticas Lumax" 
          className="max-h-12 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hero Section */}
      <section className="relative w-full h-[85vh] flex flex-col justify-end overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1000" 
          alt="Óculos Ray-Ban Preto" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lumax-dark/95 via-lumax-dark/30 to-transparent" />
        
        <div className="relative p-8 pb-12 space-y-6">
          <motion.h1 
            className="text-5xl font-bold text-white leading-[1.1] text-balance"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Veja o mundo com mais <span className="italic font-normal">clareza</span> e <span className="text-lumax-yellow">estilo</span>
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-lg font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            Curadoria premium em óculos de grau e solares para quem valoriza visão, conforto e presença.
          </motion.p>
          
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-lumax-yellow text-lumax-dark font-bold py-5 px-8 rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95 w-full uppercase tracking-widest text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <MessageCircle className="w-5 h-5" />
            Fale com um especialista
          </motion.a>
        </div>
      </section>

      {/* About Section */}
      <motion.section 
        className="w-full py-20 px-8 bg-lumax-light"
        {...fadeIn}
      >
        <div className="space-y-8">
          <div className="w-16 h-[2px] bg-lumax-yellow" />
          <h2 className="text-4xl text-lumax-dark italic font-normal">Ótica Lumax</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed font-light text-lg">
            <p>
              Há mais de 10 anos no mercado, a Óticas Lumax cuida da sua visão com excelência.
            </p>
            <p>
              Trabalhamos com curadoria especializada, selecionando produtos de alta qualidade para garantir conforto visual, estilo e confiança em cada escolha.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="w-full py-20 px-8 bg-white">
        <motion.div 
          className="text-center mb-16"
          {...fadeIn}
        >
          <h2 className="text-3xl uppercase tracking-[0.2em] font-light text-gray-400 mb-2">Serviços</h2>
          <div className="w-12 h-1 bg-lumax-yellow mx-auto" />
        </motion.div>
        
        <div className="grid gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={service.title}
              className="p-8 rounded-[2rem] bg-lumax-light border border-gray-100/50 shadow-soft"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-lumax-yellow">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold">{service.title}</h3>
              </div>
              <ul className="space-y-3">
                {service.items.map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-500 font-light">
                    <div className="w-1.5 h-1.5 rounded-full bg-lumax-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="w-full py-20 bg-lumax-dark overflow-hidden">
        <motion.h2 
          className="text-white text-center text-sm uppercase tracking-[0.3em] mb-12 opacity-40 font-light"
          {...fadeIn}
        >
          Marcas que Trabalhamos
        </motion.h2>
        
        <div className="flex flex-wrap justify-center gap-3 px-8">
          {brands.map((brand, idx) => (
            <motion.span 
              key={brand}
              className="text-white/50 text-xs font-light border border-white/5 px-5 py-2.5 rounded-full hover:bg-white/5 hover:text-white transition-all duration-500"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </section>

      {/* Exclusive Highlights */}
      <section className="w-full py-20 px-8 bg-lumax-light">
        <motion.div 
          className="text-center mb-16"
          {...fadeIn}
        >
          <h2 className="text-4xl mb-3 italic font-normal">Destaque Exclusivo</h2>
          <p className="text-gray-400 font-light tracking-widest uppercase text-xs">Conheça nossa linha própria</p>
        </motion.div>

        <div className="space-y-16">
          {/* Allievo Masculino */}
          <motion.div 
            className="group relative overflow-hidden rounded-[2.5rem] shadow-2xl bg-white"
            {...fadeIn}
          >
            <div className="aspect-[4/5] overflow-hidden bg-white p-8">
              <img 
                src="https://i.postimg.cc/FsXLtYgB/allievo.png" 
                alt="Allievo Masculino" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-10 space-y-4">
              <h3 className="text-3xl italic font-normal">ALLIEVO <span className="text-sm font-light uppercase tracking-widest block mt-1 text-gray-400">Masculino</span></h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Design sofisticado para homens que valorizam elegância e personalidade.
              </p>
            </div>
          </motion.div>

          {/* Allievo by JD Feminino */}
          <motion.div 
            className="group relative overflow-hidden rounded-[2.5rem] shadow-2xl bg-white"
            {...fadeIn}
          >
            <div className="aspect-[4/5] overflow-hidden bg-white p-8">
              <img 
                src="https://i.postimg.cc/xjLjXpn1/jd.png" 
                alt="Allievo by JD" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-10 space-y-4">
              <h3 className="text-3xl italic font-normal">ALLIEVO by JD <span className="text-sm font-light uppercase tracking-widest block mt-1 text-gray-400">Feminino</span></h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Assinada por Julia Destefani, trazendo estilo, autenticidade e delicadeza.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-16"
          {...fadeIn}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-lumax-dark text-white font-bold py-5 px-8 rounded-full shadow-xl hover:bg-black transition-all w-full uppercase tracking-[0.2em] text-xs"
          >
            Quero conhecer a coleção
            <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>

      {/* Location Section */}
      <section className="w-full py-20 px-8 bg-lumax-dark text-white">
        <motion.div 
          className="space-y-10"
          {...fadeIn}
        >
          <div className="space-y-4">
            <h2 className="text-3xl italic font-normal">Onde estamos</h2>
            <div className="w-12 h-1 bg-lumax-yellow" />
          </div>
          
          <div className="flex items-start gap-6 p-8 rounded-[2rem] bg-white/5 border border-white/10">
            <div className="p-4 bg-lumax-yellow rounded-2xl text-lumax-dark">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Óticas Lumax - Centro</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Rua Santana, Centro, 691.<br />
                Sorocaba - SP
              </p>
              <a 
                href="https://maps.google.com/?q=Rua+Santana+Centro+691+Sorocaba" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block text-lumax-yellow text-sm font-semibold uppercase tracking-widest mt-4 border-b border-lumax-yellow/30 pb-1 hover:border-lumax-yellow transition-all"
              >
                Ver no mapa
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="w-full py-24 px-8 bg-white text-center">
        <motion.div 
          className="space-y-10"
          {...fadeIn}
        >
          <h2 className="text-4xl leading-tight italic font-normal">Pronto para enxergar melhor e com mais estilo?</h2>
          <p className="text-gray-400 font-light text-lg">
            Fale agora com um especialista e encontre o óculos ideal para você.
          </p>
          
          <div className="flex flex-col gap-6 pt-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-4 bg-lumax-yellow text-lumax-dark font-bold py-6 px-8 rounded-full shadow-2xl hover:scale-105 transition-all active:scale-95 uppercase tracking-widest text-sm"
            >
              <MessageCircle className="w-6 h-6" />
              Chamar no WhatsApp
            </a>
            
            <div className="flex justify-center gap-8 pt-12">
              <a href="#" className="p-4 bg-lumax-light rounded-2xl text-lumax-dark hover:bg-lumax-yellow hover:scale-110 transition-all duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 bg-lumax-light rounded-2xl text-lumax-dark hover:bg-lumax-yellow hover:scale-110 transition-all duration-300">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="w-full py-10 px-8 bg-lumax-light text-center border-t border-gray-100">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.4em] font-light">
          © 2026 Óticas Lumax. Todos os direitos reservados.
        </p>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 p-5 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.5 }}
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
    </div>
  );
}
