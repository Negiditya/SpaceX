export default function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-gray-200 animate-pulse h-28 rounded-lg" />
      ))}
    </div>
  );
}

