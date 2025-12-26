import { useApi } from "../hook/useFetchApi";

const Users = () => {
  const { data, loading, error, refetch } = useApi("/users");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <button onClick={refetch}>Reload</button>
      {data?.map((u: any) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
};

export default Users;
