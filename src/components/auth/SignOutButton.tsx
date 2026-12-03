'use client';

import { useAuth } from './AuthGate';

export function SignOutButton() {
  const { signOut } = useAuth();
  return (
    <button
      onClick={signOut}
      className="ml-auto text-sm text-muted hover:text-foreground transition-colors"
    >
      Salir
    </button>
  );
}
