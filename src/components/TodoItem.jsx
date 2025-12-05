import { useState, useMemo } from 'react';

function getPriorityBadgeClass(priority) {
  if (priority === 'high') return 'badge bg-danger';
  if (priority === 'low') return 'badge bg-secondary';
  return 'badge bg-warning text-dark';
}

function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString();
}

function capitalizeFirstLetter(string) {
  if (typeof string !== 'string' || string.length === 0) {
    return '';
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const { id, text, completed, priority, dueDate, createdAt } = todo;

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(text);

  const overdue = useMemo(() => {
    if (!dueDate || completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(dueDate);
    d.setHours(0, 0, 0, 0);
    return d < today;
  }, [dueDate, completed]);

  const handleSave = () => {
    const t = draft.trim();
    if (!t) return setIsEditing(false);
    if (t !== text) onUpdate(id, { text: t });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this task permanently?')) {
      onDelete(id);
    }
  };

  return (
    <div
      className='card border-0 mb-3 position-relative'
      style={{
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
      }}>
      {/* Mobile badge in top-right */}
      <span
        className={
          'd-sm-none position-absolute top-0 end-0 m-2 ' + getPriorityBadgeClass(priority)
        }>
        {capitalizeFirstLetter(priority)}
      </span>

      <div className='card-body p-3'>
        {/* Top Row */}
        <div className='d-flex align-items-center gap-3'>
          {/* Checkbox icon (center aligned) */}
          <button
            className='btn p-0 border-0 d-flex align-items-center'
            onClick={() => onToggle(id)}
            style={{
              fontSize: '1.8rem',
              color: completed ? '#28a745' : '#6c757d',
            }}
            aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}>
            {completed ? (
              <i className='bi bi-check-circle-fill' />
            ) : (
              <i className='bi bi-circle' />
            )}
          </button>

          {/* Text & dates */}
          <div className='flex-grow-1'>
            {isEditing ? (
              <input
                className='form-control form-control-sm mb-2'
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                autoFocus
              />
            ) : (
              <p
                className={
                  'fw-semibold mb-1 ' +
                  (completed ? 'text-decoration-line-through text-muted' : '')
                }>
                {text}
              </p>
            )}

            <div className='small text-muted'>
              {dueDate && (
                <span className={overdue ? 'text-danger fw-semibold me-2' : 'me-2'}>
                  Due: {formatDate(dueDate)} {overdue && '(Overdue)'}
                </span>
              )}
              <span>Created: {formatDate(createdAt)}</span>
            </div>
          </div>

          {/* Desktop badge */}
          <span className={'d-none d-sm-inline-block ' + getPriorityBadgeClass(priority)}>
            {capitalizeFirstLetter(priority)}
          </span>
        </div>

        {/* Desktop buttons (right aligned) */}
        <div className='d-none d-sm-flex justify-content-end gap-2 mt-3'>
          {isEditing ? (
            <>
              <button className='btn btn-success btn-sm px-3' onClick={handleSave}>
                <i className='bi bi-check2 me-1' />
                Save
              </button>
              <button
                className='btn btn-outline-secondary btn-sm px-3'
                onClick={() => {
                  setIsEditing(false);
                  setDraft(text);
                }}>
                <i className='bi bi-x me-1' />
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className='btn btn-outline-primary btn-sm px-3'
                onClick={() => setIsEditing(true)}>
                <i className='bi bi-pencil-square me-1' />
                Edit
              </button>
              <button
                className='btn btn-outline-danger btn-sm px-3'
                onClick={handleDelete}>
                <i className='bi bi-trash3 me-1' />
                Delete
              </button>
            </>
          )}
        </div>

        {/* Mobile buttons (two half-width buttons below content) */}
        <div className='d-sm-none mt-3 d-flex gap-2'>
          {isEditing ? (
            <>
              <button className='btn btn-success btn-sm w-50' onClick={handleSave}>
                <i className='bi bi-check2 me-1' />
                Save
              </button>
              <button
                className='btn btn-outline-secondary btn-sm w-50'
                onClick={() => {
                  setIsEditing(false);
                  setDraft(text);
                }}>
                <i className='bi bi-x me-1' />
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className='btn btn-outline-primary btn-sm w-50'
                onClick={() => setIsEditing(true)}>
                <i className='bi bi-pencil-square me-1' />
                Edit
              </button>
              <button
                className='btn btn-outline-danger btn-sm w-50'
                onClick={handleDelete}>
                <i className='bi bi-trash3 me-1' />
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
