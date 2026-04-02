import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import {
  CheckCircle2,
  Instagram,
  Loader2,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { actor } = useActor();

  const contactMutation = useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitContactMessage(data.name, data.email, data.message);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you shortly.");
    },
    onError: (err: unknown) => {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again.";
      toast.error(msg);
    },
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email))
      newErrors.email = "Invalid email address.";
    if (!message.trim()) newErrors.message = "Message cannot be empty.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    contactMutation.mutate({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 40% at 80% 50%, oklch(0.56 0.2 310 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-gold mb-3">
            GET IN TOUCH
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
            CONTACT <span className="gradient-text-purple">US</span>
          </h2>
          <p className="mt-4 text-text-secondary">
            Have a question about VASUPRO7 Edits? We'd love to hear from you.
          </p>
        </motion.div>

        {/* Reach us directly */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-text-muted-brand text-center mb-3">
            Reach us directly
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/917013131869"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.link"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
              style={{
                background: "oklch(0.55 0.18 145 / 0.15)",
                border: "1px solid oklch(0.55 0.18 145 / 0.4)",
                color: "oklch(0.75 0.18 145)",
              }}
            >
              <MessageCircle className="w-4 h-4" />
              7013131869
            </a>

            <a
              href="https://instagram.com/ackiran1"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.link"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
              style={{
                background: "oklch(0.56 0.2 350 / 0.15)",
                border: "1px solid oklch(0.56 0.2 350 / 0.4)",
                color: "oklch(0.8 0.18 350)",
              }}
            >
              <Instagram className="w-4 h-4" />
              @ackiran1
            </a>

            <a
              href="https://instagram.com/vasupro7"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.link"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
              style={{
                background: "oklch(0.56 0.2 310 / 0.15)",
                border: "1px solid oklch(0.56 0.2 310 / 0.4)",
                color: "oklch(0.8 0.18 310)",
              }}
            >
              <Instagram className="w-4 h-4" />
              @vasupro7
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="card-surface rounded-3xl p-8 relative overflow-hidden"
          style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.5)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 40% at 50% 0%, oklch(0.56 0.2 310 / 0.08), transparent 70%)",
            }}
          />

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              data-ocid="contact.modal"
              className="space-y-5 relative"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "oklch(0.52 0.22 290 / 0.15)" }}
                >
                  <MessageSquare className="w-5 h-5 text-brand-purple" />
                </div>
                <div>
                  <h3 className="font-semibold">Send a Message</h3>
                  <p className="text-xs text-text-muted-brand">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>

              <div>
                <Label
                  htmlFor="contact-name"
                  className="text-sm text-text-secondary mb-2 block"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-ocid="contact.input"
                  className="bg-surface-1 border-border text-foreground placeholder:text-text-muted-brand focus:border-brand-purple h-11 rounded-xl"
                  autoComplete="name"
                />
                {errors.name && (
                  <p
                    className="text-destructive text-xs mt-1"
                    data-ocid="contact.error_state"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <Label
                  htmlFor="contact-email"
                  className="text-sm text-text-secondary mb-2 block"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-ocid="contact.input"
                  className="bg-surface-1 border-border text-foreground placeholder:text-text-muted-brand focus:border-brand-purple h-11 rounded-xl"
                  autoComplete="email"
                />
                {errors.email && (
                  <p
                    className="text-destructive text-xs mt-1"
                    data-ocid="contact.error_state"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <Label
                  htmlFor="contact-message"
                  className="text-sm text-text-secondary mb-2 block"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us how we can help..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-ocid="contact.textarea"
                  rows={4}
                  className="bg-surface-1 border-border text-foreground placeholder:text-text-muted-brand focus:border-brand-purple rounded-xl resize-none"
                />
                {errors.message && (
                  <p
                    className="text-destructive text-xs mt-1"
                    data-ocid="contact.error_state"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={contactMutation.isPending}
                data-ocid="contact.submit_button"
                className="w-full h-11 rounded-xl border-0 font-bold uppercase tracking-wide btn-purple"
              >
                {contactMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "SEND MESSAGE"
                )}
              </Button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              data-ocid="contact.success_state"
              className="py-8 text-center relative"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
                style={{ background: "oklch(0.52 0.22 290 / 0.2)" }}
              >
                <CheckCircle2 className="w-8 h-8 text-brand-purple" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                Message Sent!
              </h3>
              <p className="text-text-secondary">
                Thank you for reaching out. Our team will respond within 24
                hours at ackiran060@gmail.com.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
