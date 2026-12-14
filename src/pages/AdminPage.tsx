import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function AdminPage() {
  const { isAdmin, authStatus, login, setup, notify } = useAdminAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  useDocumentMeta({
    title: 'Admin Sign In – Mansa Enterprises',
    description:
      'Administrator sign-in for Mansa Enterprises live website editing, product management, and image publishing.',
  });

  // Redirect authenticated administrators directly to the live website homepage
  useEffect(() => {
    if (isAdmin) {
      navigate('/', { replace: true });
    }
  }, [isAdmin, navigate]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (authStatus?.needsSetup && password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const result = authStatus?.needsSetup ? await setup(password) : await login(password);
      if (!result.ok) {
        setAuthError(result.error || 'Authentication failed.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      notify('ok', 'Admin Editing Mode enabled. Browse any page to edit products, images, categories, or sectors.');
      navigate('/', { replace: true });
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-[#F4F6F9] py-10 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Admin Sign In' }]} />

        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 mt-6 shadow-sm">
          <div className="flex items-center gap-2.5 text-[#092D62] mb-2">
            <Lock className="w-5 h-5 text-[#164E91]" aria-hidden="true" />
            <h1 className="text-xl font-bold">
              {authStatus?.needsSetup ? 'First-Run Admin Setup' : 'Administrator Sign In'}
            </h1>
          </div>
          <p className="text-sm text-[#526074] leading-relaxed">
            {authStatus?.needsSetup
              ? 'Create a secure administrator password (minimum 8 characters). After setup, you will be redirected to the live Mansa Enterprises website with inline editing controls unlocked.'
              : 'Sign in with your administrator password to enable inline editing across the live website.'}
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-[#202938] mb-1.5">
                {authStatus?.needsSetup ? 'Create Admin Password' : 'Admin Password'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={authStatus?.needsSetup ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
              />
            </div>

            {authStatus?.needsSetup && (
              <div>
                <label htmlFor="admin-confirm" className="block text-sm font-medium text-[#202938] mb-1.5">
                  Confirm Admin Password
                </label>
                <input
                  id="admin-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-60 transition-colors"
            >
              {authLoading
                ? 'Verifying...'
                : authStatus?.needsSetup
                ? 'Save Password & Open Live Site'
                : 'Sign In & Open Live Site'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
