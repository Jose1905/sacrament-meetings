import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getMeetingsCount } from "@/lib/meetings-db";
import { connection } from "next/server";
import { auth } from "@/auth";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-gutter py-10 sm:py-14">
      <Suspense fallback={null}>
        <UserWelcome />
      </Suspense>
      <section className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)] sm:gap-12">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            San Rafael Ward
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-tight sm:text-5xl">
            Sacrament meetings
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-muted">
            Find this Sunday&apos;s meeting or review the ward schedule,
            speakers, hymns, and announcements.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/meetings/current"
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-brand px-5 text-sm font-medium text-surface transition-colors hover:bg-brand-strong"
            >
              This Sunday&apos;s meeting
            </Link>
            <Link
              href="/meetings"
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-line px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              View all meetings
            </Link>
          </div>
          <Suspense fallback={<p>Loading meetings info…</p>}>
            <MeetingsCount />
          </Suspense>
        </div>
        <Image
          src="/chapel.jpg"
          alt="Exterior of a Latter-day Saint meetinghouse beneath a blue sky."
          width={900}
          height={500}
          sizes="(min-width: 640px) 50vw, 100vw"
          preload
          fetchPriority="high"
          className="aspect-[3/2] w-full rounded-md object-cover"
        />
      </section>
    </main>
  );
}

async function UserWelcome() {
  await connection();
  const session = await auth();

  if (!session?.user) return null;

  return <p>Welcome, {session.user.email}!</p>;
}

async function MeetingsCount() {
  await connection();
  let count: number | null = null;

  try {
    count = await getMeetingsCount();
  } catch (error) {
    console.error("Failed to load meeting count:", error);
  }

  if (count === null) return null;

  return (
    <p className="mt-5 text-sm text-muted">
      {count} {count === 1 ? "meeting" : "meetings"} in the schedule
    </p>
  );
}
