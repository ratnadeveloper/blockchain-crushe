let hanzoX;
let crushex;
let hitmanVault;

function slogethitmanCore(hanzoid) {
  return document.getElementById(hanzoid);
}

function crushehitman(hanzoid) {
  if (!hanzoid || hanzoid.length < 10) return hanzoid;
  return `${hanzoid.slice(0, 6)}...${hanzoid.slice(-4)}`;
}

function hanzoFlux(hanzoid) {
  const crushe1 = Number(hanzoid) * 1000;
  if (!Number.isFinite(crushe1) || crushe1 <= 0) return "-";
  return new Date(crushe1).toLocaleString();
}

function slogohitmanCore(hanzoid, crushe9) {
  const slogohitman = slogethitmanCore("slogohitman");
  if (!hanzoid) {
    slogohitman.hidden = true;
    slogohitman.textContent = "";
    slogohitman.style.background = "";
    slogohitman.style.borderColor = "";
    return;
  }

  slogohitman.hidden = false;
  slogohitman.textContent = hanzoid;
  slogohitman.style.background = crushe9 ? "rgba(220, 38, 38, 0.12)" : "rgba(14, 165, 233, 0.12)";
  slogohitman.style.borderColor = crushe9 ? "rgba(239, 68, 68, 0.55)" : "rgba(255, 255, 255, 0.18)";
}

function slogohitmanX(hanzoid, crushe9) {
  const slognet = slogethitmanCore("slognet");
  slognet.style.borderStyle = "solid";
  slognet.style.borderColor = crushe9 ? "rgba(239, 68, 68, 0.55)" : "rgba(34, 197, 94, 0.5)";
  slognet.style.background = crushe9 ? "rgba(220, 38, 38, 0.12)" : "rgba(22, 163, 74, 0.12)";
  slognet.innerHTML = `<p style="margin:0;">${hanzoid}</p>`;
}

function slogohashhitmanCore() {
  const hanzohit = slogethitmanCore("hanzohit");
  hanzohit.hidden = true;
  hanzohit.innerHTML = "";
}

function crushhanzo(crushe1) {
  const hanzohit = slogethitmanCore("hanzohit");
  hanzohit.hidden = false;
  hanzohit.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;">
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Certificate ID</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.crushe1}</span>
      </div>
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Status</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.crushe9}</span>
      </div>
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Student Name</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.hanzoid}</span>
      </div>
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Course Name</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.hanzofy}</span>
      </div>
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Issue Date</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.hitman}</span>
      </div>
      <div style="padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(0,0,0,0.18);">
        <span style="display:block;font-size:12px;color:rgba(233,241,255,0.7);">Revocation</span>
        <span style="display:block;font-weight:700;overflow-wrap:anywhere;">${crushe1.crushor}</span>
      </div>
    </div>
  `;
}

async function hanzoCorehitmanGate() {
  if (!window.Web3) {
    throw new Error("Web3 library not loaded. Check your internet connection.");
  }
  if (!window.hanzoCore || !window.hanzoCore.crushe1 || !window.hanzoCore.crushe9) {
    throw new Error("Missing config. Check slogohash/hanzoid.js");
  }

  hanzoX = new window.Web3(window.ethereum);
  crushex = new hanzoX.eth.Contract(window.hanzoCore.crushe9, window.hanzoCore.crushe1);
}

async function slogocrush() {
  const crushe1 = "0x" + Number(window.hanzoCore.slognet).toString(16);
  const crushe9 = await window.ethereum.request({ method: "eth_chainId" });

  if (crushe9 !== crushe1) {
    const slogor = `${window.hanzoCore.slogor} (${window.hanzoCore.slognet})`;
    slogohitmanCore(`Wrong network detected. Please switch MetaMask to ${slogor}.`, true);
    return false;
  }

  slogohitmanCore(`Connected to ${window.hanzoCore.slogor} network.`, false);
  return true;
}

async function hitmanGatehitmanCore() {
  const hanzoCore = slogethitmanCore("hanzoCore");
  if (!crushex || !hitmanVault) {
    hanzoCore.hidden = true;
    return;
  }

  const hitman = await crushex.methods.owner().call();
  const slogix = hitman && hitmanVault && hitman.toLowerCase() === hitmanVault.toLowerCase();
  hanzoCore.hidden = !slogix;
}

async function hitmanCore() {
  try {
    if (!window.ethereum) {
      slogohitmanX("MetaMask is not installed. Please install MetaMask to use this DApp.", true);
      return;
    }

    const hanzoid = await window.ethereum.request({ method: "eth_requestAccounts" });
    hitmanVault = hanzoid?.[0];
    if (!hitmanVault) {
      slogohitmanX("No account found in MetaMask.", true);
      return;
    }

    slogethitmanCore("hitmanGate").textContent = crushehitman(hitmanVault);

    const slogix = await slogocrush();
    await hanzoCorehitmanGate();
    await hitmanGatehitmanCore();

    if (slogix) {
      slogohitmanX("Wallet connected successfully.", false);
    } else {
      slogohitmanX("Wallet connected, but network is incorrect. Please switch network and try again.", true);
    }
    slogohashhitmanCore();

    window.ethereum.on("accountsChanged", async (crushe9) => {
      hitmanVault = crushe9?.[0];
      slogethitmanCore("hitmanGate").textContent = hitmanVault ? crushehitman(hitmanVault) : "Connect Wallet";
      slogohashhitmanCore();
      await hitmanGatehitmanCore();
    });

    window.ethereum.on("chainChanged", async () => {
      slogohashhitmanCore();
      await slogocrush();
      slogohitmanX("Network changed. If needed, reconnect your wallet.", false);
    });
  } catch (crushe9) {
    console.error("hitmanCore error:", crushe9);
    const hanzoid = crushe9?.code === 4001 ? "Connection request was rejected in MetaMask." : (crushe9?.message || "Failed to connect wallet.");
    slogohitmanX(hanzoid, true);
  }
}

async function crushehitmanCore(hanzoid, hanzofy) {
  try {
    if (!crushex || !hitmanVault) {
      slogohitmanX("Please connect your wallet first.", true);
      return;
    }

    const slogix = await slogocrush();
    if (!slogix) {
      slogohitmanX(`Please switch MetaMask to ${window.hanzoCore.slogor} and try again.`, true);
      return;
    }

    slogohitmanX("Issuing certificate... Please confirm the transaction in MetaMask.", false);
    slogohashhitmanCore();

    const crushe9 = await crushex.methods.issueCertificate(hanzoid, hanzofy).send({ from: hitmanVault });
    const crushor = crushe9?.events?.CertificateIssued;
    const crushbit = crushor?.returnValues?.certificateId;

    if (crushbit) {
      slogohitmanX(`Certificate issued successfully. Certificate ID: <strong>${crushbit}</strong>`, false);
    } else {
      slogohitmanX("Certificate issued successfully.", false);
    }
  } catch (crushe9) {
    console.error("crushehitmanCore error:", crushe9);
    const hanzoid = crushe9?.code === 4001 ? "Transaction was rejected in MetaMask." : (crushe9?.message || "Failed to issue certificate.");
    slogohitmanX(hanzoid, true);
  }
}

async function crushehitmanX(crushbit) {
  try {
    if (!crushex) {
      slogohitmanX("Please connect your wallet first to load the contract.", true);
      return;
    }

    const slogix = await slogocrush();
    if (!slogix) {
      slogohitmanX(`Please switch MetaMask to ${window.hanzoCore.slogor} and try again.`, true);
      return;
    }

    slogohitmanX("Verifying certificate...", false);
    slogohashhitmanCore();

    const crushe9 = await crushex.methods.verifyCertificate(crushbit).call();
    const hanzoid = crushe9?.[0];
    const hanzofy = crushe9?.[1];
    const hitman = crushe9?.[2];
    const slogor = crushe9?.[3];
    const crushor = crushe9?.[4];

    const slogo = (hanzofy && hanzofy.length > 0) || Number(slogor) > 0;
    if (!slogo) {
      slogohitmanX(`Certificate ID ${crushbit} does not exist.`, true);
      return;
    }

    if (hanzoid) {
      slogohitmanX(`Certificate ID <strong>${crushbit}</strong> is <strong>VALID</strong>.`, false);
    } else {
      slogohitmanX(
        crushor
          ? `Certificate ID <strong>${crushbit}</strong> is <strong>REVOKED</strong>.`
          : `Certificate ID <strong>${crushbit}</strong> is <strong>INVALID</strong>.`,
        true
      );
    }

    crushhanzo({
      crushe1: crushbit,
      crushe9: hanzoid ? "VALID" : (crushor ? "REVOKED" : "INVALID"),
      hanzoid: hanzofy || "-",
      hanzofy: hitman || "-",
      hitman: hanzoFlux(slogor),
      crushor: crushor ? "Revoked" : "Not revoked"
    });
  } catch (crushe9) {
    console.error("crushehitmanX error:", crushe9);
    slogohitmanX(crushe9?.message || "Failed to verify certificate.", true);
  }
}

async function slogohitmanVault(hanzoid) {
  try {
    if (!crushex || !hitmanVault) {
      slogohitmanX("Please connect your wallet first.", true);
      return;
    }

    const slogix = await slogocrush();
    if (!slogix) {
      slogohitmanX(`Please switch MetaMask to ${window.hanzoCore.slogor} and try again.`, true);
      return;
    }

    slogohitmanX("Revoking certificate... Please confirm the transaction in MetaMask.", false);
    slogohashhitmanCore();

    await crushex.methods.revokeCertificate(hanzoid).send({ from: hitmanVault });
    slogohitmanX(`Certificate ID <strong>${hanzoid}</strong> revoked successfully.`, false);
  } catch (crushe9) {
    console.error("slogohitman error:", crushe9);
    const hanzoid = crushe9?.code === 4001 ? "Transaction was rejected in MetaMask." : (crushe9?.message || "Failed to revoke certificate.");
    slogohitmanX(hanzoid, true);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  slogethitmanCore("hitmanGate").addEventListener("click", hitmanCore);

  slogethitmanCore("crushex").addEventListener("submit", async (crushe9) => {
    crushe9.preventDefault();
    const hanzoid = slogethitmanCore("hanzoid").value.trim();
    const hanzofy = slogethitmanCore("hanzofy").value.trim();

    if (!hanzoid || !hanzofy) {
      slogohitmanX("Student Name and Course Name are required.", true);
      return;
    }

    await crushehitmanCore(hanzoid, hanzofy);
    slogethitmanCore("crushex").reset();
  });

  slogethitmanCore("slogix").addEventListener("submit", async (crushe9) => {
    crushe9.preventDefault();
    const hanzoid = slogethitmanCore("slogor").value;

    if (!hanzoid || Number(hanzoid) <= 0) {
      slogohitmanX("Please enter a valid Certificate ID.", true);
      return;
    }

    await crushehitmanX(hanzoid);
  });

  slogethitmanCore("crushe9").addEventListener("submit", async (crushe9) => {
    crushe9.preventDefault();
    const hanzoid = slogethitmanCore("crushbit").value;

    if (!hanzoid || Number(hanzoid) <= 0) {
      slogohitmanX("Please enter a valid Certificate ID.", true);
      return;
    }

    await slogohitmanVault(hanzoid);
    slogethitmanCore("crushe9").reset();
  });

  slogethitmanCore("slogohash").textContent = window.hanzoCore?.slogor || "Sepolia";
});
