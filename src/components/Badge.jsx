export default function Badge({ children, color = "gray" }) {
  const colors = {
    gray: "bg-gray-200 text-gray-700",
    green: "bg-green-200 text-green-700",
    red: "bg-red-200 text-red-700",
  };
  return (
    <span className={`inline-block px-2 py-0.5 text-xs rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
}

