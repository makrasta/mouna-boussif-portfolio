import { getSafeExternalUrl } from "@/lib/utils";

type SocialLinksProps = {
  linkedinUrl?: string;
  whatsappUrl?: string;
};

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.01L2 22l5.15-1.35A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 0 1 0 16.2 8.04 8.04 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-2.98-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.17 4.4c-.2 0-.52.08-.8.38-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.09 3.34 5.15 4.55 2.55 1 3.07.8 3.62.75.55-.05 1.79-.73 2.04-1.44.25-.7.25-1.31.18-1.44-.08-.12-.28-.2-.58-.35-.3-.15-1.79-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.79-1.68-2.09-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.66-1.63-.92-2.23-.23-.57-.47-.5-.66-.51h-.56z" />
    </svg>
  );
}

/**
 * Horizontal row of LinkedIn and WhatsApp icons for the Contact section.
 * Icons link externally when their URL is provided, and remain non-clickable
 * when empty.
 */
export function SocialLinks({ linkedinUrl, whatsappUrl }: SocialLinksProps) {
  const items = [
    { label: "LinkedIn", url: linkedinUrl, Icon: LinkedInIcon },
    { label: "WhatsApp", url: whatsappUrl, Icon: WhatsAppIcon },
  ];

  return (
    <div className="mt-8 flex items-center justify-center gap-5">
      {items.map(({ label, url, Icon }) => {
        const href = getSafeExternalUrl(url);
        if (!href) {
          return (
            <span
              key={label}
              role="img"
              aria-label={label}
              className="inline-flex size-11 items-center justify-center text-burgundy"
            >
              <Icon />
            </span>
          );
        }

        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex size-11 items-center justify-center rounded-sm text-burgundy transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-burgundy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
