
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { CheckCircle2, Trash2 } from "lucide-react";

export default function TaskCard({ task, onToggle, onDelete }) {
  const statusStyle = {
    Pending: "bg-yellow-100 text-yellow-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  const priorityStyle = {
    High: "bg-red-100 text-red-800",
    Medium: "bg-orange-100 text-orange-800",
    Low: "bg-gray-100 text-gray-800",
  };

  return (
    <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-5 space-y-4">
        {/* Title and status */}
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`text-lg font-semibold ${
              task.status === "Completed"
                ? "line-through text-gray-400"
                : "text-gray-900"
            }`}
          >
            {task.title}
          </h3>

          <Badge className={statusStyle[task.status] || "bg-gray-100 text-gray-800"}>
            {task.status}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500">
          {task.description}
        </p>

        {/* Priority and actions */}
        <div className="flex items-center justify-between gap-3">
          <Badge className={priorityStyle[task.priority] || "bg-gray-100 text-gray-800"}>
            {task.priority} Priority
          </Badge>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onToggle(task.id)}
              disabled={task.status === "Completed"}
            >
              <CheckCircle2 size={16} className="mr-1" />
              Complete
            </Button>

            <Button
              size="icon"
              variant="destructive"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
