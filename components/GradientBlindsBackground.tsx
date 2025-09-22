// This component is optional because the background is applied via CSS in globals.css.
// You can wrap page content with it if you prefer a separate container effect.

export default function GradientBlindsBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">{children}</div>
  );
}
