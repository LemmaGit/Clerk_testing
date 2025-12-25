import { useSuspenseQuery } from "@tanstack/react-query";
import fetchPosts from "../util/fetchPosts";

function HeavyPage() {
  const { data } = useSuspenseQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  //   if (isLoading) {
  //     return (
  //       <div className="bg-sky-500/40 flex items-center justify-center h-screen text-xl rounded-xl">
  //         Loading page…
  //       </div>
  //     );
  //   }

  return (
    <div className="h-dvh p-6 font-bold -bg-red-500/40 rounded-xl">
      <ul>
        {data.slice(0, 5).map((p: { id: number; title: string }) => (
          <li key={p.id}>{p.title.toUpperCase()}</li>
        ))}
      </ul>
    </div>
  );
}
export default HeavyPage;
