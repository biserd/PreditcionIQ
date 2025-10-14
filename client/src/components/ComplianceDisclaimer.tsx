import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function ComplianceDisclaimer() {
  return (
    <Alert className="border-muted-foreground/20">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="text-xs text-muted-foreground">
        For informational and educational purposes only. Not investment advice. 
        All trading occurs on external regulated platforms.
      </AlertDescription>
    </Alert>
  );
}
