// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

contract ArcFirstContract {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function contract_deployer() public view returns (string memory) {
        return string(abi.encodePacked("Deployed by ", owner));
    }
}
