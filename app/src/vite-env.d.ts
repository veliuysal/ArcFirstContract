/// <reference types="vite/client" />

interface Window {
  ethereum?: import('viem').EIP1193Provider
}

interface EIP6963ProviderInfo {
  uuid: string
  name: string
  icon: string
  rdns: string
}

interface EIP6963ProviderDetail {
  info: EIP6963ProviderInfo
  provider: import('viem').EIP1193Provider
}

type EIP6963AnnounceProviderEvent = CustomEvent<EIP6963ProviderDetail>

interface WindowEventMap {
  'eip6963:announceProvider': EIP6963AnnounceProviderEvent
  'eip6963:requestProvider': Event
}

interface ImportMetaEnv {
  readonly VITE_ARC_FIRST_CONTRACT_ADDRESS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
