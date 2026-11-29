import { LoginForm } from '@/components/login-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Log In',
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-gutter py-10 sm:py-14">
      <section
        aria-labelledby="login-title"
        className="grid w-full overflow-hidden rounded-lg border border-line bg-surface shadow-[0_12px_40px_rgba(32,53,45,0.08)] md:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="relative hidden min-h-[28rem] flex-col justify-between bg-brand p-8 text-surface md:flex md:p-10">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, #fffefa 0, transparent 30%), radial-gradient(circle at 80% 75%, #fffefa 0, transparent 24%)',
            }}
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-surface/70">
              San Rafael Ward
            </p>
            <h1 className="mt-3 max-w-sm text-3xl font-semibold leading-tight">
              Sacrament meeting administration
            </h1>
          </div>
          <p className="relative max-w-xs text-sm leading-6 text-surface/75">
            Sign in to manage the ward schedule, speakers, hymns, and
            announcements.
          </p>
        </div>

        <div className="flex min-h-[28rem] items-center px-6 py-10 sm:px-10 md:px-12">
          <div className="w-full">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent md:hidden">
              San Rafael Ward
            </p>
            <h1
              id="login-title"
              className="text-3xl font-semibold sm:text-4xl"
            >
              Sign in
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Enter your account details to continue.
            </p>
            <div className="mt-8">
              <LoginForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}