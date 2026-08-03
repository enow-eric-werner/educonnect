import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { courseAPI } from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { Course } from '../types';
import CourseCard from '../components/CourseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ErrorAlert from '../components/ErrorAlert';
import { PlusCircle, BookOpen, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const { data } = await courseAPI.getMyCourses();
      setCourses(data.courses);
    } catch {
      setError('Could not load your courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await courseAPI.getMyCourses();
        if (!cancelled) setCourses(data.courses);
      } catch {
        if (!cancelled) setError('Could not load your courses.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  const handleDelete = async (courseId: string, title: string) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await courseAPI.delete(courseId);
      setCourses((prev) => prev.filter((c) => c._id !== courseId));
      toast.success('Course deleted.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 className="page-title">My Dashboard</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
              Welcome back, <strong>{user?.username}</strong> 👋
            </p>
          </div>
          <Link to="/dashboard/courses/new" className="btn btn-primary">
            <PlusCircle size={16} /> Create Course
          </Link>
        </div>

        {/* Stats */}
        <div style={styles.statsRow}>
          {[
            { label: 'Total Courses', value: courses.length, color: '#6366f1' },
            { label: 'Total Students', value: courses.reduce((a, c) => a + c.enrollmentCount, 0), color: '#10b981' },
            { label: 'Total Reviews', value: courses.reduce((a, c) => a + c.totalReviews, 0), color: '#f59e0b' },
          ].map(({ label, value, color }) => (
            <div key={label} style={styles.statCard} className="card">
              <p style={{ fontSize: '2rem', fontWeight: 800, color }}>{value}</p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="divider" />

        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Your Courses</h2>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
            <LoadingSpinner size="lg" text="Loading courses..." />
          </div>
        ) : error ? (
          <ErrorAlert message={error} />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses yet"
            description="Create your first course and start teaching today."
            action={
              <Link to="/dashboard/courses/new" className="btn btn-primary">
                <PlusCircle size={15} /> Create your first course
              </Link>
            }
          />
        ) : (
          <div className="courses-grid animate-fade-in">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                actions={
                  <>
                    <Link to={`/dashboard/courses/${course._id}/edit`} className="btn btn-secondary btn-sm">
                      <Pencil size={13} /> Edit
                    </Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(course._id, course.title)}>
                      <Trash2 size={13} />
                    </button>
                  </>
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' },
  statCard: { padding: '1.5rem', textAlign: 'center' },
};

export default DashboardPage;
