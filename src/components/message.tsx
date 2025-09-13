interface IMessageProps {
  message: string;
  data: unknown;
  isOwner?: boolean;
}

const Message = ({ message, data, isOwner }: IMessageProps) => {
  const positionTriangle = isOwner
    ? "after:right-[-0.25rem] rounded-br-[0px]"
    : "after:left-[-0.25rem] rounded-bl-[0px]";

  const backgroundColor = isOwner
    ? "bg-font-900 text-white"
    : "bg-gray-300 text-black";

  const MessageParagraph = (
    <p
      className={`triangle relative h-fit rounded-xl ${backgroundColor} px-6 py-2 after:bottom-0 ${positionTriangle}`}
    >
      {message}
    </p>
  );

  return (
    <div className={`m-2 flex ${isOwner && "self-end"}`}>
      {isOwner && MessageParagraph}
      <div className="m-4 flex flex-col items-center"></div>
      {!isOwner && MessageParagraph}
    </div>
  );
};

export default Message;
