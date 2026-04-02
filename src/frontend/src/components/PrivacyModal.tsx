import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield } from "lucide-react";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="privacy.dialog"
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
              style={{ background: "oklch(0.52 0.22 290 / 0.15)" }}
            >
              <Shield className="w-5 h-5 text-brand-purple" />
            </div>
            <div>
              <DialogTitle className="font-display text-xl font-bold">
                Privacy Policy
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
                1. Data Collection
              </h3>
              <p className="mb-3">
                We collect information to provide a better editing experience.
                This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong className="text-foreground">
                    Account Information:
                  </strong>{" "}
                  Name and email address collected via Google/Gmail Login.
                </li>
                <li>
                  <strong className="text-foreground">Media Files:</strong>{" "}
                  Photos and videos uploaded for editing are stored temporarily
                  on our secure servers to facilitate the rendering process.
                </li>
                <li>
                  <strong className="text-foreground">Usage Data:</strong>{" "}
                  Technical data such as device type and IP address to optimize
                  app performance.
                </li>
              </ul>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                2. How We Use Your Data
              </h3>
              <p className="mb-3">VASUPRO7 Edits uses your data to:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>Enable premium editing features and cloud saving.</li>
                <li>
                  Process high-speed downloads of your completed projects.
                </li>
                <li>
                  Maintain the security of the platform managed by the founders.
                </li>
              </ul>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                3. Data Storage &amp; Security
              </h3>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>
                  <strong className="text-foreground">Encryption:</strong> We
                  use industry-standard SSL encryption for all data transfers.
                </li>
                <li>
                  <strong className="text-foreground">Ownership:</strong> You
                  retain 100% ownership of your original and edited content. We
                  do not claim any rights to your intellectual property.
                </li>
                <li>
                  <strong className="text-foreground">Retention:</strong> Media
                  files are deleted from our temporary cache after 30 days of
                  inactivity unless saved to your premium cloud storage.
                </li>
              </ul>
            </section>

            <div className="border-t border-border" />

            <section>
              <h3 className="text-base font-bold text-foreground mb-2">
                4. Contact
              </h3>
              <p>
                For privacy inquiries or legal concerns, contact the
                administration at:{" "}
                <a
                  href="mailto:ackiran060@gmail.com"
                  className="text-brand-purple hover:underline"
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
