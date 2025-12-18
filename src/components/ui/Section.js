export default function Section({ children, className = "" }) {
  return (
    <section className={`py-16 px-6 w-full ${className}`}>
      {children}
    </section>
  );
}
