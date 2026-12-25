import type { Metadata } from 'next';
import { LoginForm } from '@/components/forms/login-form';
import { BrandMarkIcon } from '@/components/ui/icons';

export const metadata: Metadata = { title: 'Sign in' };

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=85';

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left: Clean Architectural Photography */}
      <div className="relative hidden overflow-hidden bg-neutral-100 lg:block">
        <img
          src={HERO_IMAGE}
          alt="Bright minimalist apartment interior"
          className="animate-fade-in h-full w-full object-cover"
        />
        <div className="absolute top-6 left-6 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 shadow-sm">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BrandMarkIcon className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-950">Room Rental</span>
        </div>
      </div>

      {/* Right: Minimal Sign-in Form */}
      <div className="flex flex-col items-center justify-center px-6 py-12 sm:px-10">
        <div className="animate-fade-in-up w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <BrandMarkIcon className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-neutral-950">
              Room Rental
            </span>
          </div>

          <h1 className="mb-6 text-2xl font-semibold tracking-tight text-neutral-950">Sign in</h1>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
