window.hanzoCore = {
  crushe1: "0x788B79350827Ccd57d2f9113c185dBa900FCa29A",
  crushe9: [
    {
      inputs: [],
      stateMutability: "nonpayable",
      type: "constructor",
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: "uint256",
          name: "certificateId",
          type: "uint256",
        },
        {
          indexed: false,
          internalType: "string",
          name: "studentName",
          type: "string",
        },
        {
          indexed: false,
          internalType: "string",
          name: "courseName",
          type: "string",
        },
        {
          indexed: false,
          internalType: "uint256",
          name: "issueDate",
          type: "uint256",
        },
      ],
      name: "CertificateIssued",
      type: "event",
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: "uint256",
          name: "certificateId",
          type: "uint256",
        },
        {
          indexed: false,
          internalType: "uint256",
          name: "revokeDate",
          type: "uint256",
        },
      ],
      name: "CertificateRevoked",
      type: "event",
    },
    {
      inputs: [
        { internalType: "uint256", name: "_certificateId", type: "uint256" },
      ],
      name: "getCertificate",
      outputs: [
        {
          components: [
            { internalType: "uint256", name: "certificateId", type: "uint256" },
            { internalType: "string", name: "studentName", type: "string" },
            { internalType: "string", name: "courseName", type: "string" },
            { internalType: "uint256", name: "issueDate", type: "uint256" },
            {
              internalType: "bytes32",
              name: "certificateHash",
              type: "bytes32",
            },
            { internalType: "bool", name: "isValid", type: "bool" },
            { internalType: "bool", name: "isRevoked", type: "bool" },
          ],
          internalType: "struct CertificateVerification.Certificate",
          name: "certificate",
          type: "tuple",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [
        { internalType: "string", name: "_studentName", type: "string" },
        { internalType: "string", name: "_courseName", type: "string" },
      ],
      name: "issueCertificate",
      outputs: [
        { internalType: "uint256", name: "certificateId", type: "uint256" },
      ],
      stateMutability: "nonpayable",
      type: "function",
    },
    {
      inputs: [],
      name: "owner",
      outputs: [{ internalType: "address", name: "", type: "address" }],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [
        { internalType: "uint256", name: "_certificateId", type: "uint256" },
      ],
      name: "revokeCertificate",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function",
    },
    {
      inputs: [
        { internalType: "uint256", name: "_certificateId", type: "uint256" },
      ],
      name: "verifyCertificate",
      outputs: [
        { internalType: "bool", name: "isValid", type: "bool" },
        { internalType: "string", name: "studentName", type: "string" },
        { internalType: "string", name: "courseName", type: "string" },
        { internalType: "uint256", name: "issueDate", type: "uint256" },
        { internalType: "bool", name: "isRevoked", type: "bool" },
      ],
      stateMutability: "view",
      type: "function",
    },
  ],
  slognet: 11155111,
  slogor: "Sepolia",
};
