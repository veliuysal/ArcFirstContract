# Arc Project

This workspace is split into separate projects:

- `contracts/` - Foundry smart contracts, scripts, tests, and deployment artifacts.
- `app/` - React frontend using Circle App Kit, Circle's Viem v2 adapter, Viem, and Vite.

## Contracts

Run Foundry commands from the contracts project:

```shell
cd contracts
forge build
forge test
```

Deploy to Arc testnet:

```shell
cd contracts
source ../.env
forge script script/ArcFirstContract.s.sol:ArcFirstContractScript --rpc-url arc_testnet --private-key <your_private_key> --broadcast
```

Verify the latest deployed contract:

```shell
cd contracts
forge verify-contract 0xb994b0f2579587f5e6b2ea5972d3398f04c00628 src/ArcFirstContract.sol:ArcFirstContract --chain-id 5042002 --verifier blockscout --verifier-url https://testnet.arcscan.app/api --watch
```

## App

Run frontend commands from the app project:

```shell
cd app
pnpm install
pnpm run dev
```

The app uses the browser wallet provider through Circle's Viem v2 adapter.
