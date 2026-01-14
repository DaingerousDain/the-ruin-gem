import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Instagram, Clock, ChevronDown, Star, Wind, Music, Camera } from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-stone-900/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo: Large, Bold, Orange Frame, Mixed Text Color */}
          <div className="text-4xl md:text-7xl font-black tracking-widest uppercase border-4 md:border-8 border-orange-500 px-6 py-2 md:px-10 md:py-4">
            <span className="text-orange-500">The</span> <span className="text-white">Ruin</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm tracking-widest uppercase font-medium">
            {['Vibe', 'Menu', 'Gallery', 'Experience', 'Location'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-orange-500 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-stone-100" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-stone-900 border-t border-stone-800 p-6 flex flex-col space-y-4 md:hidden animate-fade-in-down">
            {['Vibe', 'Menu', 'Gallery', 'Experience', 'Location'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left py-2 text-lg uppercase tracking-wider hover:text-orange-500"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/g0NzQ2js/ruinhuts.png" 
            alt="The Ruin Atmosphere" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <p className="text-orange-400 tracking-[0.3em] uppercase mb-4 animate-fade-in-up">Hiriketiya • Sri Lanka</p>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-tight animate-fade-in-up delay-100">
            Sunset & <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Salt Water</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light animate-fade-in-up delay-200">
            Mexican fusion cuisine, ice cold drafts, and the best sunset view in the bay. Built into the ruins, designed for the moment.
          </p>
          <button 
            onClick={() => scrollToSection('menu')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-orange-900/50 animate-fade-in-up delay-300"
          >
            Explore the Menu
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-stone-500">
          <ChevronDown size={32} />
        </div>
      </header>

      {/* Vibe / About Section */}
      <section id="vibe" className="py-24 bg-stone-900 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block border-l-4 border-orange-500 pl-4">
                <h2 className="text-4xl font-bold uppercase tracking-tight">The Vibe</h2>
                <p className="text-stone-500 uppercase tracking-widest mt-2">More than just a beach bar</p>
              </div>
              <p className="text-stone-300 text-lg leading-relaxed">
                Nestled in the palm groves of Hiriketiya, The Ruin isn't just built on the beach—it's woven into it. With sun loungers that jut out over the water and architecture that embraces the natural decay of the coast, we offer a raw, stylish escape from the ordinary.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-stone-800 p-6 rounded-sm border border-stone-800 hover:border-orange-500/30 transition-all">
                  <Wind className="text-orange-500 mb-4" />
                  <h3 className="font-bold uppercase mb-2">Ocean Breeze</h3>
                  <p className="text-sm text-stone-400">Open-air design capturing the steady Hiri trade winds.</p>
                </div>
                <div className="bg-stone-800 p-6 rounded-sm border border-stone-800 hover:border-orange-500/30 transition-all">
                  <Music className="text-orange-500 mb-4" />
                  <h3 className="font-bold uppercase mb-2">Curated Sounds</h3>
                  <p className="text-sm text-stone-400">From sunset chill-out sessions to our famous bathroom radio.</p>
                </div>
              </div>
            </div>
            <div className="relative h-[600px] w-full group">
              <div className="absolute inset-0 border-2 border-stone-700 transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
              {/* Vibe Image: Full Color */}
              <img 
                src="https://i.postimg.cc/SKqbyF3T/theruinmain.png" 
                alt="The Ruin Main Vibe" 
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" className="py-24 bg-stone-950 text-stone-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Taste The Ruin</h2>
            <p className="text-stone-400 max-w-xl mx-auto">Mexican inspiration meets Sri Lankan soul. Fresh catch, bold spices, and cold drinks.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-stone-900 group overflow-hidden">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Tacos" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-2 py-1 uppercase">Best Seller</div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-orange-500 transition-colors">Mahi Mahi Tacos</h3>
                <p className="text-stone-400 mb-4 text-sm">Fresh caught Mahi Mahi, red cabbage slaw, chipotle mayo, and lime on handmade corn tortillas.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-stone-900 group overflow-hidden">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://i.postimg.cc/JhHnDBQ3/food2.png" 
                  alt="Tuna Tostada" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-orange-500 transition-colors">Tuna Tostada</h3>
                <p className="text-stone-400 mb-4 text-sm">Raw yellowfin tuna, avocado mousse, crispy leeks, and a sesame soy glaze.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-stone-900 group overflow-hidden">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Cocktails" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-2 py-1 uppercase">Happy Hour 5-7</div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-orange-500 transition-colors">Hiri Sunset</h3>
                <p className="text-stone-400 mb-4 text-sm">Arrack, passion fruit, lime, and a hint of chili. The perfect companion for the golden hour.</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16">
            <button className="border border-stone-600 hover:border-orange-500 hover:text-orange-500 text-stone-300 px-8 py-3 uppercase tracking-widest text-sm transition-all">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* NEW: Gallery Section */}
      <section id="gallery" className="py-24 bg-stone-900">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
             <Camera className="text-orange-500 mr-4" size={32} />
             <h2 className="text-4xl font-bold uppercase tracking-tight">The Scene</h2>
          </div>
          
          {/* Gallery Grid - Placeholders for your pics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {/* Placeholder 1 (Large) */}
             <div className="row-span-2 col-span-2 relative group overflow-hidden bg-stone-800 h-96">
                <img src="https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Gallery 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>
             
             {/* Placeholder 2 */}
             <div className="relative group overflow-hidden bg-stone-800 h-48">
                <img src="https://images.unsplash.com/photo-1571765069792-75d8d0554173?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Gallery 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>

             {/* Placeholder 3 */}
             <div className="relative group overflow-hidden bg-stone-800 h-48">
                <img src="https://images.unsplash.com/photo-1585822769213-39d6796d84d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Gallery 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>

             {/* Placeholder 4 */}
             <div className="relative group overflow-hidden bg-stone-800 h-64">
                <img src="https://images.unsplash.com/photo-1473186578172-c141e6798cf4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Gallery 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>

             {/* Placeholder 5 */}
             <div className="relative group overflow-hidden bg-stone-800 h-64">
                <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Gallery 5" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>

             {/* Placeholder 6 */}
             <div className="relative group overflow-hidden bg-stone-800 h-64">
                <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Gallery 6" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" />
             </div>
          </div>
        </div>
      </section>

      {/* Experience / Reviews Section */}
      <section id="experience" className="py-24 bg-stone-900 border-t border-stone-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="order-2 md:order-1 grid grid-cols-1 gap-6">
                <div className="bg-stone-800 p-8 relative">
                  <div className="absolute -top-4 -left-4 bg-orange-500 text-white p-2">
                    <Star size={20} fill="currentColor" />
                  </div>
                  <p className="text-stone-300 italic mb-4">"I would say the best tasting food in Hiriketiya. We ordered everything on the menu twice. Owned by a UK man and his family who now live here... wonderful service."</p>
                  <p className="text-orange-400 font-bold text-sm uppercase">- Jr H. (Google Review)</p>
                </div>
                <div className="bg-stone-800 p-8 relative">
                   <div className="absolute -top-4 -left-4 bg-orange-500 text-white p-2">
                    <Star size={20} fill="currentColor" />
                  </div>
                  <p className="text-stone-300 italic mb-4">"The layout is super cool, with the ruins built right into the space... Honestly one of the highlights of my day."</p>
                  <p className="text-orange-400 font-bold text-sm uppercase">- Francesco G.</p>
                </div>
                 <div className="bg-stone-800 p-8 relative border border-orange-500/20">
                   <h4 className="text-orange-500 font-bold uppercase mb-2 text-sm tracking-widest">Insider Tip</h4>
                  <p className="text-stone-300 italic">"The loos are the absolute highlight of Ruin... They play the most bizarre, satirical 'theme park' radio. It is the sound of pure, slightly unhinged bathroom luxury."</p>
                </div>
             </div>
             
             <div className="order-1 md:order-2 text-right">
                <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">
                  Sunset <br/>
                  <span className="text-stone-700">Sessions</span>
                </h2>
                <p className="text-stone-400 text-lg mb-8 max-w-md ml-auto">
                  When the sun hits the water, The Ruin comes alive. Grab a lounger on the deck, order a cold one, and watch the surfers catch the last waves of the day.
                </p>
                <div className="aspect-video w-full bg-stone-800 overflow-hidden relative group">
                   <img 
                    src="https://images.unsplash.com/photo-1615880480595-f5f9b4fb530e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Sunset Crowd"
                    className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
                   />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Location / Footer */}
      <footer id="location" className="bg-stone-950 pt-24 pb-12 border-t border-stone-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="text-2xl font-bold tracking-widest uppercase text-white mb-6">
                The Ruin
              </div>
              <p className="text-stone-500 mb-6 max-w-xs">
                A beach club built on the edge of the Indian Ocean. Good food, good people, good times.
              </p>
              <div className="flex space-x-4">
                 <a href="#" className="w-10 h-10 border border-stone-700 rounded-full flex items-center justify-center text-stone-400 hover:border-orange-500 hover:text-orange-500 transition-all">
                   <Instagram size={18} />
                 </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-widest mb-6">Find Us</h4>
              <ul className="space-y-4 text-stone-400">
                <li className="flex items-start">
                  <MapPin className="mr-3 text-orange-500 shrink-0" size={20} />
                  <span>Hiriketiya Beach Road,<br/>Dikwella, Sri Lanka</span>
                </li>
                <li className="flex items-center">
                  <Clock className="mr-3 text-orange-500 shrink-0" size={20} />
                  <span>Daily: 12:00 PM - Late</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase tracking-widest mb-6">Get In Touch</h4>
              <p className="text-stone-500 mb-4">No reservations for sunset - come early to grab a spot on the deck.</p>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="w-full h-80 bg-stone-800 rounded-sm overflow-hidden mb-12">
             <iframe 
               width="100%" 
               height="100%" 
               id="gmap_canvas" 
               src="https://maps.google.com/maps?q=5.9627092,80.7088307&t=&z=15&ie=UTF8&iwloc=&output=embed" 
               frameBorder="0" 
               scrolling="no" 
               marginHeight="0" 
               marginWidth="0"
               title="The Ruin Location"
             ></iframe>
          </div>

          <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center text-stone-600 text-xs uppercase tracking-wider">
            <p>&copy; {new Date().getFullYear()} The Ruin Hiriketiya. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#" className="hover:text-stone-400">Privacy</a>
              <a href="#" className="hover:text-stone-400">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;