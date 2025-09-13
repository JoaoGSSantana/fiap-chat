import { UserCard } from "@/components/user-card";

// Essa função nomeada desse jeito faz com o NextJS entenda que a renderização das props será feita do lado do servidor
export const getServerSideProps = async () => {
  try {
    const response = await fetch("http://localhost:3333/api/users", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      const userList = await response.json();

      return { props: { userList } };
    } else {
      return { props: { userList: [] } };
    }
  } catch (error) {
    console.error(error);
    return { props: { userList: [] } };
  }
};

export default function Persons({
  userList,
}: {
  userList: { id: number; name: string }[];
}) {
  return (
    <main className="h-screen w-screen bg-background-900 flex flex-1 flex-col items-center justify-center gap-2">
      <p className="font-sans text-3xl text-font-900 font-extrabold">
        Lista de pessoas
      </p>
      {userList.map((item: { id: number; name: string }) => (
        <UserCard key={item.id} data={item} />
      ))}
    </main>
  );
}
