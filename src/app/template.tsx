/* Re-mounts on every navigation, so each page settles in softly */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
