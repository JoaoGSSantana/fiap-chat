import { useEffect, useRef, useState } from "react";

import Message from "@/components/message";
import useSocket from "@/hooks/use-socket";
import { SendHorizontal } from "lucide-react";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";

interface IMessage {
  name: string;
  content: string;
  idRemetente: number;
  idDestinatario: number;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { query } = context;

  const recipientId = query?.recipientId;

  const senderId = query?.senderId;
  const senderName = query?.senderName;

  try {
    const response = await fetch(
      `http://localhost:3333/api/users/id?id=${recipientId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 200) {
      const userSender = await response.json();

      console.log("Dados do usuário retornados com sucesso: ", userSender);

      return { props: { userSender, senderId, senderName } };
    } else {
      return { props: { userSender: null, senderId, senderName } };
    }
  } catch (error) {
    console.error(error);
    return { props: { userSender: null, senderId, senderName } };
  }
};

export default function ChatPage({
  userSender,
  senderId,
  senderName,
}: {
  userSender: { id: number; name: string };
  senderId: number;
  senderName: string;
}) {
  const router = useRouter();

  const { recipientId } = router.query;

  const [, setUsername] = useState<string>(senderName);
  const [id, setId] = useState<number>(senderId);
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<IMessage[]>([]);

  const messageContainer = useRef<HTMLDivElement>(null);

  const { socket } = useSocket(senderId);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newMessage: IMessage = {
      content: input,
      name: senderName,
      idRemetente: Number(senderId),
      idDestinatario: Number(recipientId),
    };

    setInput("");
    // Todo: Configurar o WebSocket para enviar a mensagem
    socket.emit("message", newMessage);

    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };

  useEffect(() => {
    socket.on("message", (message: IMessage) => {
      console.log("Mensagem recebida:", message);
      if (message.idDestinatario === userSender?.id) {
        setMessages((prevMessages) => [...prevMessages, message]);
      }
    });
  }, [socket, userSender]);

  useEffect(() => {
    function onMessageEvent(value: IMessage) {
      setMessages((prevMessages) => [...prevMessages, value]);
    }

    function onNotifyEvent() {
      console.log("Notificação recebida");
    }

    socket.on("message", onMessageEvent);
    socket.on("notification", onNotifyEvent);

    return () => {
      socket.off("message", onMessageEvent);
      socket.off("notification", onNotifyEvent);
    };
  });

  useEffect(() => {
    if (id !== null) {
      socket.emit("historicoMensagens", {
        idRemetente: Number(id),
        idDestinatario: userSender.id,
      });

      socket.on("historicoMensagens", (historyMessages: IMessage[]) => {
        setMessages(historyMessages);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messageContainer.current?.scrollTo(
      0,
      messageContainer.current.scrollHeight
    );
  }, [messages]);

  useEffect(() => {
    const getCookieValue = (name: string) =>
      document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`))
        ?.split("=")[1];

    setUsername(getCookieValue("username") ?? "");
    setId(Number(getCookieValue("id")) ?? 0);
  }, []);

  return (
    <main className="content-area w-screen h-screen flex flex-col items-center justify-center bg-background-900 py-6 px-56 gap-4">
      <h6 className="font-sans text-2xl text-font-900">
        Chat com {userSender.name}
      </h6>
      <div className="flex h-[50rem] w=[60rem] flex-col overflow-auto px-5 pt-14 bg-background-800 w-full">
        {messages.map((message, index) => (
          <Message
            key={index}
            message={message.content}
            data={message}
            isOwner={message.idRemetente === id}
          />
        ))}
      </div>
      <form
        className="flex justify-between border border-font-900 rounded-xl w-[60rem] bg-background-800"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="font-sans h-10 w-full rounded-bl-[9px] rounded-tl-[10px] bg-background-800 px-4 py-1 text-xl text-font-900 hover:outline-none focus:outline-none"
        />
        <button
          type="submit"
          className=" rounded-br-[9px] rounded-tr-[10px] bg-background-800 px-4 py-1"
        >
          <SendHorizontal
            className=" h-8 w-8 text-font-900 hover:text-white"
            size={34}
          />
        </button>
      </form>
    </main>
  );
}
