export default function List({ fruits, onEdit }) {
  const total = fruits.reduce((sum, f) => sum + f.quantity, 0);

  return (
    <>
      <p className="my-5">The Total fruits are {total}.</p>
      <div>
        {fruits.map((fruit) => (
          <div key={fruit.id} className="flex flex-row border border-base-300">
            <div className="flex-auto py-3 px-2">
              <span className="label">{fruit.name}</span>
              <div
                className="tooltip tooltip-open tooltip-right ml-4"
                data-tip={fruit.quantity}
              ></div>
            </div>
            <div className="my-1 mr-2">
              {/* Instead of navigate, we call onEdit */}
              <button
                onClick={() => onEdit(fruit.id)}
                className="btn btn-circle px-2 mt-2"
              >
               Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}