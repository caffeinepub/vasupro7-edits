import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function WaitlistSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const { data: waitlistCount } = useQuery({
    queryKey: ["waitlistCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getTotalWaitlistCount();
    },
    enabled: !!actor && !isFetching,
  });

  const joinMutation = useMutation({
    mutationFn: async ({ n, e }: { n: string; e: string }) => {
      if (!actor) throw new Error("Not connected");
      await actor.joinWaitlist(n, e);
    },
    onSuccess: () => {
      setSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["waitlistCount"] });
      toast.success("You're on the waitlist! We'll be in touch.");
    },
    onError: (err: unknown) => {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      toast.error(msg);
    },
  });

  const validate = () => {
    let valid = true;
    setNameError("");
    setEmailError("");
    if (!name.trim()) {
      setNameError("Full name is required.");
      valid = false;
    }
    if (!email.trim()) {
      setEmailError("Email address is required.");
      valid = false;
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      setEmailError("Please enter a valid email.");
      valid = false;
    }
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    joinMutation.mutate({ n: name.trim(), e: email.trim() });
  };

  return (
    <section id="waitlist" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.52 0.22 290 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="card-surface rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
          style={{
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.6), 0 0 60px oklch(0.52 0.22 290 / 0.08)",
          }}
        >
          {/* Background gradient accent */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 40% at 50% 0%, oklch(0.52 0.22 290 / 0.1), transparent 70%)",
            }}
          />

          {!submitted ? (
            <>
              {/* Waitlist count badge */}
              {waitlistCount !== undefined && waitlistCount > 0n && (
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: "oklch(0.52 0.22 290 / 0.15)",
                      border: "1px solid oklch(0.52 0.22 290 / 0.3)",
                      color: "oklch(0.68 0.18 290)",
                    }}
                    data-ocid="waitlist.success_state"
                  >
                    <Users className="w-3.5 h-3.5" />
                    {waitlistCount.toString()} creators already joined
                  </div>
                </div>
              )}

              <p className="text-xs font-semibold tracking-widest uppercase text-brand-gold mb-3">
                EARLY ACCESS
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                Be the First to Experience{" "}
                <span className="gradient-text-purple">VASUPRO7 Edits</span>
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                Join our exclusive waitlist and get early access to the world's
                most powerful browser-based creative suite.
              </p>

              <form
                onSubmit={handleSubmit}
                data-ocid="waitlist.modal"
                className="space-y-4 text-left"
              >
                <div>
                  <Label
                    htmlFor="waitlist-name"
                    className="text-sm text-text-secondary mb-2 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="waitlist-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-ocid="waitlist.input"
                    className="bg-surface-1 border-border text-foreground placeholder:text-text-muted-brand focus:border-brand-purple h-12 rounded-xl"
                    autoComplete="name"
                  />
                  {nameError && (
                    <p
                      className="text-destructive text-xs mt-1"
                      data-ocid="waitlist.error_state"
                    >
                      {nameError}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="waitlist-email"
                    className="text-sm text-text-secondary mb-2 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="waitlist-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-ocid="waitlist.input"
                    className="bg-surface-1 border-border text-foreground placeholder:text-text-muted-brand focus:border-brand-purple h-12 rounded-xl"
                    autoComplete="email"
                  />
                  {emailError && (
                    <p
                      className="text-destructive text-xs mt-1"
                      data-ocid="waitlist.error_state"
                    >
                      {emailError}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={joinMutation.isPending}
                  data-ocid="waitlist.submit_button"
                  className="w-full h-12 rounded-xl border-0 font-bold uppercase tracking-wide mt-2"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.22 290), oklch(0.73 0.12 75))",
                    boxShadow: joinMutation.isPending
                      ? "none"
                      : "0 0 20px oklch(0.52 0.22 290 / 0.3)",
                  }}
                >
                  {joinMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    "SIGN UP NOW"
                  )}
                </Button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              data-ocid="waitlist.success_state"
              className="py-8"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
                style={{ background: "oklch(0.52 0.22 290 / 0.2)" }}
              >
                <CheckCircle2 className="w-8 h-8 text-brand-purple" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                You're on the list! 🎉
              </h3>
              <p className="text-text-secondary">
                Welcome to the VASUPRO7 Edits community. We'll notify you as
                soon as early access opens.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
