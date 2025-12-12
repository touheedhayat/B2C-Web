import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      {/* Unique Elegant Logo Design */}
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Outer rotating ring - always rotating, stops on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary via-secondary to-primary opacity-80 animate-spin-slow group-hover:animate-none transition-all duration-1200" />
        
        {/* Inner hexagon shape */}
        <div className="absolute inset-[3px] rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center overflow-hidden">
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-x-full group-hover:translate-x-full" style={{ transition: 'transform 0.8s ease-in-out, opacity 0.3s' }} />
          
          {/* Logo Text with elegant styling */}
          <div className="relative z-10 flex flex-col items-center leading-none">
            <span className="text-primary-foreground font-display font-black text-lg tracking-tighter">B2C</span>
          </div>
        </div>
        
        {/* Corner accent */}
        <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-secondary shadow-lg shadow-secondary/50 group-hover:scale-125 transition-transform duration-300" />
      </div>
      
      {/* Company Name */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span className="text-foreground font-display font-bold text-xl leading-tight tracking-tight">B2C</span>
          <span className="text-primary font-display font-bold text-xl leading-tight">Services</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full" />
          <span className="text-muted-foreground text-[10px] font-medium uppercase tracking-widest">Limited</span>
        </div>
      </div>
    </Link>
  );
};

export default Logo;