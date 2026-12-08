import { useState, useEffect } from 'react';

export default function Form({
  initialName = '',
  initialQuantity = '',
  submitLabel = 'ADD',
  isEdit = false,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialName);
  const [qty, setQty] = useState(initialQuantity);

  // Sync when editing a different fruit
  useEffect(() => {
    setName(initialName);
    setQty(initialQuantity);
  }, [initialName, initialQuantity]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !qty) {
      alert('Please enter both fruit name and quantity.');
      return;
    }
    if (isNaN(qty)) {
      alert('Please enter a valid number for quantity.');
      return;
    }
    onSubmit(name.trim(), Number(qty));
    if (!isEdit) {
      setName('');
      setQty('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 items-center">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter fruit Name"
        className="input input-bordered"
      />
      <input
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        placeholder="Enter Quantity"
        className="input input-bordered"
      />
      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
      {isEdit && (
        <button type="button" onClick={onCancel} className="btn">
          Cancel
        </button>
      )}
    </form>
  );
}