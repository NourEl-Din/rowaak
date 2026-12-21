export function ArchMark({ className = "w-6 h-6 text-secondary" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
