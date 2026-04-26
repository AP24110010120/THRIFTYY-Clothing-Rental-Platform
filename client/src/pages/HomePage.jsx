import { motion, useInView, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Suspense, lazy, useRef, useState, useEffect } from 'react';
import Logo from '../components/Logo';
const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Curated Collections',
    description: 'Handpicked premium outfits from India\'s top designers.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Flexible Rentals',
    description: 'Choose your dates. Rent for a day, a week, or longer.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    title: 'Hassle-Free Returns',
    description: 'Easy pickup and drop-off. We handle the rest.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Sustainable Fashion',
    description: 'Look stunning. Reduce waste. Feel good about your choice.',
  },
];

const CATEGORIES = [
  { name: 'wedding', label: 'Wedding' },
  { name: 'party', label: 'Party' },
  { name: 'ethnic', label: 'Ethnic' },
  { name: 'casual', label: 'Casual' },
  { name: 'festive', label: 'Festive' },
  { name: 'designer', label: 'Designer' },
];

const STATS = [
  { num: 500, decimals: 0, suffix: '+', label: 'Premium Outfits' },
  { num: 50, decimals: 0, suffix: '+', label: 'Top Brands' },
  { num: 10, decimals: 0, suffix: 'K+', label: 'Happy Renters' },
  { num: 4.9, decimals: 1, suffix: '★', label: 'Average Rating' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ── Counters for scroll animation ──────────────────────────────────────────────
const Counter = ({ from, to, duration, decimals, suffix }) => {
  const [value, setValue] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      onUpdate(val) {
        setValue(val);
      },
      ease: "easeOut"
    });
    return () => controls.stop();
  }, [from, to, duration]);

  return <span>{Number(value).toFixed(decimals)}{suffix}</span>;
};

const AnimatedStat = ({ stat }) => {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="text-left" // No cards, just floating text
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-400 mb-2">
        {inView ? (
          <Counter 
            from={0} 
            to={stat.num} 
            duration={2.5} 
            decimals={stat.decimals} 
            suffix={stat.suffix} 
          />
        ) : (
          <span>0{stat.suffix}</span>
        )}
      </div>
      <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
    </motion.div>
  );
};

const CAROUSEL_IMAGES = [
  'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=400&h=560&fit=crop',
  'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&h=560&fit=crop',
];

const HomePage = () => {
  return (
    <div className="page-wrapper bg-[#0a0a0a]">
      {/* ───── HERO ───── */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-white">

        {/* BACKGROUND: 3D Carousel */}
        <div className="scene">
          <div className="carousel">
            {CAROUSEL_IMAGES.map((img, index) => (
              <div key={index} className="carousel__cell">
                <img src={img} alt={`Rental Outfit ${index + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* OVERLAY: radial gradient for readability */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.80) 55%, rgba(255,255,255,0.40) 100%)',
            backdropFilter: 'blur(1.5px)',
          }}
        />

        {/* FOREGROUND: Hero Content */}
        <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.6 }}
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <span className="px-4 py-1.5 rounded-full border border-teal-200 text-teal-600 text-sm font-semibold mb-8 bg-teal-50/80 tracking-wide">
              India's Premium Rental Platform
            </span>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-fraunces font-black leading-[1.05] tracking-tight text-dark-900 mb-2 uppercase">
              Dress for the
            </h1>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-fraunces font-black leading-[1.05] tracking-tight text-brand-500 mb-8 uppercase">
              Moment
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-dark-600 leading-relaxed mb-12 max-w-xl font-medium">
              Rent premium designer outfits for any special occasion without the permanent price tag.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link
                to="/clothes"
                className="px-10 py-4 bg-teal-500 text-white rounded-full font-bold text-base hover:bg-teal-600 transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
              >
                Browse Collection
              </Link>
              <Link
                to="/register"
                className="px-10 py-4 text-dark-900 font-bold text-base flex items-center gap-2 hover:text-teal-500 transition-colors duration-200"
              >
                Join Free
                <span className="text-lg">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── STATS ANIMATION SECTION ───── */}
      {/* Floating numbers on black background as requested */}
      <section className="py-32 bg-[#0a0a0a] border-y border-dark-700 relative overflow-hidden">
        <div className="page-container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 md:gap-8 px-4 md:px-12">
            {STATS.map((stat, i) => (
              <AnimatedStat key={i} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── CATEGORIES ───── */}
      <section className="py-24 bg-[#Fdfbf9]">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-3 text-dark-900">Shop by Occasion</h2>
            <p className="text-dark-600 font-medium">Find the perfect look for every moment</p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center"
          >
            {CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={item} className="w-full max-w-[320px]">
                <Link to={`/clothes?category=${cat.name}`} className="block w-full">
                  <div className="category-parent">
                    <div className="category-card">
                      <div className="category-logo">
                        <span className="circle circle1"></span>
                        <span className="circle circle2"></span>
                        <span className="circle circle3"></span>
                        <span className="circle circle4"></span>
                        <span className="circle circle5">
                          <Logo className="svg" />
                        </span>
                      </div>
                      <div className="category-glass"></div>
                      <div className="category-content">
                        <span className="title">{cat.label}</span>
                        <span className="text">Discover our exquisite {cat.label.toLowerCase()} collection curated for you.</span>
                      </div>
                      <div className="category-bottom">
                        <div className="category-view-more">
                          <button className="view-more-button">View more</button>
                          <svg className="svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"></path></svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───── FEATURES ───── */}
      <section className="py-24 bg-white">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-3 text-dark-900">Why Thriftyy?</h2>
            <p className="text-dark-600 max-w-md mx-auto font-medium">Everything you need to look amazing, without owning everything.</p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="bg-brand-50 border border-brand-100 rounded-3xl p-8 hover:border-brand-300 transition-colors shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-500/20 flex items-center justify-center text-brand-600 mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-dark-900 text-lg mb-3">{feature.title}</h3>
                <p className="text-sm text-dark-600 leading-relaxed font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="py-32 bg-[#Fdfbf9]">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[40px] bg-dark-900 border border-dark-700 p-16 text-center shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-500/5 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-500/5 blur-[100px] pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-sans text-5xl font-black mb-6 text-white tracking-tight">
                Your look awaits.
              </h2>
              <p className="text-gray-400 text-xl mb-10 max-w-lg mx-auto font-medium leading-relaxed">
                Join thousands of style-savvy renters. Create your free account and browse today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="btn-primary px-10 py-5 text-base shadow-[0_0_20px_rgba(45,212,191,0.2)] text-white hover:text-white"
                >
                  Start Renting Free
                </Link>
                <Link
                  to="/clothes"
                  className="btn-secondary px-10 py-5 text-base"
                >
                  Browse Collection
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
