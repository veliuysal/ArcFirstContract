import { AppKit } from '@circle-fin/app-kit'
import { createViemAdapterFromProvider } from '@circle-fin/adapter-viem-v2'
import type { EIP1193Provider } from 'viem'
import { arcChain } from '../config/arc'

export const circleKit = new AppKit()

export type CircleWallet = Awaited<ReturnType<typeof createCircleWallet>>

export async function createCircleWallet(provider: EIP1193Provider) {
  return createViemAdapterFromProvider({
    provider,
    capabilities: {
      addressContext: 'user-controlled',
      supportedChains: [arcChain]
    }
  })
}
