'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  // Debug logging for user data
  React.useEffect(() => {
    if (user) {
      console.log('User data in Dashboard:', {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        premium: user.premium
      });
    }
  }, [user]);

  // Function to validate and process Google image URL
  const processGoogleImageUrl = (url: string | null): string | null => {
    if (!url) return null;
    
    // If it's a Google profile image, try to make it more accessible
    if (url.includes('googleusercontent.com')) {
      // Remove size restrictions and add no-cache parameter
      const cleanUrl = url.replace(/=s\d+-c$/, '=s400-c');
      return cleanUrl;
    }
    
    return url;
  };

  // Function to get proxy URL for Google images
  const getProxyImageUrl = (url: string | null): string | null => {
    if (!url || !url.includes('googleusercontent.com')) return null;
    
    const encodedUrl = encodeURIComponent(url);
    return `http://localhost:5000/api/proxy-image?url=${encodedUrl}`;
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Logout failed. Please try again.');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
            >
              Logout
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center bg-gray-100 overflow-hidden">
                  {(() => {
                    const processedUrl = processGoogleImageUrl(user.photoURL);
                    const proxyUrl = getProxyImageUrl(user.photoURL);
                    const shouldShowImage = processedUrl && processedUrl.trim() !== '' && !imageError;
                    
                    return shouldShowImage ? (
                      <img
                        src={processedUrl}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.log('Direct image failed to load:', processedUrl);
                          console.log('Trying proxy URL:', proxyUrl);
                          if (proxyUrl && e.currentTarget.src !== proxyUrl) {
                            e.currentTarget.src = proxyUrl;
                          } else {
                            console.log('Both direct and proxy failed, showing fallback');
                            setImageError(true);
                            setImageLoading(false);
                          }
                        }}
                        onLoad={(e) => {
                          console.log('Image loaded successfully:', e.currentTarget.src);
                          setImageError(false);
                          setImageLoading(false);
                        }}
                        onLoadStart={(e) => {
                          console.log('Image loading started:', e.currentTarget.src);
                          setImageLoading(true);
                        }}
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-lg">
                        {user.displayName?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                    );
                  })()}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{user.displayName}</h3>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">User ID:</span>
                  <span className="text-gray-600 font-mono text-sm">{user.uid}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Premium Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.premium
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {user.premium ? 'Premium' : 'Free'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Account Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Display Name:</span>
                  <p className="text-gray-600">{user.displayName}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-medium text-blue-900 mb-2">Welcome to HabitX!</h3>
              <p className="text-blue-700">
                Your account has been successfully created and verified. You can now start using all the features available to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;