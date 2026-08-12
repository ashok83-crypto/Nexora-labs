import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navLinks, company, logoImage } from '@/lib/data';
import ThemeToggle from '@/components/ui/ThemeToggle';
import MagneticButton from '@/components/ui/MagneticButton';

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <img src={logoImage} alt={company.name} className="h-9 w-9 rounded-lg object-cover transition-transform duration-500 group-hover:scale-110" />
      <span className="text-lg font-bold tracking-tight">{company.name}</span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 20));

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'glass border-b border-border/40' : 'border-b border-transparent'}`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <MagneticButton to="/contact" variant="primary" className="hidden sm:inline-flex !px-5 !py-2.5 !text-xs">
              Start a Project <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
            <button onClick={() => setOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 lg:hidden" aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-background lg:hidden">
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex h-full flex-col">
              <div className="flex h-16 items-center justify-between px-6">
                <Logo />
                <button onClick={() => setOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60"><X className="h-4 w-4" /></button>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2 px-6">
                {navLinks.map((link, i) => (
                  <motion.div key={link.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <Link to={link.to} onClick={() => setOpen(false)} className="block py-3 text-3xl font-semibold tracking-tight hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="p-6">
                <MagneticButton to="/contact" variant="primary" className="w-full" onClick={() => setOpen(false)}>Start a Project <ArrowRight className="h-4 w-4" /></MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}