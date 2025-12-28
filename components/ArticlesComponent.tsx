
import Link from "next/link";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface ArticllesProbs{
 title:string,
 link:string,
 summary:string
}
const ArticlesComponent = ({articles}: {articles:ArticllesProbs[]}) => {
  return (
    <Card className="max-h-[600px] scroll-auto">
      <CardHeader>
        <CardTitle>Articles({articles?.length})</CardTitle>
      </CardHeader>

      {articles.length > 0 &&
        articles.map((art, i) => (
          <CardContent className="border-border">
            <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
              {art.title}
            </h3>

             <p className="leading-7 [&:not(:first-child)]:mt-6">
         {art.summary}
    </p>
    <Button asChild variant={"link"}>
      <Link href={art?.link} className="text-blue-700">Read more</Link>
    </Button>
          </CardContent>
        ))}
    </Card>
  );
};

export default ArticlesComponent;
