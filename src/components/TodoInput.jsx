import { useState } from 'react';

const DEFAULT_PRIORITY = 'medium';

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('');
  const [priority, setPriority] = useState(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState('');
  const [showValidation, setShowValidation] = useState(false);

  const handleAdd = () => {
    if (!value.trim()) {
      setShowValidation(true);
      return;
    }

    onAdd(value, { priority, dueDate: dueDate || null });

    setValue('');
    setPriority(DEFAULT_PRIORITY);
    setDueDate('');
    setShowValidation(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className='mb-3'>
      <div className='input-group mb-2'>
        <input
          type='text'
          className={`form-control ${showValidation ? 'is-invalid' : ''}`}
          placeholder='Add your task'
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label='Task description'
        />
        <button type='button' className='btn btn-primary px-4' onClick={handleAdd}>
          <i className='bi bi-plus-lg' />
          Add
        </button>
      </div>
      {showValidation && (
        <div className='invalid-feedback d-block'>Please enter a task description.</div>
      )}

      <div className='row g-2'>
        <div className='col-6'>
          <label className='form-label mb-1 small'>Priority</label>
          <select
            className='form-select form-select-sm'
            value={priority}
            onChange={(e) => setPriority(e.target.value)}>
            <option value='low'>Low</option>
            <option value='medium'>Medium</option>
            <option value='high'>High</option>
          </select>
        </div>

        <div className='col-6'>
          <label className='form-label mb-1 small'>Due date (optional)</label>
          <input
            type='date'
            className='form-control form-control-sm'
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
