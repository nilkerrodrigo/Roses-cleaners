import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  Home, 
  Building2, 
  Star,
  Users,
  CalendarCheck,
  Droplets,
  X
} from "lucide-react";

// Bubbles background component - Fixed to the screen for a global effect
const GlobalBubbles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/30 border border-white/40 backdrop-blur-[1px]"
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: "110%", 
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1
          }}
          animate={{ 
            y: "-10%",
            x: (Math.random() * 100) + (Math.sin(i) * 10) + "%",
          }}
          transition={{ 
            duration: Math.random() * 15 + 15, 
            repeat: Infinity, 
            delay: Math.random() * 20,
            ease: "linear"
          }}
          style={{
            width: Math.random() * 60 + 20 + "px",
            height: Math.random() * 60 + 20 + "px",
            boxShadow: "inset -5px -5px 10px rgba(255,255,255,0.5), inset 5px 5px 10px rgba(156,39,176,0.1)"
          }}
        >
          <div className="absolute top-1/4 left-1/4 w-1/4 h-1/4 bg-white/60 rounded-full blur-[1px]" />
        </motion.div>
      ))}
    </div>
  );
};

// Professional Modal Component for Policy/Terms
const Modal = ({ isOpen, onClose, title, content }: { isOpen: boolean, onClose: () => void, title: string, content: React.ReactNode }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-serif text-3xl text-slate-900">{title}</h3>
              <button 
                onClick={onClose}
                className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand hover:border-brand transition-all shadow-sm"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto prose prose-slate">
              {content}
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={onClose}
                className="bg-brand text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-dark transition-all"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const LOGO_URL = "https://word.rosescleaners.site/wp-content/uploads/2026/05/ChatGPT-Image-5-de-mai.-de-2026-17_17_59.png";

const BEFORE_AFTER_IMAGES = [
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.36.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.37.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.37-1.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.37-3.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.37-2.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.38.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.38-1.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.38-2.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.38-3.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.38-4.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.39.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.39-1.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.39-2.jpeg",
  "https://word.rosescleaners.site/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-04-at-19.09.39-3.jpeg"
];

const BeforeAfterCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (BEFORE_AFTER_IMAGES.length / 2));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-[3rem] shadow-2xl bg-white border-8 border-white p-2">
      <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-[2.5rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 grid grid-cols-2 gap-2"
          >
            <div className="relative group overflow-hidden">
              <img 
                src={BEFORE_AFTER_IMAGES[currentIndex * 2]} 
                alt="Before" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/20">
                Before
              </div>
            </div>
            <div className="relative group overflow-hidden">
              <img 
                src={BEFORE_AFTER_IMAGES[currentIndex * 2 + 1]} 
                alt="After" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-brand/80 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/20">
                 After
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {[...Array(BEFORE_AFTER_IMAGES.length / 2)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentIndex ? "w-8 bg-brand" : "w-3 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smsLink = "sms:+15082157656?body=Hi Rose! I'm interested in a free cleaning estimate.";
  const phoneDisplay = "(508) 215-7656";

  const privacyContent = (
    <div className="space-y-4 text-slate-600 font-medium">
      <p>At Rose's Professional Cleaning, we take your privacy seriously. This notice explains how we handle your data.</p>
      <h4 className="font-bold text-slate-900">1. Information Collection</h4>
      <p>We only collect the phone number and name you provide when contacting us for an estimate. We do not sell this data to third parties.</p>
      <h4 className="font-bold text-slate-900">2. Usage</h4>
      <p>Your information is used solely to coordinate cleaning services, provide quotes, and send reminders about scheduled appointments.</p>
      <h4 className="font-bold text-slate-900">3. Security</h4>
      <p>We treat your home and your data with the same level of respect and security. We don't store payment information directly on our servers.</p>
    </div>
  );

  const termsContent = (
    <div className="space-y-4 text-slate-600 font-medium">
      <p>By using our services, you agree to the following terms:</p>
      <h4 className="font-bold text-slate-900">1. Estimates</h4>
      <p>Free estimates are non-binding until a physical walk-through (if necessary) is completed and a final price is agreed upon.</p>
      <h4 className="font-bold text-slate-900">2. Cancellation Policy</h4>
      <p>We value our team's time. Please provide at least 24 hours notice for cancellations or rescheduling to avoid a potential fee.</p>
      <h4 className="font-bold text-slate-900">3. Satisfaction Guarantee</h4>
      <p>"If it's not sparkling, we're not done." If you are unsatisfied with any aspect of our clean, notify us within 24 hours and we will make it right.</p>
    </div>
  );

  return (
    <div className="min-h-screen selection:bg-brand selection:text-white bg-slate-50 relative">
      <GlobalBubbles />
      
      {/* Popups */}
      <Modal 
        isOpen={activeModal === "privacy"} 
        onClose={() => setActiveModal(null)} 
        title="Privacy Policy"
        content={privacyContent}
      />
      <Modal 
        isOpen={activeModal === "terms"} 
        onClose={() => setActiveModal(null)} 
        title="Terms of Service"
        content={termsContent}
      />

      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-200/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center overflow-hidden shadow-lg shadow-brand/10 transition-transform duration-300 group-hover:scale-105">
              <img src={LOGO_URL} alt="Rose's Professional Cleaning Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-10">
            <a href="#services" className="text-sm font-bold text-slate-600 hover:text-brand transition-colors">Services</a>
            <a href="#why-us" className="text-sm font-bold text-slate-600 hover:text-brand transition-colors">Why Us</a>
            <a href="#testimonials" className="text-sm font-bold text-slate-600 hover:text-brand transition-colors">Reviews</a>
          </div>

          <a 
            href={smsLink}
            className="bg-slate-900 hover:bg-brand text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2 group hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare size={18} className="group-hover:scale-110 transition-transform" />
            <span>GET FREE QUOTE</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-52 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[1000px] h-[1000px] bg-brand/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 text-brand text-[13px] font-black uppercase tracking-widest mb-8 border border-brand/10 shadow-sm animate-pulse">
                <Droplets size={16} />
                <span>Serving Massachusetts with Excellence</span>
              </div>
              <h1 className="font-serif text-6xl md:text-8xl leading-[0.95] text-slate-900 mb-8 tracking-tighter">
                Sparkling <span className="italic text-brand font-medium">Results</span> Every Single Time.
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-12 max-w-xl font-medium">
                Ditch the broom and reclaim your weekend. We provide high-end, reliable cleaning tailored to the busy American lifestyle. 
                <span className="text-brand font-bold"> Clean as a whistle, guaranteed.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <a 
                  href={smsLink}
                  className="bg-brand hover:bg-brand-dark text-white px-10 py-5 rounded-2xl text-xl font-black transition-all shadow-2xl shadow-brand/40 flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <motion.div 
                    className="absolute inset-0 bg-white/20 translate-x-[-100%]"
                    animate={{ x: "200%" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <MessageSquare size={24} />
                  <span>Text Us for a Price</span>
                </a>
                <a 
                  href={`tel:+15082157656`}
                  className="bg-white border-2 border-slate-200 hover:border-brand text-slate-900 px-10 py-5 rounded-2xl text-xl font-black transition-all flex items-center justify-center gap-3"
                >
                  <Phone size={24} />
                  <span>{phoneDisplay}</span>
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="relative lg:ml-auto"
            >
              <div className="relative z-10 group">
                <div className="absolute -inset-4 bg-brand/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
                <div className="aspect-[3/4] md:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border-8 border-white relative">
                  <img 
                    src="https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=1000" 
                    alt="Pristine Home Interior" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -left-10 bg-white p-5 rounded-3xl shadow-2xl z-20 flex items-center gap-4 hidden md:flex border border-slate-100"
              >
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                  <CheckCircle2 size={28} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase">Availability</p>
                  <p className="text-sm font-bold text-slate-900">Spots are flying!</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="font-serif text-5xl text-slate-900 mb-8 tracking-tight">The Best in the <span className="text-brand">Bay State</span></h2>
              <p className="text-lg text-slate-600 mb-8 font-medium">
                We aren't just another cleaning company. We're your neighbors, committed to making Massachusetts homes beautiful.
              </p>
              <div className="space-y-4">
                {["Elite Attention to Detail", "English-Speaking Staff", "Trustworthy & Vetted", "Affordable Flat Rates"].map((txt, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-slate-800">
                    <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand">
                      <CheckCircle2 size={16} />
                    </div>
                    {txt}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              <FeatureCard 
                icon={<Clock />}
                title="Saves You 10+ Hours"
                desc="Stop spending your weekends clutching a vacuum. Reclaim your time for family, hobbies, or just relaxing."
              />
              <FeatureCard 
                icon={<Users />}
                title="Locally Owned"
                desc="Based right here in Central MA. We know the area and care deeply about our local reputation."
              />
              <FeatureCard 
                icon={<CalendarCheck />}
                title="Flexible Scheduling"
                desc="Weekly, bi-weekly, or monthly. We fit your schedule like a glove. No long-term contracts."
              />
              <FeatureCard 
                icon={<Sparkles />}
                title="Detail Oriented"
                desc="We don't just dust; we deep clean. From baseboards to ceiling fans, we catch what others miss."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-24 bg-slate-50 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl mb-6 tracking-tight">Our Work <span className="italic text-brand font-medium">Speaks</span> for Itself</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium lowercase">
              Real results for real neighbors in massachusetts. take a look at our recent transformations.
            </p>
          </div>
          <BeforeAfterCarousel />
          <div className="mt-12 flex justify-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm font-bold text-slate-600">
              <Sparkles size={18} className="text-brand" />
              <span>100% Client Satisfaction Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-slate-950 text-white overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-5xl md:text-6xl mb-6">Cleaning for <span className="italic text-brand-light">Every Need</span></h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Whether it’s a quick refresh or a deep scrub, we’ve got the perfect package for your space.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PremiumServiceCard 
              icon={<Home size={32} />}
              title="Residential Cleaning"
              price="Starting at $120"
              features={["Living Space Dusting", "Kitchen Sanitization", "Bathroom Deep Clean", "Vacuuming & Mopping"]}
              recommended={true}
            />
            <PremiumServiceCard 
              icon={<Building2 size={32} />}
              title="Commercial Cleaning"
              price="Custom Quote"
              features={["Office Stations", "Breakroom Care", "Lobby Presentation", "Trash Removal"]}
            />
            <PremiumServiceCard 
              icon={<Sparkles size={32} />}
              title="Move In / Move Out"
              price="Deep Clean Focus"
              features={["Inside Cabinets", "Refrigerator Interior", "Window Sill Scrub", "Wall Spot Cleaning"]}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl mb-4">What Your Neighbors Say</h2>
            <div className="flex justify-center text-amber-500 gap-1 mb-2">
              {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="font-bold text-slate-400 uppercase tracking-widest text-sm">5-Star Rated Professional Service</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <Review 
              quote="Rose is a lifesaver. I work 50 hours a week and coming home to a house that smells this good is the highlight of my Friday."
              author="Sarah J., Framingham"
            />
            <Review 
              quote="The attention to detail is insane. They even cleaned the tracks of my sliding glass doors. Truly professional and trustworthy."
              author="Mark T., Worcester"
            />
            <Review 
              quote="Best cleaning service in the 508! Reliable, kind, and always leaves the place looking like a million bucks."
              author="Emily R., Marlborough"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-brand rounded-[3rem] p-12 lg:p-20 text-center text-white shadow-[0_40px_80px_-20px_rgba(156,39,176,0.3)] relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">Ready to see your <br className="hidden md:block" /> home <span className="italic underline decoration-white/30">transform</span>?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
              <a 
                href={smsLink}
                className="bg-white text-brand px-12 py-6 rounded-2xl text-2xl font-black hover:bg-slate-50 transition-all shadow-2xl flex items-center gap-3 w-full sm:w-auto justify-center"
              >
                <MessageSquare size={28} />
                <span>TEXT US NOW</span>
              </a>
              <div className="flex flex-col items-start text-left bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <span className="text-xs uppercase font-bold tracking-widest text-white/70">Or call directly</span>
                <span className="text-xl font-black">{phoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 items-start text-center md:text-left">
            <div className="md:col-span-2">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden shadow-sm">
                  <img src={LOGO_URL} alt="Rose's Professional Cleaning" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              </div>
              <p className="text-slate-500 font-medium max-w-sm mb-8 mx-auto md:mx-0">
                Premium cleaning services for Massachusetts residents. We turn messy houses into sparkling homes.
              </p>
            </div>
            
            <div>
              <h4 className="font-black text-slate-900 mb-6 uppercase tracking-widest text-xs">Reach Out</h4>
              <p className="text-slate-600 font-bold mb-1">{phoneDisplay}</p>
              <p className="text-slate-500 text-sm mb-6">Based in Central MA</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-3">
               <button 
                onClick={() => setActiveModal("privacy")}
                className="font-black text-slate-400 uppercase tracking-widest text-[10px] hover:text-brand transition-colors"
               >
                 Privacy Policy
               </button>
               <button 
                onClick={() => setActiveModal("terms")}
                className="font-black text-slate-400 uppercase tracking-widest text-[10px] hover:text-brand transition-colors"
               >
                 Terms of Service
               </button>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2024 Rose's Professional Cleaning. Built to Shine.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] hover:shadow-xl hover:shadow-slate-200/50 transition-all group relative bg-white">
      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand mb-6 shadow-sm group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}

function PremiumServiceCard({ icon, title, price, features, recommended = false }: { 
  icon: React.ReactNode, 
  title: string, 
  price: string, 
  features: string[],
  recommended?: boolean
}) {
  return (
    <div className={`relative p-10 rounded-[3rem] border transition-all ${
      recommended ? "bg-brand ring-4 ring-brand/20 border-transparent shadow-2xl shadow-brand/20" : "bg-white/5 border-white/10 hover:border-white/30"
    }`}>
      {recommended && (
        <div className="absolute top-0 right-10 -translate-y-1/2 bg-white text-brand px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
          Most Popular
        </div>
      )}
      <div className={`mb-10 inline-flex p-5 rounded-3xl ${recommended ? "bg-white/20 text-white" : "bg-white/10 text-brand-light"}`}>
        {icon}
      </div>
      <h3 className="text-3xl font-serif mb-2">{title}</h3>
      <p className={`font-black text-lg mb-8 ${recommended ? "text-white/80" : "text-brand-light"}`}>{price}</p>
      <ul className="space-y-4 mb-10">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-sm font-medium">
            <CheckCircle2 size={18} className={recommended ? "text-white/60" : "text-brand"} />
            <span className={recommended ? "text-white/90" : "text-slate-400"}>{f}</span>
          </li>
        ))}
      </ul>
      <a 
        href={`sms:+15082157656?body=I want to book the ${title}!`}
        className={`w-full block py-5 text-center rounded-2xl font-black uppercase tracking-widest transition-all ${
          recommended ? "bg-white text-brand hover:bg-slate-100 shadow-xl" : "bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        Book Now
      </a>
    </div>
  );
}

function Review({ quote, author }: { quote: string, author: string }) {
  return (
    <div className="flex flex-col">
      <div className="mb-6 text-brand">
        <Star size={24} fill="currentColor" />
      </div>
      <p className="text-2xl font-serif text-slate-800 leading-tight mb-8">
        "{quote}"
      </p>
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-1 w-8 bg-brand h-1 rounded-full" />
        <span className="font-black text-slate-400 uppercase tracking-widest text-[10px]">{author}</span>
      </div>
    </div>
  );
}
