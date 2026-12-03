<p align="center">
  <img src="assets/brand/janus-logo.jpg" width="220" alt="Janus, a Roman gateway with a silver face and a gold face">
</p>

<h1 align="center">Janus</h1>

<p align="center"><strong>Deflationary PoW + PoS Layer 1 Post Quantum Chain</strong></p>

<p align="center">Janus is a Deflationary Proof of work and proof of stake Layer 1 Post Quantum Chain with Optional Privacy built from the start. Private.</p>

<p align="center">
  <a href="https://januschain.xyz">januschain.xyz</a>
  &nbsp;·&nbsp;
  <a href="https://testnet.januschain.xyz">Open the explorer</a>
</p>

<p align="center">
  <img src="docs/media/home.jpg" alt="The Janus homepage, with the gateway, the name, and the line Proof of Work plus Proof of Stake">
</p>

The public site explains the rules. The explorer shows the chain those rules are already running. Chain id **36530**. The coin is **JANUS**, symbol **JAN**, with 18 decimals. An address is `JAN` and forty hexadecimal characters. Under that label the account is 20 bytes.

This is a testnet. Do not put real value on it. Audits of the client are not finished. No model is signing blocks.

## The name is a gate

Janus is the Roman keeper of doorways, drawn with two faces because a door looks both ways. Here the image is narrower than the myth. One face is the ledger already stored. The other is the next block, which does not exist until a signature lets it cross. Stake, in JANUS, decides who may propose that crossing.

<p align="center">
  <img src="assets/art/janus-lore.jpg" alt="A silver young bust and a gold older bust, the two faces of Janus">
</p>

The name does not set the chain id, the coin, or the signature rules. Those live in the software. The pictures are how you recognize the project. The numbers below are the project.

## Stake writes the block. Work can pay the finder.

A slot is about ten seconds. Eight slots make an epoch, about eighty seconds on this testnet. Stake assigns one validator to each slot. If that validator does not write the block, the slot stays empty. Nobody else fills it later. An empty slot has no transactions and mints nothing.

<p align="center">
  <img src="docs/media/rules.jpg" alt="Four cards: 40,000 JANUS to enter, a Keccak-256 ergon, a private note, and ML-DSA-87">
</p>

| | |
| --- | --- |
| Entry | 40,000 JANUS of effective balance |
| Ejection | 20,000 JANUS |
| New seats | At most 8 in one epoch |
| Genesis seats | Two validators, ordinary stake |

An **ergon** is the proof of work. It is a Keccak-256 search over the chain id, the slot, the parent block, the payout address, and a nonce. The work is tagged `JANUS1`. The work text is `janus-work-v1`. Difficulty starts at 262,144. One answer can sit in a block. For the first four years the finder receives **17 JANUS** and the validator who includes the answer receives **3**. A block with no answer mints nothing. The same answer cannot be paid twice. Finding an answer does not make you a validator, and holding the seat does not pay you the 3 unless you include one.

## The coin has a floor and a ceiling

<p align="center">
  <img src="assets/art/janus-token.jpg" alt="A coin with two faces, set above a rose marble altar">
</p>

Genesis created **500,000,000 JANUS**. Of that, 499,920,000 stayed in the setup account and 40,000 was locked by each of the two validators. Up to **500,000,000** more can appear later, and only when a block includes an ergon. The cap is **1,000,000,000**. Past that line, a valid answer can still be included and it does not create coins.

Deflationary, here, is one rule. The base fee burns only while counted supply is above 500,000,000 JANUS. At or below that floor, the same amount returns to the sender. The tip goes to the proposer either way. Coins that sit still are not burned. There is no schedule that grinds the supply to zero. While ergon prizes are still being paid, new coins usually outrun the burn.

The starting base fee is 1 gwei. A plain transfer at that fee is **0.000021 JANUS**. Until an ergon pushes supply over the floor, that base fee comes back.

## Two keys. They are not the same key.

<p align="center">
  <img src="assets/art/janus-protocol.jpg" alt="A protocol plate in the same blue, gold, and rose stone as the gateway">
</p>

Both the validator duty and the spending account sign with **ML-DSA-87**, the largest parameter set of the lattice scheme published as FIPS 204. There is no classical signature waiting as a fallback. A large quantum computer running Shor's algorithm is expected to break the elliptic-curve locks most chains still use, including signatures already stored. Janus does not use that problem for either key.

| | |
| --- | --- |
| Validator public key | 2,592 bytes |
| Validator signature | 4,627 bytes |
| Spending seed | 51 bytes, shown as 0x plus 102 hex characters, or as 36 words |
| Fork | 0x10000038 |

The spending seed can live in the browser wallet on the explorer. The validator key does not. It stays in a signer. A model may, later, draft what a block should say and ask the signer. The signer can refuse. On this testnet that question does not arise in practice. The two genesis validators are ordinary stake. No model holds their keys.

A spend does not walk through a one-time leaf. The next nonce comes from the chain. Signing again does not destroy the seed. The risk is showing the phrase to someone else, not using it twice.

## Privacy is optional

A plain transfer is public. That is the ordinary way to read the chain. Optional privacy was part of the design from the start. The package is `janusprivacy`.

A private note hides the amount. The account that holds the note stays named. The whole note moves, and it does not split. Steps are 0.001 JANUS. The largest note is 16,777.215 JANUS. Lose the note and those coins cannot come back. Choosing the private path does not change who may propose a block, and it does not mint coins. Shielding is the last public view of the amount.

## The public window

The explorer at [testnet.januschain.xyz](https://testnet.januschain.xyz) is where the testnet can be read.

<p align="center">
  <img src="docs/media/explorer.jpg" alt="The Janus explorer, chain 36530, with the latest blocks beside a short explanation of a row">
</p>

From that window you can:

- Read blocks, transactions, holders, and the validator set, without connecting a wallet.
- Search by block, hash, or JAN address.
- Create a spending account in the browser. The 36 words stay with you. They are not the validator key.
- Take **10 JANUS** from the faucet, once per address each day. The faucet will not post the 40,000 JANUS bond.
- Compile a contract in the browser and publish it from the wallet.
- Search for an ergon. The page does not ask for a signature. Inclusion is what turns an answer into 17 JANUS.

The site at [januschain.xyz](https://januschain.xyz) is the longer account of the same rules: the name, the protocol, the validators, the coin, and the network. If a sentence there and a row on the explorer ever disagree about a live balance or a block height, believe the explorer.

## What a careful reader should expect

The testnet is live to read. It is not a place for savings. There was no public sale in the genesis block. Client audits are not finished. No model is signing. A store listing is not the product. The product is the chain you can open, the two keys, the empty slot, and the ergon that pays only when a block includes it.
