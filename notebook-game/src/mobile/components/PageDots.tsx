interface PageDotsProps {
  count: number;
  page: number;
  onPage: (page: number) => void;
}

// Home page indicator: one dot per page, the current one stretched.
export function PageDots({ count, page, onPage }: PageDotsProps) {
  return (
    <div className="m-page-dots" role="tablist" aria-label="Home pages">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={page === i}
          aria-label={`Page ${i + 1}`}
          className={page === i ? 'active' : ''}
          onClick={() => onPage(i)}
        />
      ))}
    </div>
  );
}
