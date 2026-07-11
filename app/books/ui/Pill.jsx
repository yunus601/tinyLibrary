export default function Pill({ children }) {
  return (
    <span
      className={`inline-block bg-transparent border border-gray-400 rounded-full px-3 py-1 text-[16px] text-gray-800 `}
    >
      {children}
    </span>
  );
}
