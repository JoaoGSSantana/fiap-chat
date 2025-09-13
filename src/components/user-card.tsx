import { MessageSquareMoreIcon } from "lucide-react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type Props = {
  data: { id: number; name: string };
};

export const UserCard = ({ data }: Props) => {
  const router = useRouter();

  const [username, setUsername] = useState<string>("");
  const [id, setId] = useState<number>(-1);

  useEffect(() => {
    const getCookieValue = (name: string) =>
      document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`))
        ?.split("=")[1];

    setUsername(getCookieValue("username") ?? "");
    setId(Number(getCookieValue("id")) ?? 0);
  }, []);

  const handleClick = () => {
    router.push({
      pathname: `/chat/${data.name}`,
      query: { recipientId: data.id, senderId: id, senderName: username },
    });
  };

  return (
    <div
      className="flex flex-1 flex-row items-center justify-between bg-background-800 rounded-md min-w-1/3 p-3"
      onClick={handleClick}
    >
      <span className="text-font-900 text-md">{data.name}</span>
      <MessageSquareMoreIcon className="h-4 w-4 text-font-900" />
    </div>
  );
};
