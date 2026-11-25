export default function Header({ title, subtitle }) {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      {subtitle ? <p className="mt-2 text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}