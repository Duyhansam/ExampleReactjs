export default function TabButton({
  children,
  onSelect,
  isSelected,
  ...props
}) {
  return (
    <button
      className={isSelected ? "active" : undefined}
      onClick={onSelect}
      {...props}
    >
      {children}
    </button>
  );
}
