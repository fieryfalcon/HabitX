import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
import Cookies from 'js-cookie';

const API_BASE_URL = 'http://localhost:5000/api';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  premium: boolean;
}

export const signInWithGoogle = async (): Promise<User> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const idToken = await result.user.getIdToken();

    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ idToken }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Authentication failed');
    }

    Cookies.set('accessToken', data.tokens.accessToken, { expires: 1/96 });
    Cookies.set('refreshToken', data.tokens.refreshToken, { expires: 7 });
    Cookies.set('idToken', data.tokens.idToken, { expires: 1 });

    return data.user;
  } catch (error) {
    console.error('Google sign-in error:', error);
    throw error;
  }
};

export const logout = async (): Promise<void> => {
  try {
    await signOut(auth);

    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
    Cookies.remove('idToken');
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

export const getUserProfile = async (): Promise<User> => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/profile`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch profile');
    }

    return await response.json();
  } catch (error) {
    console.error('Profile fetch error:', error);
    throw error;
  }
};

export const refreshAccessToken = async (): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Token refresh failed');
    }

    const data = await response.json();
    Cookies.set('accessToken', data.accessToken, { expires: 1/96 });
    Cookies.set('refreshToken', data.refreshToken, { expires: 7 });
  } catch (error) {
    console.error('Token refresh error:', error);
    throw error;
  }
};