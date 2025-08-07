import { StrapiErrorsT } from '@/types/StrapiErrors';
export default function StrapiErrors({ error }: { readonly error: StrapiErrorsT | null }) {
  if (!error?.message) return null;

  return <div className="text-red-500 italic">{error.message}</div>;
}