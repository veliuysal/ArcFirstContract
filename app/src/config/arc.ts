import { ArcTestnet } from '@circle-fin/app-kit/chains'
import type { Address } from 'viem'

export const arcChain = ArcTestnet

export const arcFirstContractAddress = (
  import.meta.env.VITE_ARC_FIRST_CONTRACT_ADDRESS || '0xb994b0f2579587f5e6b2ea5972d3398f04c00628'
) as Address

export const arcFirstContractAbi = [
  {
    type: 'function',
    name: 'owner',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'address', name: '' }]
  },
  {
    type: 'function',
    name: 'contract_deployer',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string', name: '' }]
  }
] as const
