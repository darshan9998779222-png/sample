import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import {
  createProject,
  deleteProject,
  fetchProjects,
  type ProjectItem,
  type ProjectStatus,
} from '../lib/projectsApi';

const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  planned: 'Planned',
};

const CATEGORY_OPTIONS = [
  'Pyrolysis Plant',
  'Industrial Supply',
  'rCB Upgrading',
  'R&D / Pilot',
];

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [manageOpen, setManageOpen] = useState(false);
  const [adminSecret, setAdminSecret] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('active');
  const [summary, setSummary] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const items = await fetchProjects();
      setProjects(items);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!adminSecret.trim()) {
      setFeedback({ type: 'error', message: 'Enter the admin passphrase to add or remove projects.' });
      return;
    }
    if (!title.trim() || !summary.trim()) {
      setFeedback({ type: 'error', message: 'Project title and summary are required.' });
      return;
    }

    setSubmitting(true);
    try {
      const created = await createProject(
        {
          title: title.trim(),
          category: category.trim(),
          location: location.trim() || undefined,
          capacity: capacity.trim() || undefined,
          status,
          summary: summary.trim(),
        },
        adminSecret.trim(),
      );
      setProjects((prev) => [created, ...prev]);
      setTitle('');
      setLocation('');
      setCapacity('');
      setStatus('active');
      setSummary('');
      setFeedback({ type: 'success', message: `Added project "${created.title}".` });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to add project.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (project: ProjectItem) => {
    setFeedback(null);
    if (!adminSecret.trim()) {
      setManageOpen(true);
      setFeedback({
        type: 'error',
        message: 'Enter the admin passphrase in the Manage Projects panel before removing a project.',
      });
      return;
    }

    setDeletingId(project.id);
    try {
      await deleteProject(project.id, adminSecret.trim());
      setProjects((prev) => prev.filter((item) => item.id !== project.id));
      setFeedback({ type: 'success', message: `Removed project "${project.title}".` });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to remove project.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageMeta
        title="Projects | Kaya"
        description="Explore Kaya's tyre pyrolysis and recovered carbon black deployments, industrial supply initiatives, and facility projects."
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <span className="eyebrow">Projects &amp; Deployments</span>
              <h1 style={{ marginTop: '0.75rem' }}>Active facilities and material recovery projects</h1>
              <p style={{ marginTop: '1rem', fontSize: '1.0625rem' }}>
                Overview of Kaya&apos;s operational deployments, feedstock processing lines, and industrial
                offtake programs.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setManageOpen((prev) => !prev)}
              aria-expanded={manageOpen}
            >
              <Plus size={16} />
              {manageOpen ? 'Close Manage Projects' : 'Manage Projects'}
            </button>
          </div>
        </div>
      </section>

      {manageOpen && (
        <section className="section-sm section-bordered bg-surface">
          <div className="container">
            <div className="panel">
              <h2 style={{ fontSize: '1.35rem' }}>Add or remove projects</h2>
              <p style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>
                No user sign-in required. Enter your configured <code>ADMIN_SECRET</code> passphrase to
                publish a new project or remove an existing one.
              </p>

              <form onSubmit={handleAddProject} style={{ marginTop: '1.5rem' }}>
                <div className="form-grid">
                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="project-admin-secret" className="field-label">
                        Admin Passphrase<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="project-admin-secret"
                        type="password"
                        className="field-input"
                        placeholder="Matches Supabase ADMIN_SECRET"
                        value={adminSecret}
                        onChange={(e) => setAdminSecret(e.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="project-title" className="field-label">
                        Project Title<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="project-title"
                        type="text"
                        className="field-input"
                        placeholder="e.g. Gujarat Continuous Pyrolysis Line"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="project-category" className="field-label">
                        Category<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="project-category"
                        className="field-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="project-status" className="field-label">
                        Status
                      </label>
                      <select
                        id="project-status"
                        className="field-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      >
                        <option value="active">Active</option>
                        <option value="planned">Planned</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="project-location" className="field-label">
                        Location (Optional)
                      </label>
                      <input
                        id="project-location"
                        type="text"
                        className="field-input"
                        placeholder="e.g. Ahmedabad, India"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="project-capacity" className="field-label">
                        Capacity / Scale (Optional)
                      </label>
                      <input
                        id="project-capacity"
                        type="text"
                        className="field-input"
                        placeholder="e.g. 20 TPD tyre intake"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="project-summary" className="field-label">
                      Project Summary<span className="field-required" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="project-summary"
                      rows={3}
                      className="field-textarea"
                      placeholder="Describe the project scope, outputs, and operational status."
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'Saving project...' : 'Add Project'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      <section className="section-sm section-bordered bg-surface">
        <div className="container">
          {feedback && (
            <div
              className={`alert ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}
              role="status"
              style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }}
            >
              {feedback.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{feedback.message}</span>
            </div>
          )}

          {loading ? (
            <div className="panel">
              <p>Loading projects...</p>
            </div>
          ) : loadError ? (
            <div className="alert alert-error" role="alert">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <span>{loadError}</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => void loadProjects()}>
                  Retry
                </button>
              </div>
            </div>
          ) : projects.length === 0 ? (
            <div className="panel">
              <h2 style={{ fontSize: '1.25rem' }}>No projects published yet</h2>
              <p style={{ marginTop: '0.5rem' }}>
                Click <strong>Manage Projects</strong> above (or add rows in your Supabase <code>projects</code>{' '}
                table) to publish your first project.
              </p>
            </div>
          ) : (
            <Reveal>
              <div className="grid-2">
                {projects.map((project) => (
                  <article key={project.id} className="panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                          {project.category}
                        </span>
                        <span className="mono" style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                          {STATUS_LABELS[project.status] ?? project.status}
                        </span>
                      </div>

                      <h2 style={{ marginTop: '0.55rem', fontSize: '1.35rem' }}>{project.title}</h2>

                      {(project.location || project.capacity) && (
                        <p className="mono" style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.78 }}>
                          {[project.location, project.capacity].filter(Boolean).join(' • ')}
                        </p>
                      )}

                      <p style={{ marginTop: '0.85rem' }}>{project.summary}</p>
                    </div>

                    {manageOpen && (
                      <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          disabled={deletingId === project.id}
                          onClick={() => void handleDeleteProject(project)}
                        >
                          <Trash2 size={15} />
                          {deletingId === project.id ? 'Removing...' : 'Remove Project'}
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}

