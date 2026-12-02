// Marks text the owner must confirm or fill in before the page is published.
export default function Placeholder({ children }: { readonly children: React.ReactNode }) {
  return (
    <mark className="bg-yellow-200 text-black px-1 rounded">[PLACEHOLDER: {children}]</mark>
  );
}
