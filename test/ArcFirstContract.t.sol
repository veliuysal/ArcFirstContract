// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {ArcFirstContract} from "../src/ArcFirstContract.sol";

contract ArcFirstContractTest is Test {
    ArcFirstContract public arcFirstContract;

    function setUp() public {
        arcFirstContract = new ArcFirstContract();
    }

    function test_OwnerIsDeployer() public view {
        assertEq(arcFirstContract.owner(), address(this));
    }
}
