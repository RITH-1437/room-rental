import type { Metadata } from 'next';
import { LoginForm } from '@/components/forms/login-form';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <h1 className="mb-6 text-xl font-semibold">Sign in</h1>
        <LoginForm />
      </Card>
    </main>
  );
}
