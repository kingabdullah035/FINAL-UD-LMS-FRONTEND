import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api';

type Course = {
  id: string;
  title: string;
  code: string;
  description: string;
};

export default function CourseEdit() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [err, setErr] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<Course>(`/courses/${id}`);
        setCourse(res.data);
      } catch (e: any) {
        setErr(e?.response?.data?.error ?? 'Failed to load');
      }
    })();
  }, [id]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!course) return;
    setSaving(true);
    try {
      await api.put(`/courses/${id}`, {
        title: course.title,
        code: course.code,
        description: course.description, // <-- important
      });
      nav('/courses');
    } catch (e: any) {
      setErr(e?.response?.data?.error ?? 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  if (!course) return <div style={{ padding: 24 }}>{err ?? 'Loading…'}</div>;

  return (
    <section className="wrap">
      <h2>Edit Course</h2>
      <form className="form" onSubmit={save}>
        <label>
          Title
          <input
            value={course.title}
            onChange={(e) => setCourse({ ...course, title: e.target.value })}
            required
          />
        </label>

        <label>
          Code
          <input
            value={course.code}
            onChange={(e) => setCourse({ ...course, code: e.target.value })}
            required
          />
        </label>

        <label>
          Description
          <input
            value={course.description}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
            required
          />
        </label>

        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </form>
      {err && <p style={{ marginTop: 10 }}>{err}</p>}
    </section>
  );
}
