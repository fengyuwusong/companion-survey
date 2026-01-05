import { create } from 'zustand'
import type { ConnectionMode, ConnectionRole, ConnectionStatus } from '@/types'
import { PeerConnectionService } from '@/services/webrtc/PeerConnection'

interface ConnectionState {
  // 连接模式：本地同屏 或 P2P
  mode: ConnectionMode | null
  // 角色：发起者 或 加入者
  role: ConnectionRole | null
  // 连接状态
  status: ConnectionStatus
  // 错误信息
  error: string | null
  // 对方是否已完成答题
  peerCompleted: boolean
  // P2P 连接实例（非持久化）
  peerConnection: PeerConnectionService | null
}

interface ConnectionActions {
  setMode: (mode: ConnectionMode) => void
  setRole: (role: ConnectionRole) => void
  setStatus: (status: ConnectionStatus) => void
  setError: (error: string | null) => void
  setPeerCompleted: (completed: boolean) => void
  setPeerConnection: (peer: PeerConnectionService | null) => void
  reset: () => void
}

type ConnectionStore = ConnectionState & ConnectionActions

const initialState: ConnectionState = {
  mode: null,
  role: null,
  status: 'disconnected',
  error: null,
  peerCompleted: false,
  peerConnection: null,
}

export const useConnectionStore = create<ConnectionStore>((set, get) => ({
  ...initialState,

  setMode: (mode) => set({ mode }),
  setRole: (role) => set({ role }),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error }),
  setPeerCompleted: (completed) => set({ peerCompleted: completed }),
  setPeerConnection: (peer) => set({ peerConnection: peer }),
  reset: () => {
    const { peerConnection } = get()
    if (peerConnection) {
      peerConnection.close()
    }
    set({ ...initialState })
  },
}))
