import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { Loader2, MessageSquare, Users, X } from "lucide-react";
import { motion } from "motion/react";
import type { ContactMessage, WaitlistEntry } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface AdminDashboardProps {
  onClose: () => void;
}

function formatTime(ts: bigint): string {
  try {
    // ICP timestamps are in nanoseconds
    const ms = Number(ts / 1_000_000n);
    return new Date(ms).toLocaleString();
  } catch {
    return ts.toString();
  }
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const { actor, isFetching } = useActor();

  const { data: waitlistEntries, isLoading: waitlistLoading } = useQuery({
    queryKey: ["admin", "waitlist"],
    queryFn: async () => {
      if (!actor) return [] as WaitlistEntry[];
      return actor.getAllWaitlistEntries();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: contactMessages, isLoading: contactLoading } = useQuery({
    queryKey: ["admin", "contact"],
    queryFn: async () => {
      if (!actor) return [] as ContactMessage[];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "oklch(0.06 0.01 275 / 0.92)",
        backdropFilter: "blur(8px)",
      }}
      data-ocid="admin.modal"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl overflow-hidden"
        style={{
          background: "oklch(0.115 0.018 275)",
          border: "1px solid oklch(0.25 0.022 275 / 0.6)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.8)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border">
          <div>
            <h2 className="font-display text-xl font-bold gradient-text-purple">
              Admin Dashboard
            </h2>
            <p className="text-xs text-text-muted-brand mt-0.5">
              VASUPRO7 Edits — Management Console
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-ocid="admin.close_button"
            className="rounded-full hover:bg-surface-3"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <Tabs defaultValue="waitlist" data-ocid="admin.tab">
            <TabsList className="bg-surface-1 mb-6">
              <TabsTrigger
                value="waitlist"
                data-ocid="admin.tab"
                className="flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                Waitlist
                {waitlistEntries && (
                  <span className="ml-1 text-xs bg-brand-purple/20 text-brand-purple-light px-2 py-0.5 rounded-full">
                    {waitlistEntries.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="messages"
                data-ocid="admin.tab"
                className="flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Messages
                {contactMessages && (
                  <span className="ml-1 text-xs bg-brand-magenta/20 text-brand-magenta px-2 py-0.5 rounded-full">
                    {contactMessages.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="waitlist">
              {waitlistLoading ? (
                <div
                  className="flex items-center justify-center py-12"
                  data-ocid="admin.loading_state"
                >
                  <Loader2 className="w-6 h-6 animate-spin text-brand-purple" />
                </div>
              ) : !waitlistEntries || waitlistEntries.length === 0 ? (
                <div
                  className="text-center py-12 text-text-muted-brand"
                  data-ocid="admin.empty_state"
                >
                  No waitlist entries yet.
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border border-border">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow className="border-border hover:bg-transparent">
                        <TableHead className="text-text-secondary">#</TableHead>
                        <TableHead className="text-text-secondary">
                          Name
                        </TableHead>
                        <TableHead className="text-text-secondary">
                          Email
                        </TableHead>
                        <TableHead className="text-text-secondary">
                          Joined
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {waitlistEntries.map((entry, i) => (
                        <TableRow
                          key={`${entry.email}-${i}`}
                          data-ocid={`admin.row.${i + 1}`}
                          className="border-border hover:bg-surface-3/50"
                        >
                          <TableCell className="text-text-muted-brand text-xs">
                            {i + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {entry.name}
                          </TableCell>
                          <TableCell className="text-text-secondary">
                            {entry.email}
                          </TableCell>
                          <TableCell className="text-text-muted-brand text-xs">
                            {formatTime(entry.timestamp)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            <TabsContent value="messages">
              {contactLoading ? (
                <div
                  className="flex items-center justify-center py-12"
                  data-ocid="admin.loading_state"
                >
                  <Loader2 className="w-6 h-6 animate-spin text-brand-purple" />
                </div>
              ) : !contactMessages || contactMessages.length === 0 ? (
                <div
                  className="text-center py-12 text-text-muted-brand"
                  data-ocid="admin.empty_state"
                >
                  No contact messages yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {contactMessages.map((msg, i) => (
                    <div
                      key={`${msg.email}-${i}`}
                      data-ocid={`admin.item.${i + 1}`}
                      className="card-surface rounded-xl p-5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold">{msg.name}</p>
                          <p className="text-sm text-text-secondary">
                            {msg.email}
                          </p>
                        </div>
                        <span className="text-xs text-text-muted-brand">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </motion.div>
  );
}
