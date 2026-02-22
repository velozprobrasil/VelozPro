export default function SearchAnimation() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative w-full h-full flex items-center justify-center">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-emerald-500/20 rounded-full animate-ping-slow"
            style={{
              width: `${(i + 1) * 20}%`,
              height: `${(i + 1) * 20}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
