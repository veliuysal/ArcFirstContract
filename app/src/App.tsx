import { useEffect, useMemo, useState } from 'react'
import type { Address, EIP1193Provider, Hex } from 'viem'
import { arcChain, arcFirstContractAbi, arcFirstContractAddress } from './config/arc'
import { createCircleWallet } from './lib/circle'

type LoadState = 'idle' | 'connecting' | 'ready' | 'error'

type WalletOption = {
  id: string
  name: string
  icon?: string
  provider: EIP1193Provider
}

function formatAddress(address?: string) {
  return address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Disconnected'
}

function explorerAddressUrl(address: string) {
  return `https://testnet.arcscan.app/address/${address}`
}

export function App() {
  const [status, setStatus] = useState<LoadState>('idle')
  const [address, setAddress] = useState<Address>()
  const [owner, setOwner] = useState<Address>()
  const [deployer, setDeployer] = useState<string>()
  const [error, setError] = useState<string>()
  const [contractError, setContractError] = useState<string>()
  const [wallets, setWallets] = useState<WalletOption[]>([])
  const [walletPickerOpen, setWalletPickerOpen] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<string>()

  const hasWallet = wallets.length > 0

  const details = useMemo(
    () => [
      ['Chain', arcChain.name],
      ['Chain ID', String(arcChain.chainId)],
      ['Native token', arcChain.nativeCurrency.symbol],
      ['USDC', arcChain.usdcAddress ?? 'Unavailable'],
      ['CCTP domain', String(arcChain.cctp?.domain ?? 'Unavailable')]
    ],
    []
  )

  useEffect(() => {
    const addWallet = (wallet: WalletOption) => {
      setWallets((current) => {
        if (current.some((item) => item.id === wallet.id || item.provider === wallet.provider)) {
          return current
        }

        return [...current, wallet].sort((a, b) => a.name.localeCompare(b.name))
      })
    }

    const onProvider = (event: EIP6963AnnounceProviderEvent) => {
      addWallet({
        id: event.detail.info.uuid || event.detail.info.rdns || event.detail.info.name,
        name: event.detail.info.name,
        icon: event.detail.info.icon,
        provider: event.detail.provider
      })
    }

    window.addEventListener('eip6963:announceProvider', onProvider)
    window.dispatchEvent(new Event('eip6963:requestProvider'))

    if (window.ethereum) {
      addWallet({
        id: 'legacy-window-ethereum',
        name: 'Browser Wallet',
        provider: window.ethereum
      })
    }

    return () => window.removeEventListener('eip6963:announceProvider', onProvider)
  }, [])

  async function connectWithProvider(provider: EIP1193Provider, walletName: string) {
    if (!provider) {
      setStatus('error')
      setError('No EIP-1193 wallet found. Install a browser wallet that supports Arc testnet.')
      return
    }

    setStatus('connecting')
    setError(undefined)
    setContractError(undefined)

    try {
      await provider.request({ method: 'eth_requestAccounts' })

      const wallet = await createCircleWallet(provider)
      await wallet.switchToChain(arcChain)

      const walletAddress = (await wallet.getAddress(arcChain)) as Address
      setAddress(walletAddress)
      setSelectedWallet(walletName)
      setWalletPickerOpen(false)
      setStatus('ready')

      try {
        const contractOwner = await wallet.readContract<Address>(
          {
            address: arcFirstContractAddress,
            abi: arcFirstContractAbi,
            functionName: 'owner',
            args: []
          },
          arcChain
        )
        const contractDeployer = await wallet.readContract<string>(
          {
            address: arcFirstContractAddress,
            abi: arcFirstContractAbi,
            functionName: 'contract_deployer',
            args: []
          },
          arcChain
        )

        setOwner(contractOwner)
        setDeployer(contractDeployer)
      } catch (caught) {
        const message = caught instanceof Error ? caught.message : 'Connected, but contract read failed.'
        setContractError(message)
      }
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Failed to connect through Circle App Kit.'
      setStatus('error')
      setError(message)
    }
  }

  const connectLabel =
    status === 'connecting'
      ? 'Connecting...'
      : address
        ? `${selectedWallet ?? 'Connected'} ${formatAddress(address)}`
        : hasWallet
          ? 'Connect Wallet'
          : 'Wallet Required'

  function connect() {
    if (!hasWallet) {
      setStatus('error')
      setError('No EVM wallet found. Install a browser wallet that supports EIP-1193.')
      return
    }

    setWalletPickerOpen(true)
  }

  async function addArcNetwork() {
    const provider = wallets.find((wallet) => wallet.name === selectedWallet)?.provider ?? wallets[0]?.provider

    if (!provider) {
      return
    }

    await provider.request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: `0x${arcChain.chainId.toString(16)}` as Hex,
          chainName: arcChain.name,
          nativeCurrency: arcChain.nativeCurrency,
          rpcUrls: [...arcChain.rpcEndpoints],
          blockExplorerUrls: ['https://testnet.arcscan.app']
        }
      ]
    })
  }

  return (
    <main className="appShell">
      <section className="workspace">
        <header className="header">
          <div>
            <span className="kicker">Circle App Kit</span>
            <h1>Arc App</h1>
          </div>
          <button className="button primary" type="button" onClick={connect} disabled={status === 'connecting' || !hasWallet}>
            {connectLabel}
          </button>
        </header>

        {error && <section className="notice">{error}</section>}
        {contractError && <section className="notice">Wallet connected, but contract read failed: {contractError}</section>}

        <section className="grid">
          <article className="tile">
            <span className="label">Wallet</span>
            <strong>{formatAddress(address)}</strong>
            <p>
              {status === 'ready'
                ? `Connected with ${selectedWallet ?? 'selected wallet'} through Circle Viem adapter.`
                : `${wallets.length} EVM wallet${wallets.length === 1 ? '' : 's'} detected.`}
            </p>
          </article>

          <article className="tile">
            <span className="label">Arc Network</span>
            <strong>{arcChain.nativeCurrency.symbol} gas</strong>
            <p>Circle chain definition: {arcChain.chain}</p>
            <button className="button" type="button" onClick={addArcNetwork} disabled={!hasWallet}>
              Add Arc Testnet
            </button>
          </article>

          <article className="tile">
            <span className="label">Contract</span>
            <strong>{formatAddress(arcFirstContractAddress)}</strong>
            <a href={explorerAddressUrl(arcFirstContractAddress)} target="_blank" rel="noreferrer">
              View on Arcscan
            </a>
          </article>
        </section>

        <section className="contract">
          <div className="contractTitle">
            <span className="kicker">Circle SDK Chain Metadata</span>
            <h2>ArcTestnet</h2>
          </div>

          <div className="read details">
            {details.map(([label, value]) => (
              <div className="detail" key={label}>
                <span className="label">{label}</span>
                <code>{value}</code>
              </div>
            ))}
          </div>

          <div className="read details">
            <div className="detail">
              <span className="label">owner()</span>
              <code>{owner ?? 'Connect to read'}</code>
            </div>
            <div className="detail">
              <span className="label">contract_deployer()</span>
              <code>{deployer ?? 'Connect to read'}</code>
            </div>
          </div>
        </section>
      </section>

      {walletPickerOpen && (
        <div className="modalBackdrop" role="presentation" onMouseDown={() => setWalletPickerOpen(false)}>
          <section className="walletModal" role="dialog" aria-modal="true" aria-label="Select wallet" onMouseDown={(event) => event.stopPropagation()}>
            <header className="modalHeader">
              <div>
                <span className="kicker">EVM Wallets</span>
                <h2>Select wallet</h2>
              </div>
              <button className="iconButton" type="button" aria-label="Close wallet list" onClick={() => setWalletPickerOpen(false)}>
                x
              </button>
            </header>

            <div className="walletList">
              {wallets.map((wallet) => (
                <button className="walletOption" type="button" key={wallet.id} onClick={() => connectWithProvider(wallet.provider, wallet.name)}>
                  {wallet.icon ? <img src={wallet.icon} alt="" /> : <span className="walletFallback">{wallet.name.slice(0, 1)}</span>}
                  <span>{wallet.name}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
