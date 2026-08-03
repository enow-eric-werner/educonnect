import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Star, Zap, Shield, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div className="container" style={styles.heroContent}>
          <div className="badge badge-primary" style={{ marginBottom: '1.5rem', fontSize: '0.8rem' }}>
            🚀 The #1 Platform for Online Learning
          </div>
          <h1 style={styles.heroTitle}>
            Learn Without <span style={styles.heroGradient}>Limits</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Join thousands of learners and instructors on EduConnect. Explore expert-led courses in programming,
            design, marketing, and more — at your own pace.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/courses" className="btn btn-primary btn-lg">
              Browse Courses <ArrowRight size={18} />
            </Link>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-secondary btn-lg">
                Start Teaching
              </Link>
            )}
          </div>

          {/* Stats */}
          <div style={styles.stats}>
            {[
              { label: 'Courses', value: '10K+', icon: BookOpen },
              { label: 'Students', value: '200K+', icon: Users },
              { label: 'Avg Rating', value: '4.8★', icon: Star },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} style={styles.statItem}>
                <Icon size={18} color="var(--color-primary)" />
                <span style={styles.statValue}>{value}</span>
                <span style={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem' }}>Why EduConnect?</h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
              Everything you need to learn, create, and grow — all in one place.
            </p>
          </div>

          <div style={styles.featureGrid}>
            {[
              { icon: Zap, title: 'Learn at Your Pace', desc: 'Self-paced courses with lifetime access. Learn whenever and wherever you want.', color: '#f59e0b' },
              { icon: Shield, title: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience and proven track records.', color: '#10b981' },
              { icon: BarChart3, title: 'Track Your Progress', desc: 'Monitor your learning journey with a personalized dashboard and progress tracking.', color: '#6366f1' },
              { icon: Users, title: 'Community Learning', desc: 'Connect with fellow learners. Share insights, ask questions, and grow together.', color: '#8b5cf6' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card" style={styles.featureCard}>
                <div style={{ ...styles.featureIcon, background: `${color}22` }}>
                  <Icon size={24} color={color} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Ready to start your learning journey?
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
            Join EduConnect today and unlock your potential.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link to="/courses" className="btn btn-secondary btn-lg">
              Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  hero: {
    position: 'relative',
    padding: '6rem 0 5rem',
    overflow: 'hidden',
    textAlign: 'center',
  },
  heroBg: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.25) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  heroContent: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: 900,
    lineHeight: 1.1,
    marginBottom: '1.5rem',
    letterSpacing: '-0.02em',
  },
  heroGradient: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    color: 'var(--color-text-secondary)',
    maxWidth: '600px',
    marginBottom: '2.5rem',
    lineHeight: 1.7,
  },
  stats: {
    display: 'flex',
    gap: '2.5rem',
    marginTop: '3rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
  },
  statValue: { fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)' },
  statLabel: { fontSize: '0.8rem', color: 'var(--color-text-muted)', letterSpacing: '0.05em' },
  features: { padding: '5rem 0', background: 'var(--color-surface)' },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  featureCard: { padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  featureIcon: {
    width: '52px',
    height: '52px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.5rem',
  },
  ctaSection: {
    padding: '5rem 0',
    background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)',
  },
};

export default HomePage;
