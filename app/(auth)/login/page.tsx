import LandingAuth from '@/components/auth/LandingAuth';

/**
 * Public login route. Authenticated visitors are redirected to /learn
 * inside LandingAuth (redirectIfAuthenticated).
 */
export default function LoginPage() {
  return <LandingAuth redirectIfAuthenticated />;
}
