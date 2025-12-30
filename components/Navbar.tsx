
import React, { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Menu, X } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const NavItem: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => (
    <NavLink 
        to={to} 
        onClick={onClick}
        className={({ isActive }) => 
            `relative text-lg md:text-sm font-medium transition-colors hover:text-amber-400 ${isActive ? 'text-amber-400' : 'text-gray-300'}`
        }
    >
        {({ isActive }) => (
            <>
                {children}
                {isActive && (
                    <motion.div
                        className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-amber-400"
                        layoutId="underline"
                        // Add layout prop for smoother animation on page change
                        layout
                    />
                )}
            </>
        )}
    </NavLink>
);

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isAuthenticated } = useContext(AuthContext);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            animate={{
                backgroundColor: isScrolled || isMenuOpen ? 'rgba(17, 17, 17, 0.8)' : 'rgba(17, 17, 17, 0)',
                backdropFilter: isScrolled || isMenuOpen ? 'blur(10px)' : 'blur(0px)',
                boxShadow: isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
            }}
        >
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink to="/" className="flex items-center gap-2 text-xl font-bold text-white z-20">
                     <Film className="text-amber-400" />
                     <span>Cine-Motion</span>
                </NavLink>
                
                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    <NavItem to="/">Home</NavItem>
                    <NavItem to="/portfolio">Portfolio</NavItem>
                    <NavItem to="/about">About</NavItem>
                    <NavItem to="/contact">Contact</NavItem>
                    {isAuthenticated ? (
                        <NavItem to="/admin">Admin</NavItem>
                    ) : (
                        <NavItem to="/login">Login</NavItem>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden z-20">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-0 left-0 w-full h-screen bg-[#111111]/95 backdrop-blur-lg pt-24 px-6 md:hidden"
                        >
                            <div className="flex flex-col items-center space-y-8">
                                <NavItem to="/" onClick={closeMenu}>Home</NavItem>
                                <NavItem to="/portfolio" onClick={closeMenu}>Portfolio</NavItem>
                                <NavItem to="/about" onClick={closeMenu}>About</NavItem>
                                <NavItem to="/contact" onClick={closeMenu}>Contact</NavItem>
                                {isAuthenticated ? (
                                    <NavItem to="/admin" onClick={closeMenu}>Admin</NavItem>
                                ) : (
                                    <NavItem to="/login" onClick={closeMenu}>Login</NavItem>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navbar;
