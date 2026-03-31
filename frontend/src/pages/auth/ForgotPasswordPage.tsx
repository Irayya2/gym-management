import { Link } from 'react-router-dom';
import { Button, Input, Card } from '@/components/ui';
import { Mail, ArrowLeft, Dumbbell, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-secondary)]">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Dumbbell size={22} className="text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">BICEPS</span>
          </Link>
        </div>

        <Card>
          {!submitted ? (
            <>
              <h1 className="text-xl font-bold text-white mb-1 text-center">Forgot your password?</h1>
              <p className="text-sm text-[var(--text-secondary)] text-center mb-6">No worries! Enter your email and we'll send you reset instructions.</p>

              <form className="space-y-4" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                <Input label="Email Address" type="email" placeholder="you@example.com" icon={<Mail size={16} />} id="reset-email" />
                <Button type="submit" fullWidth size="lg">Send Reset Link</Button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Check your email</h2>
              <p className="text-sm text-[var(--text-secondary)] mb-6">We've sent password reset instructions to your email address. Please check your inbox.</p>
              <Button variant="outline" fullWidth onClick={() => setSubmitted(false)}>Didn't receive? Resend</Button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="inline-flex items-center gap-1 text-sm text-[var(--text-tertiary)] hover:text-primary-500 transition-colors">
              <ArrowLeft size={14} /> Back to sign in
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
