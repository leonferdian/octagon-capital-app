import { NextApiRequest, NextApiResponse } from 'next'
import { createWebSocketServer } from '@/lib/websocket-server'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (res.socket) {
    const server = res.socket.server
    if (!server.io) {
      console.log('Creating WebSocket server...')
      const io = createWebSocketServer(server)
      server.io = io
    }
  }
  res.end()
}
