export type ServerMessage =
  | {
    type: 'welcome'
    slot: 1 | 2
    players: Record<'1' | '2', { x: number, y: number, flipX: boolean, moving: boolean, connected: boolean }>
    health: Record<'1' | '2', number>
  }
  | {
    type: 'presence'
    players: Record<'1' | '2', { connected: boolean }>
  }
  | {
    type: 'state'
    slot: 1 | 2
    x: number
    y: number
    flipX: boolean
    moving: boolean
  }
  | {
    type: 'shoot'
    slot: 1 | 2
    x: number
    y: number
    dx: number
    dy: number
  }
  | {
    type: 'health'
    values: Record<'1' | '2', number>
  }
  | { type: 'player_joined', slot: 1 | 2, state: { x: number, y: number, flipX: boolean, moving: boolean, connected: boolean } }
  | { type: 'player_left', slot: 1 | 2 }
  | { type: 'full', message: string }

function resolveWsUrl(): string {
  if (import.meta.env.VITE_WS_URL) {
    return import.meta.env.VITE_WS_URL
  }

  const wsProto = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  return `${wsProto}//${window.location.host}/ws`
}

export function connectToServer(onMessage: (msg: ServerMessage) => void): WebSocket {
  const url = resolveWsUrl()
  const ws = new WebSocket(url)

  ws.addEventListener('message', (ev) => {
    try {
      const data = JSON.parse((ev as MessageEvent).data) as ServerMessage
      onMessage(data)
    } catch {
      // ignore non-json
    }
  })

  ws.addEventListener('close', () => console.log('WebSocket closed'))
  ws.addEventListener('error', (e) => console.error('WebSocket error', e))

  return ws
}

export function sendToServer(ws: WebSocket | undefined, payload: object) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    return
  }
  ws.send(JSON.stringify(payload))
}
