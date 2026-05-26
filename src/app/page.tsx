export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
          Automate your WhatsApp
          <br />
          <span className="text-emerald-600">with AI</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Minotaunt connects your business to WhatsApp with intelligent,
          AI-powered responses. Your customers get instant answers — you get
          more time to focus on what matters.
        </p>
        <div className="mt-10 flex gap-4">
          <a
            href="mailto:info@minotaunt.com"
            className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500"
          >
            Get Started
          </a>
        </div>
      </div>

      <div className="mt-32 grid gap-8 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Instant Replies
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            AI responds to your customers on WhatsApp 24/7, handling common
            questions automatically.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Any Business
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Restaurants, shops, services — Minotaunt adapts to your business
            type and learns your catalog.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Easy Setup
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Connect your WhatsApp Business number and start automating in
            minutes. No coding required.
          </p>
        </div>
      </div>
    </div>
  );
}
