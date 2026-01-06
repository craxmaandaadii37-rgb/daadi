import { Button } from "./ui/button";

interface ExampleQuestionsProps {
  onSelect: (question: string) => void;
}

const examples = [
  "What's a good beginner workout routine?",
  "How can I build muscle at home?",
  "Tips for staying motivated?",
  "What should I eat before/after workouts?",
];

const ExampleQuestions = ({ onSelect }: ExampleQuestionsProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      <p className="text-muted-foreground text-sm text-center mb-4">
        Try asking about:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {examples.map((question, index) => (
          <Button
            key={index}
            variant="outline"
            onClick={() => onSelect(question)}
            className="h-auto py-3 px-4 text-left justify-start whitespace-normal border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <span className="text-sm">{question}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ExampleQuestions;
