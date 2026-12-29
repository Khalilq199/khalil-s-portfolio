export default function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul className="technology-list" aria-label="Technologies" role="list">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}
