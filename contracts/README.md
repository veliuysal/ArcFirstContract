# ArcFirstContract

Foundry project for `ArcFirstContract`.

## Commands

```shell
forge build
forge test
forge fmt
```

## Deploy

```shell
source ../.env
forge script script/ArcFirstContract.s.sol:ArcFirstContractScript --rpc-url arc_testnet --private-key <your_private_key> --broadcast
```

## Verify

```shell
forge verify-contract 0xb994b0f2579587f5e6b2ea5972d3398f04c00628 src/ArcFirstContract.sol:ArcFirstContract --chain-id 5042002 --verifier blockscout --verifier-url https://testnet.arcscan.app/api --watch
```
