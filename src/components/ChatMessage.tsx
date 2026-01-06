import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

const ChatMessage = ({ role, content }: ChatMessageProps) => {
  return (
    <div
      className={cn(
        "flex w-full animate-in fade-in slide-in-from-bottom-2 duration-500",
        role === "user" ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 shadow-lg transition-all duration-300",
          role === "user"
            ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground"
            : "bg-card/50 backdrop-blur-sm border border-border text-card-foreground"
        )}
        style={
          role === "user"
            ? { boxShadow: "var(--glow-primary)" }
            : undefined
        }
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
