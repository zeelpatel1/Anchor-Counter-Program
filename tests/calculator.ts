import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Calculator } from "../target/types/calculator";
import { assert } from "chai";

describe("calculator", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.calculator as Program<Calculator>;
  const newAccount=anchor.web3.Keypair.generate();

  it("Is initialized!", async () => {
    // Add your test here.
    const tx=await program.methods.initialize(1).accounts({
      account:newAccount.publicKey,
      user:anchor.getProvider().wallet.publicKey,
    }).signers([newAccount]).rpc();

    console.log("Your tx signature",tx);
    const account=await program.account.data.fetch(newAccount.publicKey);
    assert.equal(account.num,1);
  });

  it("Is Double",async()=>{
    const tx=await program.methods.double().accounts({
      account:newAccount.publicKey,
      user:anchor.getProvider().wallet.publicKey,
    }).rpc();

    const account=await program.account.data.fetch(newAccount.publicKey);
    assert.equal(account.num,2)
  });

  it("Is Add",async()=>{
    const tx=await program.methods.add(2).accounts({
      account:newAccount.publicKey,
      user:anchor.getProvider().wallet.publicKey,
    }).rpc()

    const account = await program.account.data.fetch(newAccount.publicKey);
    assert.equal(account.num, 4);

  })

});
