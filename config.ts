import type { AppConfig } from './types';

export const config: AppConfig = {
  agencyName: "ApexFusion",
  hero: {
    title: ["Empowering Brands.", "Elevating Visions.", "Creating Impact."],
    subtitle: "We craft digital experiences that drive growth, engagement, and success.",
    cta1: {
      text: "Book a Free 1:1 Call",
      link: "#booking",
    },
    cta2: {
      text: "View Our Services",
      link: "#services",
    },
    engagementMessage: "At ApexFusion, we don’t just deliver projects — we build long-term partnerships that fuel digital growth."
  },
  services: [
    {
      icon: "Brand",
      title: "Brand Strategy & Design",
      description: "Crafting unique brand identities that resonate with your audience and stand out in the market."
    },
    {
      icon: "Web",
      title: "Web Development & SEO",
      description: "Building high-performance, SEO-optimized websites that convert visitors into customers."
    },
    {
      icon: "Social",
      title: "Social Media Management",
      description: "Engaging your community and growing your brand presence across all major social platforms."
    },
    {
      icon: "AI",
      title: "AI Automation Solutions",
      description: "Integrating intelligent automation to streamline your business processes and boost efficiency."
    },
     {
      icon: "Content",
      title: "Content Creation",
      description: "Producing compelling content that tells your story and captivates your audience."
    },
    {
      icon: "Analytics",
      title: "Data & Analytics",
      description: "Turning data into actionable insights to drive informed business decisions and growth."
    }
  ],
  about: {
    text: "ApexFusion blends innovation and strategy to help brands grow smarter.",
    imageUrl: "https://picsum.photos/seed/tech/1600/900",
  },
  stats: [
    {
      value: 500,
      label: "Clients Served",
      suffix: "+",
    },
    {
      value: 700,
      label: "Projects Completed",
      suffix: "+",
    },
    {
      value: 25,
      label: "Countries Reached",
      suffix: "",
    }
  ],
  reviews: [
    {
      name: "Sarah L., CEO of Innovate Inc.",
      rating: 5,
      testimonial: "ApexFusion transformed our digital presence. Their team is professional, creative, and delivered beyond our expectations."
    },
    {
      name: "Mike R., Founder of TechStart",
      rating: 5,
      testimonial: "The new website is a game-changer. We've seen a 200% increase in lead generation since launch. Highly recommended!"
    },
    {
      name: "Jessica B., Marketing Director",
      rating: 5,
      testimonial: "Their social media strategies are top-notch. Our engagement has skyrocketed, and our brand feels more connected than ever."
    },
    {
      name: "David Chen, E-commerce Owner",
      rating: 5,
      testimonial: "The AI automation they implemented saved us countless hours. It’s the best investment we’ve made this year."
    },
    {
      name: "Emily W., Creative Director",
      rating: 5,
      testimonial: "An incredibly talented team. They understood our vision perfectly and brought it to life with stunning design."
    }
  ],
  booking: {
    title: "Let’s Discuss Your Project!",
    cta: {
      text: "Book a 1:1 Call",
      link: "https://calendly.com/", // Replace with your actual Calendly link
    }
  },
  contact: {
    phone: "+1 (555) 123-4567",
    email: "hello@apexfusion.com",
    address: "123 Innovation Drive, Tech City, USA 12345",
    socials: {
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      twitter: "https://twitter.com/",
      youtube: "https://www.youtube.com/",
    }
  },
  footer: {
    copyright: `Copyright © ApexFusion ${new Date().getFullYear()}. All Rights Reserved.`,
    links: [
      { text: "Home", link: "#home" },
      { text: "Services", link: "#services" },
      { text: "About", link: "#about" },
      { text: "Contact", link: "#contact" },
    ]
  }
};