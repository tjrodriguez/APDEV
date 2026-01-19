import { IconForLabel } from "@/components/icons";

export function SocialLinks({
  links,
}: {
  links: Array<{ label: string; url: string }>;
}) {
  return (
    <div className="social-icons" aria-label="Social links">
      {links.map((l) => (
        <a
          key={l.url}
          className="icon-link"
          href={l.url}
          target="_blank"
          rel="noopener"
          aria-label={l.label}
          title={l.label}
        >
          <IconForLabel label={l.label} />
        </a>
      ))}
    </div>
  );
}
