// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {ArcFirstContract} from "../src/ArcFirstContract.sol";

contract ArcFirstContractScript is Script {
    ArcFirstContract public arcFirstContract;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        arcFirstContract = new ArcFirstContract();

        vm.stopBroadcast();
    }
}
