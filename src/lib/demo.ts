import { WebClient, AccountStorageMode, AuthScheme } from "@miden-sdk/miden-sdk";

export async function quickTest() {
  const client = await WebClient.createClient("https://rpc.testnet.miden.io:443");
  await client.syncState();

  // 1. Create your first wallet account
  const wallet = await client.newWallet(
    AccountStorageMode.public(),
    true,                    // mutable code
    AuthScheme.AuthRpoFalcon512
  );
  console.log("✅ Wallet ID:", wallet.id().toString());

  // 2. Create a test faucet (mint your own tokens)
  const faucet = await client.newFaucet(
    AccountStorageMode.public(),
    false,
    "TEST",
    8,
    BigInt(1_000_000 * 10 ** 8),   // 1M tokens
    AuthScheme.AuthRpoFalcon512
  );
  console.log("✅ Faucet ID:", faucet.id().toString());

  // 3. You can now send notes, consume notes, etc.
}

quickTest();