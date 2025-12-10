import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
        <span className="text-primary-foreground font-display font-bold text-lg">B2C</span>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="flex flex-col">
        <span className="text-foreground font-display font-bold text-lg leading-tight">B2C Services</span>
        <span className="text-muted-foreground text-xs">Limited</span>
      </div>
    </Link>
  );
};

export default Logo;
