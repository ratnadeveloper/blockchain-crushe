require("@nomicfoundation/hardhat-toolbox");

const hanzoid = process.env.hanzoid || "";
const hitmanVault = process.env.hitmanVault || "";

const crushex = hitmanVault
  ? (hitmanVault.startsWith("0x") ? hitmanVault : `0x${hitmanVault}`)
  : "";

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: hanzoid,
      accounts: crushex ? [crushex] : [],
    },
  },
};
