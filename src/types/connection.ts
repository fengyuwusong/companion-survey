// 连接模式: local(本地同屏) 或 lan(P2P直连)
export type ConnectionMode = 'local' | 'lan'

// 连接角色
export type ConnectionRole = 'initiator' | 'joiner'

// 连接状态
export type ConnectionStatus =
  | 'disconnected'
  | 'creating'
  | 'waiting'
  | 'connecting'
  | 'connected'
  | 'error'

// WebRTC 信令数据
export interface SignalData {
  sdp: RTCSessionDescriptionInit
  iceCandidates: RTCIceCandidateInit[]
}

// P2P 消息类型
export type P2PMessageType =
  | 'PING'
  | 'PONG'
  | 'SURVEY_COMPLETE'
  | 'REQUEST_RESULTS'
  | 'SYNC_STATUS'

export interface P2PMessage {
  type: P2PMessageType
  payload?: unknown
  timestamp: number
}
