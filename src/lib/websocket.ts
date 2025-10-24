import { io, Socket } from 'socket.io-client'

class WebSocketService {
  private socket: Socket | null = null
  private static instance: WebSocketService

  private constructor() {}

  public static getInstance(): WebSocketService {
    if (!WebSocketService.instance) {
      WebSocketService.instance = new WebSocketService()
    }
    return WebSocketService.instance
  }

  public connect(token: string) {
    if (!this.socket) {
      this.socket = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001', {
        auth: { token },
        transports: ['websocket'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      })
    }
    return this.socket
  }

  public disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  public on(event: string, callback: (...args: unknown[]) => void) {
    this.socket?.on(event, callback)
  }

  public off(event: string, callback?: (...args: unknown[]) => void) {
    this.socket?.off(event, callback)
  }

  public emit(event: string, ...args: unknown[]) {
    this.socket?.emit(event, ...args)
  }
}

export const webSocketService = WebSocketService.getInstance()
