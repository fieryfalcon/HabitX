'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import LoginButton from '@/components/LoginButton';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">HabitX</h1>
          <p className="text-gray-600">Track your habits, achieve your goals</p>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Welcome! Please sign in to continue
            </h2>
            <p className="text-gray-600 mb-6">
              Sign in with your Google account to start tracking your habits and building better routines.
            </p>
          </div>

          <div className="flex justify-center">
            <LoginButton />
          </div>

          <div className="text-xs text-gray-500 text-center">
            By signing in, you agree to our terms of service and privacy policy.
          </div>
        </div>
      </div>
    </div>
  );
}