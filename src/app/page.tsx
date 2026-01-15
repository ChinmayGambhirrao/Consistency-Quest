export default function Home() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-500">
          Welcome to
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Consistency Quest
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Turn your habits into quests and your days into streaks. Track check-ins, chase
          your longest streaks, and stay accountable with a simple, focused dashboard.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Today
          </p>
          <p className="mt-2 text-3xl font-semibold">0</p>
          <p className="mt-1 text-xs text-muted-foreground">
            streaks checked in so far.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Current longest streak
          </p>
          <p className="mt-2 text-3xl font-semibold">0 days</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Create a streak and start checking in daily.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Active quests
          </p>
          <p className="mt-2 text-3xl font-semibold">0</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Quests are streaks with milestones and rewards.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed bg-muted/40 p-6 text-sm text-muted-foreground">
        You’ll see your latest streaks, upcoming milestones, and rewards here once you
        wire up the streak creation flow. For now, the database, auth, and UI shell are
        ready for you to build on.
      </div>
    </section>
  );
}

