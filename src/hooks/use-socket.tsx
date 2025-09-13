import { socket } from "@/pages/api/socket";
import { useEffect, useState } from "react";

const useSocket = (userId: number) => {
  const [socketInstance] = useState(socket({ userId }));
  const [isConnected, setIsConnected] = useState(socketInstance.connected);

  useEffect(() => {
    function onConnect() {
      console.log("Conectado ao Socket.IO");
      setIsConnected(true);
    }

    function onDisconnect() {
      console.log("Desconectado do Socket.IO");
      setIsConnected(false);
    }

    socketInstance.on("connect", onConnect);
    socketInstance.on("disconnect", onDisconnect);

    return () => {
      socketInstance.off("connect", onConnect);
      socketInstance.off("disconnect", onDisconnect);
      socketInstance.close();
    };
  }, [socketInstance, userId]);

  return { socket: socketInstance, isConnected };
};

export default useSocket;
