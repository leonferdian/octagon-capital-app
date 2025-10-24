'use client'

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react'
import { webSocketService } from '@/lib/websocket'
import { useSession } from 'next-auth/react'

interface WebSocketContextType {
  isConnected: boolean
  subscribe: (event: string, callback: (data: unknown) => void) => void
  unsubscribe: (event: string, callback?: (data: unknown) => void) => void
  emit: (event: string, data: unknown) => void
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined)

export function WebSocketProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession()
  const [isConnected, setIsConnected] = useState(false)

  // Handle WebSocket connection
  useEffect(() => {
    let isMounted = true

    const connectWebSocket = async () => {
      if (status === 'authenticated' && session?.accessToken) {
        try {
          const socket = webSocketService.connect(session.accessToken)

          const onConnect = () => {
            if (isMounted) {
              console.log('WebSocket connected')
              setIsConnected(true)
            }
          }

          const onDisconnect = () => {
            if (isMounted) {
              console.log('WebSocket disconnected')
              setIsConnected(false)
            }
          }

          const onError = (error: Error) => {
            console.error('WebSocket error:', error)
            if (isMounted) {
              setIsConnected(false)
            }
          }

          socket.on('connect', onConnect)
          socket.on('disconnect', onDisconnect)
          socket.on('connect_error', onError)

          // Cleanup function
          return () => {
            isMounted = false
            socket.off('connect', onConnect)
            socket.off('disconnect', onDisconnect)
            socket.off('connect_error', onError)
            webSocketService.disconnect()
          }
        } catch (error) {
          console.error('Failed to initialize WebSocket:', error)
          if (isMounted) {
            setIsConnected(false)
          }
        }
      }
    }

    connectWebSocket()

    return () => {
      isMounted = false
    }
  }, [status, session])

  // Memoize the subscribe function
  const subscribe = useCallback((event: string, callback: (data: unknown) => void) => {
    webSocketService.on(event, callback)
  }, [])

  // Memoize the unsubscribe function
  const unsubscribe = useCallback((event: string, callback?: (data: unknown) => void) => {
    webSocketService.off(event, callback)
  }, [])

  // Memoize the emit function
  const emit = useCallback((event: string, data: unknown) => {
    webSocketService.emit(event, data)
  }, [])

  // Memoize the context value
  const contextValue = {
    isConnected,
    subscribe,
    unsubscribe,
    emit,
  }

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  )
}

export const useWebSocket = () => {
  const context = useContext(WebSocketContext)
  if (context === undefined) {
    throw new Error('useWebSocket must be used within a WebSocketProvider')
  }
  return context
}