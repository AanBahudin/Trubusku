import { navlist } from '@/utils/landingnavlist';
import { MenuIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { NavLink } from 'react-router';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu when clicking outside or pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <nav className={`py-3 w-full flex mx-auto transition-all duration-300 bg-background-card sticky top-0 z-50 ${isScrolled ? "shadow-lg" : "bg-white"}`}>
      <main className='w-[90%] lg:w-[80%] mx-auto flex justify-between items-center'>

        {/* left section */}
        <section className='w-1/8'>
          <Logo className='w-16 h-16' />
        </section>

        {/* navlinks */}
        <section className="hidden lg:flex items-center justify-center gap-x-6">
          {navlist.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              className={({ isActive }) =>
                `transition-colors duration-300 text-secondary-700 border-b-2 ${isActive ? 'border-primary-300' : 'border-transparent'} font-medium text-sm hover:text-primary-300`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </section>

        {/* mobile menu */}
        <div
          ref={menuRef}
          className=' lg:hidden w-50 relative flex flex-col items-end'
        >
          <MenuIcon
            onClick={() => setIsOpen(!isOpen)}
            className='hover:stroke-primary-700 duration-150 ease-in-out cursor-pointer'
          />

          <main
            className={`absolute overflow-hidden z-10 w-full rounded-lg border border-slate-200 top-7 flex-1 bg-background-card ${isOpen ? 'block' : 'hidden'}`}
          >
            <section className="flex flex-col items-start justify-start text-sm">
              {navlist.map((item) => (
                <NavLink
                  key={item.url}
                  to={item.url}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `w-full transition-colors duration-300 px-4 py-2 hover:bg-secondary-200 ${isActive ? 'text-primary-500' : 'text-secondary-900'} font-medium text-sm hover:text-primary-900`
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </section>
          </main>
        </div>

      </main>
    </nav>
  );
};

export default Navbar;