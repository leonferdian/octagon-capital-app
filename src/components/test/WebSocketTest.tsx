'use client'

import { useWebSocket } from '@/contexts/websocket-context'

export function WebSocketTest() {
  const { isConnected, emit } = useWebSocket()

  const handleTestEmit = () => {
    emit('test', { message: 'Hello WebSocket!' })
  }

  return (
    <div className="p-4 bg-muted/50 rounded-lg">
      <h3 className="font-medium mb-2">WebSocket Connection Test</h3>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span>Status:</span>
          <span className={`inline-block w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
          <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
        <button
          onClick={handleTestEmit}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          disabled={!isConnected}
        >
          Send Test Message
        </button>
      </div>
    </div>
  )
}
