import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  description?: string;
  color?: "primary" | "success" | "warning" | "danger" | "info";
  index?: number;
}

const colorClasses = {
  primary: "text-primary bg-primary/10",
  success: "text-green-600 bg-green-50",
  warning: "text-amber-600 bg-amber-50",
  danger: "text-red-600 bg-red-50",
  info: "text-blue-600 bg-blue-50",
};

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  description,
  color = "primary",
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover-elevate">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2">{title}</p>
              <p className="text-3xl font-bold mb-1">{value}</p>
              {trendValue && (
                <div className="flex items-center gap-1">
                  <span
                    className={`text-sm font-medium ${
                      trend === "up"
                        ? "text-green-600"
                        : trend === "down"
                        ? "text-red-600"
                        : "text-muted-foreground"
                    }`}
                  >
                    {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
                  </span>
                  {description && (
                    <span className="text-xs text-muted-foreground">{description}</span>
                  )}
                </div>
              )}
            </div>
            {Icon && (
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${colorClasses[color]}`}>
                <Icon className="w-6 h-6" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
