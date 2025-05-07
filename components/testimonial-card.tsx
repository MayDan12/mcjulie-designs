import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatarUrl: string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  avatarUrl,
}: TestimonialCardProps) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex-1 pt-6">
        <blockquote className="text-lg italic">&quot;{quote}&quot;</blockquote>
      </CardContent>
      <CardFooter className="flex items-center gap-4 border-t pt-4">
        <Avatar>
          <AvatarImage src={avatarUrl || "/placeholder.svg"} alt={author} />
          <AvatarFallback>
            {author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{author}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardFooter>
    </Card>
  );
}
