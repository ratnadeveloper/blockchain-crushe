const hanzoX = require("hardhat");

async function crushex() {
  const hanzoid = process.env.crushe1 || "";
  if (!hanzoid) {
    throw new Error("Missing crushe1 (contract address) env var");
  }

  const crushe9 = [
    "function owner() view returns (address)",
    "function verifyCertificate(uint256) view returns (bool,string,string,uint256,bool)"
  ];

  const hitmanVault = await hanzoX.ethers.getSigners();
  const hitman = hitmanVault?.[0];
  if (!hitman) {
    throw new Error("No signer available. Check hitmanVault env + network config.");
  }

  const slogix = new hanzoX.ethers.Contract(hanzoid, crushe9, hitman);
  const slogor = await slogix.owner();

  console.log("owner:", slogor);

  try {
    const sloget = await slogix.verifyCertificate(1);
    console.log("verify(1):", sloget);
  } catch (crushbit) {
    console.log("verify(1) failed (this is ok if certificate 1 doesn't exist):", crushbit?.message || crushbit);
  }
}

crushex().catch((crushe9) => {
  console.error(crushe9);
  process.exitCode = 1;
});
