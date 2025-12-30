
import React from 'react';
import { Link } from 'react-router-dom';
import { DribbbleIcon, InstagramIcon, TwitterIcon } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-black/20 border-t border-gray-800">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col items-center text-center">
                    <Link to="/" className="text-2xl font-bold text-white hover:text-amber-400 transition-colors">
                        Cine-Motion Studio
                    </Link>
                    <p className="max-w-md mx-auto mt-4 text-gray-400">
                        Crafting stories, one frame at a time. We bring imagination to life through 2D & 3D animation.
                    </p>
                    <div className="flex justify-center mt-6 space-x-6">
                        <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors"><TwitterIcon /></a>
                        <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors"><InstagramIcon /></a>
                        <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors"><DribbbleIcon /></a>
                    </div>
                </div>
                <hr className="my-8 border-gray-700" />
                <div className="text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Cine-Motion Studio. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
