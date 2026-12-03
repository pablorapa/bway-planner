'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { getSupabase } from '@/lib/supabase';
import { queryClient } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';

type Status = 'loading' | 'signed-out' | 'checking' | 'allowed' | 'denied';

const AuthContext = createContext<{ email: string | null; signOut: () => Promise<void> }>({
  email: null,
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthGate({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const supabase = getSupabase();

    const handleSession = async (s: Session | null) => {
      setSession(s);
      if (!s) {
        setStatus('signed-out');
        return;
      }
      setStatus('checking');
      const { data, error } = await supabase.rpc('is_allowed_user');
      setStatus(!error && data === true ? 'allowed' : 'denied');
    };

    supabase.auth.getSession().then(({ data }) => handleSession(data.session));

    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      // INITIAL_SESSION ya lo cubre getSession; TOKEN_REFRESHED no cambia el usuario.
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
        // Fuera del callback para no bloquear el lock interno de supabase-js.
        setTimeout(() => handleSession(s), 0);
      }
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = () =>
    getSupabase().auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });

  const signOut = useCallback(async () => {
    await getSupabase().auth.signOut();
    queryClient.clear();
  }, []);

  if (status === 'loading' || status === 'checking') {
    return <CenteredMessage>Cargando…</CenteredMessage>;
  }

  if (status === 'signed-out') {
    return (
      <CenteredMessage>
        <h1 className="text-2xl font-bold text-foreground">🎭 Broadway Planner</h1>
        <p className="text-muted">Iniciá sesión para continuar.</p>
        <Button onClick={signIn}>Entrar con Google</Button>
      </CenteredMessage>
    );
  }

  if (status === 'denied') {
    return (
      <CenteredMessage>
        <h1 className="text-xl font-semibold text-foreground">Esta cuenta no tiene acceso</h1>
        <p className="text-muted">{session?.user.email}</p>
        <Button variant="outline" onClick={signOut}>
          Cerrar sesión
        </Button>
      </CenteredMessage>
    );
  }

  return (
    <AuthContext.Provider value={{ email: session?.user.email ?? null, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

function CenteredMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
      {children}
    </div>
  );
}
