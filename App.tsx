import React, { useState, useEffect, FormEvent } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { config } from './config';
import type { AppConfig, Service, Stat, Review, FooterLink } from './types';
import Counter from './components/Counter';
import { IconMap, PhoneIcon, EmailIcon, LocationIcon, StarIcon } from './components/IconComponents';
import ElectricBorder from './components/ElectricBorder';
import ColorBends from './components/ColorBends';

const sectionPadding = "py-20 lg:py-32";
const containerPadding = "px-6 md:px-10 lg:px-16";

// Motion Variants
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

const MotionSection: React.FC<{children: React.ReactNode; id: string; className?: string}> = ({ children, id, className = '' }) => (
  <motion.section
    id={id}
    className={`${sectionPadding} ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={sectionVariants}
  >
    {children}
  </motion.section>
);

// Header Component
const Header: React.FC<{ agencyName: string; links: FooterLink[] }> = ({ agencyName, links }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className={`container mx-auto ${containerPadding} flex justify-between items-center py-4`}>
        <a href="#home" className="text-2xl font-bold text-white tracking-wider">{agencyName}</a>
        <nav className="hidden md:flex space-x-8">
          {links.map(link => (
            <a key={link.text} href={link.link} className="text-gray-300 hover:text-white transition-colors duration-300">{link.text}</a>
          ))}
        </nav>
      </div>
    </header>
  );
};

// Hero Component
const Hero: React.FC<{ data: AppConfig['hero'] }> = ({ data }) => {
  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100 }
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black z-0">
            <ColorBends
                colors={["#DDDDDD", "#888888", "#333333"]}
                rotation={30}
                speed={0.2}
                scale={1.5}
                frequency={1.2}
                warpStrength={1.2}
                mouseInfluence={0.6}
                parallax={0.5}
                noise={0}
                transparent
                className="absolute inset-0 w-full h-full"
            />
        </div>

      <div className={`relative z-10 container mx-auto ${containerPadding}`}>
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          {data.title.map((line, index) => (
            <motion.span key={index} variants={wordVariants} className="block">{line}</motion.span>
          ))}
        </motion.h1>
        <motion.p 
          className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {data.subtitle}
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <a href={data.cta1.link} className="w-full sm:w-auto bg-white hover:bg-gray-200 text-black font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 duration-300 shadow-lg">
            {data.cta1.text}
          </a>
          <a href={data.cta2.link} className="w-full sm:w-auto bg-gray-700/50 hover:bg-gray-700/80 text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 duration-300 shadow-lg border border-gray-600">
            {data.cta2.text}
          </a>
        </motion.div>
        <motion.p 
            className="mt-12 text-sm text-gray-400 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
        >
            {data.engagementMessage}
        </motion.p>
      </div>
    </section>
  );
};

// Services Component
const Services: React.FC<{ data: Service[] }> = ({ data }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 100 }
    },
  };

  return (
    <MotionSection id="services" className="bg-black">
      <div className={`container mx-auto ${containerPadding}`}>
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-white mb-4">Our Services</h2>
        <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16">
          We offer a full suite of digital services to elevate your brand.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div
                key={index}
                className="transition-transform duration-300 hover:-translate-y-2 h-full"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1 }}
              >
                <ElectricBorder className="rounded-xl h-full" color="#FFFFFF" thickness={1} speed={1.2} chaos={0.6}>
                    <div className="bg-gray-800/50 p-8 rounded-xl h-full flex flex-col">
                      {Icon && <Icon className="h-10 w-10 text-gray-300 mb-6" />}
                      <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-gray-400 flex-grow">{service.description}</p>
                    </div>
                </ElectricBorder>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
};

// About Component
const About: React.FC<{ data: AppConfig['about'] }> = ({ data }) => (
  <MotionSection id="about" className="relative text-white">
    <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${data.imageUrl})` }}></div>
    <div className="absolute inset-0 bg-black/80"></div>
    <div className={`relative container mx-auto ${containerPadding} text-center`}>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-4xl mx-auto leading-tight">
        {data.text}
      </h2>
    </div>
  </MotionSection>
);

// Stats Component
const Stats: React.FC<{ data: Stat[] }> = ({ data }) => (
  <MotionSection id="stats" className="bg-black">
    <div className={`container mx-auto ${containerPadding}`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {data.map((stat, index) => {
          const valueStr = stat.value.toString();
          const places = Array.from({ length: valueStr.length }, (_, i) => Math.pow(10, valueStr.length - 1 - i));
          
          return (
            <motion.div 
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="flex justify-center items-center text-5xl lg:text-7xl font-extrabold text-white">
                <Counter
                  value={stat.value}
                  places={places}
                  fontSize={72}
                  fontWeight={800}
                  textColor="white"
                  gap={10}
                  padding={5}
                  gradientFrom="rgb(0 0 0)"
                  gradientTo="rgba(0, 0, 0, 0)"
                  gradientHeight={25}
                />
                {stat.suffix && <span className="ml-1">{stat.suffix}</span>}
              </div>
              <p className="text-lg text-gray-400 mt-2">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </MotionSection>
);

// Reviews Component
const Reviews: React.FC<{ data: Review[] }> = ({ data }) => {
    const duplicatedReviews = [...data, ...data];
    return (
        <MotionSection id="reviews" className="bg-black">
            <div className={`container mx-auto ${containerPadding}`}>
                <h2 className="text-4xl lg:text-5xl font-bold text-center text-white mb-4">Trusted by the Best</h2>
                <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Our clients' success stories are our greatest achievements.
                </p>
            </div>
            <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
                <motion.div 
                    className="flex"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ ease: 'linear', duration: 30, repeat: Infinity }}
                >
                    {duplicatedReviews.map((review, index) => (
                        <div key={index} className="flex-shrink-0 w-[90vw] sm:w-[400px] mx-4">
                            <div className="bg-gray-800 p-8 rounded-xl h-full flex flex-col justify-between border border-gray-700">
                                <p className="text-gray-300 mb-6">"{review.testimonial}"</p>
                                <div>
                                    <div className="flex items-center mb-2">
                                        {[...Array(review.rating)].map((_, i) => <StarIcon key={i} className="h-5 w-5 text-yellow-400" />)}
                                    </div>
                                    <p className="font-bold text-white">{review.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </MotionSection>
    );
};


// CTA Component
const CTA: React.FC<{ data: AppConfig['booking'] }> = ({ data }) => (
  <MotionSection id="booking" className="bg-gray-900">
    <div className={`container mx-auto ${containerPadding} text-center`}>
      <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">{data.title}</h2>
      <a
        href={data.cta.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-white hover:bg-gray-200 text-black font-bold py-4 px-10 rounded-lg transition-transform transform hover:scale-105 duration-300 shadow-lg text-lg"
      >
        {data.cta.text}
      </a>
    </div>
  </MotionSection>
);


// Contact Component
const Contact: React.FC<{ data: AppConfig['contact'] }> = ({ data }) => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // This is a mock submission. In a real app, you would integrate with an email service or backend.
        // For example, using Formspree, EmailJS, or a custom API endpoint.
        const formData = new FormData(e.target as HTMLFormElement);
        console.log({
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        });
        setStatus('Message sent! We will get back to you soon.');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus(''), 5000);
    };

    return (
        <MotionSection id="contact" className="bg-black">
            <div className={`container mx-auto ${containerPadding}`}>
                <h2 className="text-4xl lg:text-5xl font-bold text-center text-white mb-16">Get in Touch</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                           <PhoneIcon className="h-7 w-7 text-gray-300 mt-1"/>
                           <div>
                               <h3 className="text-xl font-semibold text-white">Phone</h3>
                               <a href={`tel:${data.phone}`} className="text-gray-400 hover:text-white">{data.phone}</a>
                           </div>
                        </div>
                         <div className="flex items-start gap-4">
                           <EmailIcon className="h-7 w-7 text-gray-300 mt-1"/>
                           <div>
                               <h3 className="text-xl font-semibold text-white">Email</h3>
                               <a href={`mailto:${data.email}`} className="text-gray-400 hover:text-white">{data.email}</a>
                           </div>
                        </div>
                         <div className="flex items-start gap-4">
                           <LocationIcon className="h-7 w-7 text-gray-300 mt-1"/>
                           <div>
                               <h3 className="text-xl font-semibold text-white">Address</h3>
                               <p className="text-gray-400">{data.address}</p>
                           </div>
                        </div>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input type="text" name="name" placeholder="Your Name" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-gray-400" />
                        <input type="email" name="email" placeholder="Your Email" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-gray-400" />
                        <textarea name="message" placeholder="Your Message" rows={5} required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-gray-400"></textarea>
                        <button type="submit" className="w-full bg-white hover:bg-gray-200 text-black font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg">
                            Send Message
                        </button>
                        {status && <p className="text-center text-green-400 mt-4">{status}</p>}
                    </form>
                </div>
            </div>
        </MotionSection>
    );
};

// Footer Component
const Footer: React.FC<{ agencyName: string; data: AppConfig['footer']; socials: AppConfig['contact']['socials'] }> = ({ agencyName, data, socials }) => (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
        <div className={`container mx-auto ${containerPadding} py-12`}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                     <a href="#home" className="text-2xl font-bold text-white tracking-wider mb-2 block">{agencyName}</a>
                     <p className="text-sm">{data.copyright}</p>
                </div>
                <div className="flex space-x-6">
                    {Object.entries(socials).map(([platform, link]) => (
                        <a key={platform} href={link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors capitalize">{platform}</a>
                    ))}
                </div>
            </div>
        </div>
    </footer>
);


export default function App() {
  return (
    <div className="bg-black text-white">
      <Header agencyName={config.agencyName} links={config.footer.links} />
      <main>
        <Hero data={config.hero} />
        <Services data={config.services} />
        <About data={config.about} />
        <Stats data={config.stats} />
        <Reviews data={config.reviews} />
        <CTA data={config.booking} />
        <Contact data={config.contact} />
      </main>
      <Footer agencyName={config.agencyName} data={config.footer} socials={config.contact.socials}/>
    </div>
  );
}