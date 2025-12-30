import React from 'react';
import { motion } from 'framer-motion';
import { TeamMember } from '../types';
import AnimatedPage from '../components/AnimatedPage';

const team: TeamMember[] = [
    { name: 'Alex Johnson', role: 'Creative Director', photoUrl: 'https://picsum.photos/seed/alex/400/400' },
    { name: 'Maria Garcia', role: 'Lead 3D Artist', photoUrl: 'https://picsum.photos/seed/maria/400/400' },
    { name: 'Chen Wei', role: 'Head of 2D Animation', photoUrl: 'https://picsum.photos/seed/chen/400/400' },
];

const About: React.FC = () => {
    return (
        <AnimatedPage>
            <div className="container mx-auto px-6 py-24 md:py-32">
                {/* Intro Section */}
                <div className="text-center pt-16 max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-black text-white">We Are Cine-Motion</h1>
                    <p className="text-lg text-gray-400 mt-6">
                        We believe that animation is more than just moving pictures; it's about breathing life into ideas and telling stories that resonate. Founded in a small garage by a group of friends with a shared passion for art and technology, Cine-Motion has grown into a full-fledged studio without losing that spark of collaborative creativity.
                    </p>
                </div>

                {/* Mission Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center my-20 md:my-32">
                    <div>
                        <img src="https://picsum.photos/seed/about-us/800/600" alt="Studio workspace" className="rounded-lg shadow-2xl shadow-black/30" />
                    </div>
                    <div className="text-left">
                        <h2 className="text-3xl font-bold text-amber-400 mb-4">Our Mission</h2>
                        <p className="text-gray-300 text-lg mb-4">
                            Our mission is to push the boundaries of visual storytelling. We combine artistic talent with cutting-edge technology to create animations that not only look stunning but also feel meaningful. Every project is a new adventure, and we pour our hearts into every frame.
                        </p>
                        <p className="text-gray-400">
                            Whether it's a whimsical 2D short, a hyper-realistic 3D product visualization, or a dynamic motion graphic, our goal remains the same: to create an experience that captivates and inspires.
                        </p>
                    </div>
                </div>

                {/* Team Section */}
                <div className="text-center my-20 md:my-32">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">Meet the Core Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -10, scale: 1.05, boxShadow: "0px 10px 30px rgba(251, 191, 36, 0.2)" }}
                                className="group flex flex-col items-center bg-black/20 p-6 rounded-lg border border-gray-800"
                            >
                                <img src={member.photoUrl} alt={member.name} className="w-40 h-40 rounded-full object-cover mb-4 border-4 border-gray-700 group-hover:border-amber-400 transition-colors duration-300" />
                                <h3 className="text-xl font-bold">{member.name}</h3>
                                <p className="text-amber-400">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </AnimatedPage>
    );
};

export default About;