export default function Hero() {
  return (
    <section className="relative max-w-6xl mx-auto px-4 py-14 animate-fade-in">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[720px] h-[720px] rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-indigo-500/30 via-fuchsia-500/20 to-sky-500/30 animate-float-slow" />
      </div>
      <div className="text-center space-y-4">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
          What's your mood today?
        </h2>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#444] dark:text-[#a0a0a0]">
          <span className="typewriter inline-block">
            MoodRecipe understands your heart and speaks your taste language.
          </span>
        </p>
      </div>
    </section>
  );
}
