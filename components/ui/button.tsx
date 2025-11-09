export function Button({ className = "", variant = "primary", size = "md", ...props }) {
  const base = "inline-flex items-center justify-center font-medium transition rounded-2xl";
  const variants = {
    primary: "bg-black text-white hover:opacity-90",
    secondary: "bg-white text-black border hover:bg-slate-50",
  };
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2",
    lg: "px-5 py-3 text-base",
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
  );
}
