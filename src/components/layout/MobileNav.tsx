import { Link, useLocation } from "react-router-dom";
import { Home, User, FolderOpen, MessageSquare } from "lucide-react";

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: User },
    { name: "Portfolio", path: "/portfolio", icon: FolderOpen },
    { name: "Contact", path: "/contact", icon: MessageSquare },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-sm md:hidden">
      <div className="card-glass rounded-full px-5 py-3 shadow-elevation flex justify-between items-center transition-all duration-300 border border-border/40">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center gap-1 transition-all duration-300 relative group"
            >
              <div
                className={`p-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-accent text-white scale-110 shadow-glow-blue"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
                }`}
              >
                <Icon size={18} className="transition-transform duration-300 group-active:scale-90" />
              </div>
              <span
                className={`text-[10px] font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground/80"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;
