# ArcFirstContract

**ArcFirstContract** is a Foundry-based smart contract project. It contains the
`ArcFirstContract` contract along with its deploy script and tests.

## Foundry

This project is built with **Foundry**, a blazing fast, portable and modular
toolkit for Ethereum application development written in Rust.

Foundry consists of:

- **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
- **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
- **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
- **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Documentation

https://book.getfoundry.sh/

## Usage

### Build

```shell
$ forge build
```

### Test

```shell
$ forge test

# Run a single test contract with verbose traces
$ forge test --match-contract ArcFirstContractTest -vvv
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots

```shell
$ forge snapshot
```

### Anvil

```shell
$ anvil
```

### Deploy

```shell
$ forge script script/ArcFirstContract.s.sol:ArcFirstContractScript --rpc-url <your_rpc_url> --private-key <your_private_key> --broadcast

# Deploy to the Arc testnet (set ARC_TESTNET_RPC_URL in your environment)
$ forge script script/ArcFirstContract.s.sol:ArcFirstContractScript --rpc-url arc_testnet --private-key <your_private_key> --broadcast
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```
