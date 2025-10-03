import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "success" | "warning" | "info" | "error";
  icon?: LucideIcon;
}

interface TimelineProps {
  events: TimelineEvent[];
  title?: string;
}

const typeColors = {
  success: "border-green-500 bg-green-50 text-green-700",
  warning: "border-amber-500 bg-amber-50 text-amber-700",
  info: "border-blue-500 bg-blue-50 text-blue-700",
  error: "border-red-500 bg-red-50 text-red-700",
};

const dotColors = {
  success: "bg-green-500",
  warning: "bg-amber-500",
  info: "bg-blue-500",
  error: "bg-red-500",
};

export function Timeline({ events, title }: TimelineProps) {
  return (
    <Card>
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent className="space-y-4">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-6">
            {events.map((event, index) => {
              const Icon = event.icon;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-10"
                >
                  {/* Dot */}
                  <div className={`absolute left-2 w-3 h-3 rounded-full border-2 border-background ${dotColors[event.type]}`} />

                  <div className={`p-4 border rounded-lg ${typeColors[event.type]}`}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 flex-1">
                        {Icon && <Icon className="w-4 h-4" />}
                        <h4 className="font-semibold text-sm">{event.title}</h4>
                      </div>
                      <span className="text-xs whitespace-nowrap">{event.time}</span>
                    </div>
                    <p className="text-sm opacity-90">{event.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
