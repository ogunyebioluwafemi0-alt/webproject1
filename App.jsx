import { useState } from 'react';
import Form from './components/Form';
import List from './components/List';

export default function App() {
  const [fruits, setFruits] = useState([
    { id: 1, name: 'Apple', quantity: 10 },
    { id: 2, name: 'Cherry', quantity: 20 },
    { id: 3, name: 'Banana', quantity: 30 },
  ]);

  // view = 'list' or 'edit'
  const [view, setView] = useState({ type: 'list' });
  const [successMessage, setSuccessMessage] = useState('');

  // ADD or UPDATE - one reusable function
  function saveFruit(name, qty, id = null) {
    if (id) {
      // EDIT mode
      setFruits((prev) =>
        prev.map((f) => (f.id === id ? { ...f, name, quantity: qty } : f))
      );
      setSuccessMessage(`${name} updated successfully.`);
      setView({ type: 'list' });
    } else {
      // ADD mode - check duplicate
      const existing = fruits.find(
        (f) => f.name.toLowerCase() === name.toLowerCase()
      );
      if (existing) {
         // SUCCESS MESSAGE FOR DUPLICATE / UPDATE QUANTITY
        setSuccessMessage(
          `${name} already exists, quantity added to an existing ${existing.quantity + qty}.`
        );

        setFruits((prev) =>
          prev.map((f) =>
            f.id === existing.id
              ? { ...f, quantity: f.quantity + qty }
              : f
          )
        );
       
      } else {

         // SUCCESS MESSAGE FOR DUPLICATE / UPDATE QUANTITY
        setSuccessMessage(
          `${name} already exists, quantity added.`
        );
        setFruits((prev) => [
          ...prev,
          { id: Date.now(), name, quantity: qty },
        ]);
        
      }
    }

    // Auto-hide success message after 3 seconds
    setTimeout(() => setSuccessMessage(''), 3000);
  }

  // EDIT VIEW
  if (view.type === 'edit') {
    const fruit = fruits.find((f) => f.id === view.id);
    if (!fruit) return <p className="text-center py-10">Fruit not found</p>;

    return (
      <div className="w-1/2 py-10 mx-auto">
        <p className="text-3xl font-semibold text-center py-10">
          Edit {fruit.name}
        </p>
        <Form
          initialName={fruit.name}
          initialQuantity={fruit.quantity.toString()}
          submitLabel="SAVE"
          isEdit={true}
          onSubmit={(name, qty) => saveFruit(name, qty, fruit.id)}
          onCancel={() => setView({ type: 'list' })}
        />
      </div>
    );
  }

  // LIST VIEW (Home)
  return (
    <div className="w-full py-6">
      <div className="w-1/2 py-2 mx-auto">
        <p className="text-3xl font-semibold text-center py-10">My Fruits</p>

        {successMessage && (
          <div
            className="flex items-center justify-between p-4 mb-4 text-sm text-green-800 bg-green-100 rounded-lg"
            role="alert"
          >
            <span>
              <span className="font-medium">Success!</span> {successMessage}
            </span>
            <button
              onClick={() => setSuccessMessage('')}
              className="ml-4 text-lg font-bold leading-none"
            >
              &times;
            </button>
          </div>
        )}

        <Form submitLabel="ADD" onSubmit={(name, qty) => saveFruit(name, qty)} />
        <List fruits={fruits} onEdit={(id) => setView({ type: 'edit', id })} />
      </div>
    </div>
  );
}