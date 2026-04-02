import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText } from "lucide-react";

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TermsModal({ open, onClose }: TermsModalProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="terms.dialog"
        className="max-w-2xl max-h-[85vh] flex flex-col p-0 overflow-hidden"
        style={{
          background: "oklch(0.115 0.018 275)",
          border: "1px solid oklch(0.25 0.022 275 / 0.6)",
        }}
      >
        <DialogHeader className="px-8 pt-8 pb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.73 0.12 75 / 0.15)" }}
            >
              <FileText className="w-5 h-5 text-brand-gold" />
            </div>
            <div>
              <DialogTitle className="font-display text-xl font-bold">
                Terms &amp; Conditions
              </DialogTitle>
              <p className="text-xs text-text-muted-brand mt-0.5">
                Last Updated: 2026
              </p>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 px-8 pb-8">
          <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                1. Acceptance of Terms
              </h3>
              <p>
                By accessing VASUPRO7 Edits, you agree to be bound by these
                terms. This platform is owned and operated by Mr. Adhikari
                Chandra Kiran and Mr. Adhikari Poorna Sai Srinivas.
              </p>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                2. User Accounts &amp; Premium Access
              </h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  Users must log in via a valid Gmail account to access premium
                  features.
                </li>
                <li>
                  You are responsible for maintaining the confidentiality of
                  your login credentials.
                </li>
                <li>
                  Premium features (AI tools, 4K export, no watermarks) are
                  subject to the specific subscription tier associated with your
                  account.
                </li>
              </ul>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                3. Prohibited Conduct
              </h3>
              <p className="mb-3">Users agree not to use VASUPRO7 Edits to:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  Upload or edit content that is illegal, defamatory, or
                  infringes on third-party copyrights.
                </li>
                <li>
                  Attempt to reverse-engineer the editing engine or bypass
                  download restrictions.
                </li>
                <li>
                  Use the service for automated "bot" editing without prior
                  written consent from the founders.
                </li>
              </ul>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                4. Limitation of Liability
              </h3>
              <p>
                While we strive for 100% uptime, VASUPRO7 Edits is provided "as
                is." The founders and the company are not liable for any data
                loss resulting from user-side connectivity issues or
                unauthorized access to a user's Gmail account.
              </p>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                5. Termination
              </h3>
              <p>
                The founders reserve the right to suspend or terminate accounts
                that violate these terms or engage in fraudulent activity.
              </p>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                6. Contact
              </h3>
              <p>
                For legal concerns, contact:{" "}
                <a
                  href="mailto:ackiran060@gmail.com"
                  className="text-brand-gold hover:underline"
                >
                  ackiran060@gmail.com
                </a>
              </p>
              <p className="mt-2">
                <strong className="text-foreground">Founders:</strong> Mr.
                Adhikari Chandra Kiran &amp; Mr. Adhikari Poorna Sai Srinivas
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
