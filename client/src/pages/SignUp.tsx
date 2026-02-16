import React, { useState } from 'react';
import { useLocation } from 'wouter';
import AuthLayout from '@/components/AuthLayout';
import FormInput from '@/components/FormInput';
import { Button } from '@/components/ui/button';

/**
 * Sign Up Page
 * 
 * Design Philosophy: Official institutional authority with warm accessibility
 * - Clear form hierarchy with email, password, and confirmation fields
 * - Real-time password validation feedback
 * - Easy navigation to login page
 * 
 * Color Scheme: Red (#C84C3C) for primary actions, green accents
 * Typography: Poppins for headings, Inter for body
 */
export default function SignUp() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Sign up attempt:', { email, password });
      // In a real app, this would create an account with a backend
      setIsLoading(false);
      // Redirect to login after successful signup
      setLocation('/login');
    }, 1000);
  };

  const heroImage = 'https://private-us-east-1.manuscdn.com/sessionFile/IPqyOzi9O9fxQiSkgJiZGG/sandbox/ZCOkWq0MgK7v5oDNC4n0ks-img-1_1770620878000_na1fn_Y2FidXlhby1zZWFsLWhlcm8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvSVBxeU96aTlPOWZ4UWlTa2dKaVpHRy9zYW5kYm94L1pDT2tXcTBNZ0s3djVvRE5DNG4wa3MtaW1nLTFfMTc3MDYyMDg3ODAwMF9uYTFmbl9ZMkZpZFhsaGJ5MXpaV0ZzTFdobGNtOC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MnVYhyAuLnPu-d41QO283LF8wXRLMGxLHPYBetEppi7bm8DGvDP4w2wnfi4OiGaSdmceeE899t-qumesU-B5yvHewHgUEqAzqyXJxgmHA49hN3Z0WK7-o2e3n3znnq0uKOgQvLyZ9ppqp~wqz0fe7ChjQ5b5SYGLQQqQq6HnyC2LZ-ouv9o4M9EQzgnO3ZY2iT9n~UxX6Y7SVKey49FtmR~jOceFPz5QQcBSe3wr7DU5rp0bMTVrXq~Ev~~-nGe70WAGU0Kd0OrLu7ydPE8nKs9AOmPAD8cMqvtmK6HX06ZthGVCVH3U9OvkPunCaml2-pBXipNFczfGtydnIwpjWg__';

  return (
    <AuthLayout backgroundImage={heroImage}>
      <div className="w-full">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-[#2C3E50] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Create Account
          </h2>
          <p className="text-sm text-[#6B7280]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Join Cabuyao City Monitoring System
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormInput
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon="email"
            label="Email Address"
            error={errors.email}
            required
          />

          <FormInput
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon="lock"
            label="Password"
            error={errors.password}
            required
          />

          <FormInput
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            icon="lock"
            label="Confirm Password"
            error={errors.confirmPassword}
            required
          />

          {/* Password Requirements */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-xs font-medium text-blue-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Password Requirements:
            </p>
            <ul className="text-xs text-blue-800 space-y-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li className={password.length >= 8 ? 'text-green-600' : ''}>
                ✓ At least 8 characters
              </li>
              <li>✓ Mix of uppercase and lowercase letters</li>
              <li>✓ At least one number</li>
            </ul>
          </div>

          {/* Sign Up Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#C84C3C] hover:bg-[#8B3A2B] text-white font-medium py-2.5 rounded-md transition-colors duration-200"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-[#E8E4E0]" />
          <span className="px-3 text-sm text-[#9CA3AF]" style={{ fontFamily: 'Inter, sans-serif' }}>
            or
          </span>
          <div className="flex-1 border-t border-[#E8E4E0]" />
        </div>

        {/* Social Sign Up */}
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            className="flex-1 py-2 px-4 border border-[#E8E4E0] rounded-md hover:bg-[#F5F3F0] transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 c0-3.331,2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.461,2.268,15.365,1,12.545,1 C6.477,1,1.54,5.952,1.54,12s4.938,11,11.005,11c6.33,0,11.767-4.369,11.767-11c0-0.713-0.82-1.546-0.984-1.546H12.545z" />
            </svg>
          </button>
          <button
            type="button"
            className="flex-1 py-2 px-4 border border-[#E8E4E0] rounded-md hover:bg-[#F5F3F0] transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </button>
        </div>

        {/* Sign In Link */}
        <p className="text-center text-sm text-[#6B7280]" style={{ fontFamily: 'Inter, sans-serif' }}>
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => setLocation('/')}
            className="text-[#C84C3C] hover:text-[#8B3A2B] font-medium transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
