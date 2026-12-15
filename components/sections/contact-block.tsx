import { Button } from "@/components/ui/button";
import { CopyEmail } from "@/components/layout/copy-email";
import { site } from "@/content/site";

/**
 * This used to carry its own copy-to-clipboard button, a second copy of
 * what the footer does. Both now share <CopyEmail>, so the address
 * behaves the same wherever it appears — and the old version's bug goes
 * with it: it never awaited the write and never caught a failure, so it
 * said "Copied!" even when nothing reached the clipboard.
 *
 * The mailto button stays. Copying an address and opening a mail client
 * are different intentions, and this is the page where both belong.
 */
export function ContactBlock() {
  return (
    <div className="max-w-[610px]">
      <p className="text-lead mb-1">For any inquiries, please email</p>

      <CopyEmail className="text-lead mb-6 font-bold" />

      <Button asChild size="lg">
        <a href={`mailto:${site.email}`}>Email me</a>
      </Button>
    </div>
  );
}
