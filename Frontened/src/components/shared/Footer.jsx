import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react'; // Import icons from lucide-react

const Footer = () => {
    return (
        <footer className="py-6 text-white bg-[#662ABB]">
            <div className="container flex flex-col items-center justify-between mx-auto md:flex-row">
                <div className="mb-4 md:mb-0">
                    <h2 className="text-2xl font-bold">JobPortal</h2>
                    <p className="text-sm">Your gateway to a better career.</p>
                </div>
                <div className="">
                    <Link to="/" className="px-4 py-2 hover:underline">Home</Link>
                    <Link to="/about" className="px-4 py-2 hover:underline">About Us</Link>
                    <Link to="/jobs" className="px-4 py-2 hover:underline">Jobs</Link>
                    <Link to="/contact" className="px-4 py-2 hover:underline">Contact</Link>
                </div>
                <div className="flex mt-4 space-x-4 md:mt-0">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <Facebook className="w-6 h-6" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                        <Twitter className="w-6 h-6" />
                    </a>
                   
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <Instagram className="w-6 h-6" />
                    </a>
                </div>
            </div>
            <div className="mt-8 ml-[60px]">
                <p className="text-sm">© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;