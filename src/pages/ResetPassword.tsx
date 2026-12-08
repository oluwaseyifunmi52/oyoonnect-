import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, CheckCircle2, KeyRound } from 'lucide-react'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { authService } from '../services/authService'
import { Logo } from '../components/layout/Logo'
import './Login.css'

export default function ResetPassword() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [token, setToken] = useState(searchParams.get('token') || '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [complete, setComplete] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!token.trim()) return setError('Your password reset token is missing or expired.')
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      return setError('Use at least 8 characters, including uppercase, lowercase, and a number.')
    }
    if (password !== confirmPassword) return setError('Passwords do not match.')
    setLoading(true)
    try {
      await authService.resetPassword({ token: token.trim(), password, confirmPassword })
      setComplete(true)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The password could not be reset.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-page__hero" aria-hidden="true">
        <div className="login-page__hero-gradient" />
        <img src="/images/Nigeria.jpeg" alt="" className="login-page__hero-image" loading="eager" />
        <div className="login-page__hero-content">
          <Logo subtitle />
          <p className="login-page__eyebrow">NIGERIA</p>
          <h1 className="login-page__hero-title">Nigeria, Connected.</h1>
          <p className="login-page__hero-description">One platform to find services, hire talent, grow your business, and connect with your community across all 36 states and the FCT.</p>
        </div>
      </div>
      <div className="login-page__form-wrapper">
        <div className="login-page__form-card">
          <div className="login-page__form-header">
            <Link to="/login" className="auth-back-link" aria-label="Back to login"><ArrowLeft size={20} /></Link>
            <Logo subtitle link={false} />
            <h1 className="section-heading__title">{complete ? 'Password updated' : 'Choose a new password'}</h1>
            <p className="section-heading__subtitle">{complete ? 'Your password has been changed. Sign in with your new password.' : 'Choose a strong password for your account.'}</p>
          </div>
          {error && <div className="auth-error" role="alert"><AlertCircle size={18} aria-hidden="true" /><span>{error}</span></div>}
          {complete ? (
            <div className="auth-form signup-success">
              <div className="success-icon"><CheckCircle2 size={48} /></div>
              <Button type="button" size="lg" className="auth-submit" fullWidth onClick={() => navigate('/login')}>Back to Sign In</Button>
            </div>
          ) : (
            <form onSubmit={submit} className="auth-form" noValidate>
              {!token && <Input label="Reset token" name="token" type="text" autoComplete="one-time-code" placeholder="Enter your reset token" value={token} onChange={(event) => setToken(event.target.value)} icon={<KeyRound size={18} />} />}
              <Input label="New password" name="password" type="password" autoComplete="new-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
              <Input label="Confirm new password" name="confirmPassword" type="password" autoComplete="new-password" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
              <Button type="submit" size="lg" className="auth-submit" disabled={loading} fullWidth>{loading ? 'Updating password...' : 'Update Password'}</Button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}

