import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

type Course = { id: string; title: string; code: string; description: string };

export default function CoursesList() {
  const [items, setItems] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', code: '', description: '' });
  const [err, setErr] = useState<string|undefined>();

  async function load() {
    try {
      setLoading(true);
      const res = await api.get<Course[]>('/courses');
      setItems(res.data);
      setErr(undefined);
    } catch (e: any) {
      setErr(e?.response?.data?.error ?? 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function createCourse(e: React.FormEvent) {
    e.preventDefault();
    await api.post('/courses', {
      title: form.title,
      code: form.code,
      description: form.description,   // << important
    });
    setForm({ title: '', code: '', description: '' });
    load();
  }

  async function remove(id: string) {
    await api.delete(`/courses/${id}`);
    load();
  }

  if (loading) return <div style={{ padding: 24 }}>Loading courses…</div>;

  return (
    <section className="wrap">
      <h2>Courses</h2>
      {err && <p>{err}</p>}

      <div className="grid">
        {items.map(c => (
          <div key={c.id} className="card">
            <h3>{c.title}</h3>
            <p><b>{c.code}</b></p>
            <p>{c.description}</p>
            <div className="row">
              <Link to={`/courses/${c.id}`}>Edit</Link>
              <button onClick={() => remove(c.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Add a new course</h3>
      <form className="form" onSubmit={createCourse}>
        <label>Title
          <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
        </label>
        <label>Code
          <input value={form.code} onChange={e=>setForm({...form, code:e.target.value})} required />
        </label>
        <label>Description
          <input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required />
        </label>
        <button type="submit">Save</button>
      </form>
    </section>
  );
}
