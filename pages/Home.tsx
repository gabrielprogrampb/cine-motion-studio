import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clapperboard, Layers3, PenTool } from 'lucide-react';

import { Project, Service } from '../types';
import { getFeaturedProjects } from '../lib/portfolioService';
import AnimatedPage from '../components/AnimatedPage';
import ProjectCard from '../components/ProjectCard';

// Declare GSAP and ScrollTrigger for TypeScript
declare const gsap: any;
declare const ScrollTrigger: any;

const services: Service[] = [
    {
        icon: <Clapperboard className="w-12 h-12 text-amber-400" />,
        title: '2D Animation',
        description: 'From classic frame-by-frame to modern digital techniques, we create fluid and expressive 2D animations.'
    },
    {
        icon: <Layers3 className="w-12 h-12 text-amber-400" />,
        title: '3D Modeling',
        description: 'We build detailed characters, environments, and props that bring depth and realism to any project.'
    },
    {
        icon: <PenTool className="w-12 h-12 text-amber-400" />,
        title: 'Storyboarding',
        description: 'Our storyboards map out the narrative, setting the stage for compelling visual storytelling.'
    }
];

const Home: React.FC = () => {
    const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
    const servicesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        const ctx = gsap.context(() => {
            gsap.from(".service-card", {
                scrollTrigger: {
                    trigger: servicesRef.current,
                    start: "top 80%",
                    end: "bottom 80%",
                    toggleActions: "play none none none"
                },
                opacity: 0,
                y: 50,
                stagger: 0.2,
                duration: 0.8,
                ease: "power3.out"
            });
        }, servicesRef);
        
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const fetchProjects = async () => {
            const projects = await getFeaturedProjects();
            setFeaturedProjects(projects);
        };
        fetchProjects();
    }, []);

    return (
        <AnimatedPage>
            {/* Hero Section */}
            <section className="h-screen w-full flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(17, 17, 17, 0.7), rgba(17, 17, 17, 0.9)), url(https://picsum.photos/seed/hero-bg/1920/1080)` }}>
                <div className="container mx-auto px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl md:text-7xl font-black text-white uppercase tracking-wider"
                    >
                        Where Stories <span className="text-amber-400">Come Alive</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-300 mt-4 max-w-2xl mx-auto"
                    >
                        We are a passionate studio of artists and storytellers dedicated to crafting breathtaking animations.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-8"
                    >
                        <Link to="/portfolio" className="inline-flex items-center gap-2 bg-amber-400 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-300 transition-colors transform hover:scale-105">
                            View Our Work <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Featured Work Section */}
            <section className="py-20 md:py-32 bg-[#181818]">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Work</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProjects.map(project => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section ref={servicesRef} className="py-20 md:py-32">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise</h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-16">We offer a complete suite of animation services to bring your vision from concept to screen.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {services.map((service, index) => (
                            <motion.div 
                                key={index} 
                                className="service-card p-8 bg-black/20 rounded-lg border border-gray-800 flex flex-col items-center"
                                whileHover={{ y: -10, scale: 1.05, boxShadow: "0px 10px 30px rgba(251, 191, 36, 0.2)" }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                {service.icon}
                                <h3 className="text-2xl font-bold mt-6 mb-3">{service.title}</h3>
                                <p className="text-gray-400 text-center">{service.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="bg-amber-400 text-black">
                <div className="container mx-auto px-6 py-20 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a story to tell?</h2>
                    <p className="text-lg mb-8 max-w-xl mx-auto">Let's collaborate and create something unforgettable. We're ready to bring your ideas to life.</p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-black text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-800 transition-colors transform hover:scale-105">
                        Get In Touch
                    </Link>
                </div>
            </section>
        </AnimatedPage>
    );
};

export default Home;