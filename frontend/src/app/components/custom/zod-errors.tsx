export function ZodErrors({ error }: { error: string[] }) {
  if (!error) return null;
  return error.map((error: string, index: number) => (
    <div key={index} className="text-red-500 text-xs">
      {error}
    </div>
  ));
}