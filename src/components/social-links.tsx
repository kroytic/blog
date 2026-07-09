import { site } from "@/content/site";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <a href={site.socials.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href={site.socials.email}>Email</a>
    </div>
  );
}
