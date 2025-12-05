export default function TodoToolbar({
  filter,
  onFilterChange,
  sortOrder,
  onSortOrderChange,
  searchTerm,
  onSearchTermChange,
  completedCount,
  onClearCompleted,
  todos,
  onToggle,
}) {
  const handleClearCompleted = () => {
    if (!completedCount) return;
    const ok = window.confirm(
      `Clear ${completedCount} completed task${completedCount > 1 ? 's' : ''}?`
    );
    if (ok) onClearCompleted();
  };

  return (
    <section className='mb-3'>
      <div className='d-flex flex-column flex-sm-row flex-wrap gap-2 mb-2'>
        {/* Filter dropdown */}
        <select
          className='form-select form-select-sm flex-fill flex-sm-basis-50 flex-lg-basis-auto'
          style={{ width: 'auto', minWidth: '100px' }}
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}>
          <option value='' disabled>
            Filter by…
          </option>
          <option value='ALL'>All</option>
          <option value='ACTIVE'>Active</option>
          <option value='COMPLETED'>Completed</option>
        </select>

        {/* Sort dropdown */}
        <select
          className='form-select form-select-sm flex-fill flex-sm-basis-50 flex-lg-basis-auto'
          style={{ width: 'auto', minWidth: '100px' }}
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value)}>
          <option value='' disabled>
            Sort by…
          </option>
          <option value='NEWEST'>Newest first</option>
          <option value='OLDEST'>Oldest first</option>
        </select>

        {/* Mark all complete */}
        <button
          className='btn btn-outline-primary btn-sm flex-fill flex-sm-basis-50 flex-lg-basis-auto'
          style={{ borderColor: '#4C82F7', color: '#4C82F7' }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#4C82F7';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#4C82F7';
          }}
          onClick={() => {
            if (window.confirm('Mark all tasks as complete?')) {
              todos.forEach((t) => !t.completed && onToggle(t.id));
            }
          }}>
          <i className='bi bi-check2-all me-1' />
          Mark all complete
        </button>

        {/* Clear completed */}
        <button
          type='button'
          className='btn btn-outline-danger btn-sm flex-fill flex-sm-basis-50 flex-lg-basis-auto'
          style={{ borderColor: '#dc3545' }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#dc3545';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#dc3545';
          }}
          onClick={handleClearCompleted}
          disabled={!completedCount}>
          <i className='bi bi-trash3 me-1' />
          Clear completed
        </button>
      </div>

      {/* Search */}
      <input
        type='search'
        className='form-control form-control-sm'
        placeholder='Search tasks…'
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
      />
    </section>
  );
}
