import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useBack } from "@/context/BackContext";

export const GlobalBackButton = () => {
  const { handler } = useBack();

  if (!handler) return null;

  const onClick = () => {
    try {
      handler?.();
    } catch (e) {
      console.error("[GlobalBackButton] handler error", e);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className="fixed top-4 left-4 z-50 shadow-lg"
      aria-label="Go back"
    >
      <ChevronLeft className="w-4 h-4 mr-2" />
      Back
    </Button>
  );
};
