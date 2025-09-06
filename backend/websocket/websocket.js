const WebSocket = require('ws');
const { generateStreamingResponse } = require('../services/geminiService');
const { moderateContent } = require('../services/moderationService');
const { validateChatRequest } = require('../utils/validation');

// Store active connections
const connections = new Map();

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ 
    server,
    path: '/ws',
    verifyClient: (info) => {
      // Basic origin verification
      const origin = info.origin;
      const allowedOrigins = [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        process.env.FRONTEND_URL
      ].filter(Boolean);
      
      return allowedOrigins.includes(origin);
    }
  });

  wss.on('connection', (ws, req) => {
    const connectionId = generateConnectionId();
    const clientIP = req.socket.remoteAddress;
    
    console.log(`🔌 New WebSocket connection: ${connectionId} from ${clientIP}`);
    
    // Store connection
    connections.set(connectionId, {
      ws,
      clientIP,
      connectedAt: new Date(),
      sessionId: null
    });

    // Send welcome message
    ws.send(JSON.stringify({
      type: 'connected',
      connectionId,
      timestamp: new Date().toISOString()
    }));

    // Handle incoming messages
    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        await handleWebSocketMessage(connectionId, message);
      } catch (error) {
        console.error('WebSocket message error:', error);
        sendError(ws, 'Invalid message format');
      }
    });

    // Handle connection close
    ws.on('close', (code, reason) => {
      console.log(`🔌 WebSocket connection closed: ${connectionId} (${code})`);
      connections.delete(connectionId);
    });

    // Handle connection errors
    ws.on('error', (error) => {
      console.error(`WebSocket error for ${connectionId}:`, error);
      connections.delete(connectionId);
    });

    // Send ping every 30 seconds to keep connection alive
    const pingInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.ping();
      } else {
        clearInterval(pingInterval);
      }
    }, 30000);

    ws.on('close', () => {
      clearInterval(pingInterval);
    });
  });

  console.log('📡 WebSocket server initialized');
}

async function handleWebSocketMessage(connectionId, message) {
  const connection = connections.get(connectionId);
  if (!connection) {
    return;
  }

  const { ws } = connection;

  try {
    switch (message.type) {
      case 'chat':
        await handleChatMessage(connectionId, message, ws);
        break;
      
      case 'ping':
        ws.send(JSON.stringify({
          type: 'pong',
          timestamp: new Date().toISOString()
        }));
        break;
      
      case 'typing':
        // Handle typing indicators if needed
        break;
      
      default:
        sendError(ws, 'Unknown message type');
    }
  } catch (error) {
    console.error('Error handling WebSocket message:', error);
    sendError(ws, 'Internal server error');
  }
}

async function handleChatMessage(connectionId, message, ws) {
  try {
    // Validate the chat request
    const { error, value } = validateChatRequest(message.data);
    if (error) {
      sendError(ws, error.details[0].message);
      return;
    }

    const { message: userMessage, persona, userLocale, sessionId, explicitness } = value;

    // Update connection with session ID
    const connection = connections.get(connectionId);
    if (connection) {
      connection.sessionId = sessionId;
    }

    // Send typing indicator
    ws.send(JSON.stringify({
      type: 'typing',
      sessionId,
      timestamp: new Date().toISOString()
    }));

    // Moderate content
    const moderationResult = await moderateContent(userMessage, explicitness);
    if (moderationResult.blocked) {
      ws.send(JSON.stringify({
        type: 'moderation_blocked',
        reason: moderationResult.reason,
        alternatives: moderationResult.alternatives,
        sessionId,
        timestamp: new Date().toISOString()
      }));
      return;
    }

    // Generate streaming response
    let fullResponse = '';
    let isComplete = false;

    await generateStreamingResponse({
      message: userMessage,
      persona,
      userLocale,
      sessionId,
      explicitness,
      moderationResult,
      onToken: (token, complete) => {
        fullResponse = token;
        isComplete = complete;
        
        ws.send(JSON.stringify({
          type: 'token',
          content: token,
          complete,
          sessionId,
          timestamp: new Date().toISOString()
        }));
      }
    });

    // Send completion message
    ws.send(JSON.stringify({
      type: 'complete',
      fullResponse,
      sessionId,
      timestamp: new Date().toISOString()
    }));

  } catch (error) {
    console.error('Chat message error:', error);
    sendError(ws, 'Failed to generate response');
  }
}

function sendError(ws, message) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      type: 'error',
      message,
      timestamp: new Date().toISOString()
    }));
  }
}

function generateConnectionId() {
  return `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function getConnectionStats() {
  return {
    totalConnections: connections.size,
    connections: Array.from(connections.entries()).map(([id, conn]) => ({
      id,
      clientIP: conn.clientIP,
      connectedAt: conn.connectedAt,
      sessionId: conn.sessionId
    }))
  };
}

module.exports = {
  setupWebSocket,
  getConnectionStats
};
