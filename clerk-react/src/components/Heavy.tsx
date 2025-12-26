import { useSuspenseQuery } from "@tanstack/react-query";
import fetchPosts from "../util/fetchPosts";
import Users from "./Users";

function HeavyPage() {
  // const { data } = useSuspenseQuery({
  //   queryKey: ["posts"],
  //   queryFn: fetchPosts,
  // });

  // return (
  //   <div className="h-dvh p-6 font-bold -bg-red-500/40 rounded-xl">
  //     <ul>
  //       {data.slice(0, 5).map((p: { id: number; title: string }) => (
  //         <li key={p.id}>{p.title.toUpperCase()}</li>
  //       ))}
  //     </ul>
  //   </div>
  // );

  return <Users />;
}
export default HeavyPage;
