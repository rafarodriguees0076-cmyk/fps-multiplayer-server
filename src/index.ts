import { defineServer, defineRoom, Room } from "colyseus";

class FpsRoom extends Room {
  maxClients = 10;

  onCreate() {
    console.log("Sala FPS criada!");

    this.onMessage("ping", (client) => {
      client.send("pong", { online: true });
    });
  }

  onJoin(client: any) {
    console.log("Jogador entrou:", client.sessionId);
  }

  onLeave(client: any) {
    console.log("Jogador saiu:", client.sessionId);
  }
}

const server = defineServer({
  rooms: {
    fps: defineRoom(FpsRoom)
  }
});

const port = Number(process.env.PORT) || 2567;

server.listen(port);
