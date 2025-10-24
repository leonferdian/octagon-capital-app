import { Server } from 'socket.io'
import { Server as HttpServer } from 'http'
import { verify } from 'jsonwebtoken'
import { db } from './db'

interface AuthPayload {
  sub: string
  email: string
  iat: number
  exp: number
}

export function createWebSocketServer(server: HttpServer) {
  const io = new Server(server, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST']
    }
  })

  // Authentication middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth.token
    if (!token) {
      return next(new Error('Authentication error: No token provided'))
    }

    try {
      const decoded = verify(token, process.env.NEXTAUTH_SECRET!) as AuthPayload
      socket.data.userId = decoded.sub
      next()
    } catch (_err) {
      return next(new Error('Authentication error: Invalid token'))
    }
  })

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`)

    // Join room for private messages
    socket.join(`user:${socket.data.userId}`)

    // Handle price subscription
    socket.on('subscribe:price', async (symbol: string) => {
      console.log(`Client ${socket.id} subscribed to ${symbol}`)
      socket.join(`price:${symbol}`)
      
      // Send initial price
      const price = await db.assetPrice.findFirst({
        where: { symbol },
        orderBy: { timestamp: 'desc' },
      })
      
      if (price) {
        socket.emit(`price:${symbol}`, {
          symbol,
          price: price.price,
          change: price.change24h,
          changePercent: price.change24hPercent,
          timestamp: price.timestamp.toISOString()
        })
      }
    })

    socket.on('unsubscribe:price', (symbol: string) => {
      socket.leave(`price:${symbol}`)
    })

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`)
    })
  })

  // Simulate price updates (replace with real market data feed)
  setInterval(async () => {
    const symbols = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT'] // Example symbols
    for (const symbol of symbols) {
      const price = 10000 + Math.random() * 1000 // Mock price
      const change = (Math.random() - 0.5) * 100 // Mock change
      const changePercent = (Math.random() - 0.5) * 5 // Mock change percent
      
      // Save to database (in a real app, this would come from a market data feed)
      await db.assetPrice.create({
        data: {
          symbol,
          price,
          change24h: change,
          change24hPercent: changePercent,
          timestamp: new Date()
        }
      })

      // Broadcast to all clients subscribed to this symbol
      io.to(`price:${symbol}`).emit(`price:${symbol}`, {
        symbol,
        price,
        change,
        changePercent,
        timestamp: new Date().toISOString()
      })
    }
  }, 5000) // Update every 5 seconds

  return io
}
