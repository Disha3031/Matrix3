'use client';

const AnalysisLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="relative flex items-center justify-center w-48 h-48">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute border-4 rounded-full border-primary/50"
            style={{
              width: `${(i + 1) * 4}rem`,
              height: `${(i + 1) * 4}rem`,
              animation: `pulse-ring ${1.5 + i * 0.5}s cubic-bezier(0.215, 0.61, 0.355, 1) infinite`,
            }}
          />
        ))}
        <svg
          className="w-16 h-16 text-primary animate-spin"
          style={{ animationDuration: '2s' }}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
      <h2 className="mt-8 text-2xl font-semibold tracking-wider uppercase text-primary text-glow-primary">
        Scanning...
      </h2>
      <p className="mt-2 text-muted-foreground">
        Analyzing image integrity and metadata...
      </p>
      <style jsx>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(0.33);
            opacity: 1;
          }
          80%,
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AnalysisLoader;
