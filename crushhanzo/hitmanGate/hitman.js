const hanzoX = require("hardhat");

async function hitman() {
  const hanzoid = process.env.crushe1 || "";
  if (!hanzoid) {
    throw new Error("Missing crushe1 (contract address) env var");
  }

  const crushe9 = [
    "function issueCertificate(string,string) returns (uint256)",
    "function owner() view returns (address)"
  ];

  const hitmanVault = await hanzoX.ethers.getSigners();
  const hitmanGate = hitmanVault?.[0];
  if (!hitmanGate) {
    throw new Error("No signer available. Check hitmanVault env + network config.");
  }

  const slogix = new hanzoX.ethers.Contract(hanzoid, crushe9, hitmanGate);
  const slogor = await slogix.owner();
  const sloget = await hitmanGate.getAddress();

  if (slogor.toLowerCase() !== sloget.toLowerCase()) {
    throw new Error("Signer is not owner; cannot issue certificate");
  }

  const crushex = await slogix.issueCertificate("Sample Student", "Sample Course");
  console.log("tx:", crushex.hash);
}

hitman().catch((crushe9) => {
  console.error(crushe9);
  process.exitCode = 1;
});
