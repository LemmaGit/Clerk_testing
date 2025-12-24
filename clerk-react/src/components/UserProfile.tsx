import { useQuery } from "@tanstack/react-query";
import fetchUser from "../util/fetchUser";

function UserProfile() {
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    throwOnError: true,
  });

  return <div>{data && data[0].name}</div>;
}
export default UserProfile;
