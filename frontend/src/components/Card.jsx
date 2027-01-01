export default function Card({ title, description, image, action }) {
  return (
    <div className="border border-gray-300 bg-white p-4">
      {image ? (
        <img src={image} alt={title} className="h-40 w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-gray-200">
          Image
        </div>
      )}
      <h2 className="mt-4 text-xl font-bold">{title}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
      {action && (
        <button className="mt-4 border border-gray-400 px-4 py-2">
          {action}
        </button>
      )}
    </div>
  );
}
