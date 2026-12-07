import type { ApplicationStatus } from "@prisma/client";
import { STATUS_LABELS } from "../lib/application-validation";

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={`status-badge status-${status.toLowerCase()}`}>
      <span className="status-dot" aria-hidden="true" />
      {STATUS_LABELS[status]}
    </span>
  );
}
