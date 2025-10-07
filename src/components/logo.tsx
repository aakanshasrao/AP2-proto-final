import Link from 'next/link';

export const Logo = () => (
  <Link href="/" className="flex items-center gap-3" prefetch={false}>
    <div className="bg-primary text-primary-foreground p-2 rounded-full">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </div>
    <span className="text-xl font-bold font-headline text-primary">
      Cymbal Finance
    </span>
  </Link>
);
