window.JANUS_POSTS = [
  {
    "id": "m01",
    "title": "The public window is already open",
    "text": "The Janus testnet is producing blocks, and the public way to read them is the explorer at testnet.januschain.xyz. You do not install a node to look. The bar shows chain 36530, and the newest rows are the blocks the machine is writing now. This site is the explanation. It does not dial the node. The RPC stays on 127.0.0.1:8545, which means that computer and no other, and the port is not published. If a sentence here and a row on the explorer disagree, believe the explorer. The coins are for trying the network. Audits of the client are not finished, and no model is signing. Do not put real value on it. Open the explorer before you quote a height, because the height moves and this page does not pretend to be the node.",
    "kind": "marketing"
  },
  {
    "id": "m02",
    "title": "What chain 36530 is for",
    "text": "A wallet has to know which network it is signing for before it signs. Janus uses chain id 36530 for this testnet, so a transaction built for some other network is rejected here even if the numbers look familiar. The id is not a ranking and it is not a promise that the chain is finished. You can see it on the explorer without asking anyone for access. The same id is what the ergon search commits to, so an answer found for a different chain cannot be pasted into a Janus block. Treat 36530 as the name of this testnet in software. The human name of the coin is still JANUS. Put 36530 in the client status line so a signature for another network fails in front of you, not after a confused receipt.",
    "kind": "marketing"
  },
  {
    "id": "m03",
    "title": "The coin has a name and a symbol",
    "text": "The coin is JANUS. The symbol is JAN. Both refer to the same unit on chain 36530. Eighteen decimal places sit under the number you see, so a balance of 1 JANUS is a very large integer inside the ledger and a short number on the screen. The explorer does that division for you. There was no public sale in the genesis block. The coins you can try come from the faucet, from an ergon someone found, or from an account that already holds a test balance. None of those are a claim on anything outside the testnet. When you write about the project, use JANUS for the coin and JAN when you mean the symbol. The chain is Janus. JAN is the symbol you will see beside a balance, and JANUS is the word to use when you mean the coin itself.",
    "kind": "marketing"
  },
  {
    "id": "m04",
    "title": "What a JAN address looks like",
    "text": "An account on this chain is shown as JAN followed by forty hexadecimal characters. The letters are a label. Under them the ledger stores 20 bytes, the same width of account many people already know, but the prefix does not make this a compatible address. Software on Janus should expect the JAN form. A wallet built for a different chain will see a similar length and still cannot sign. The signature scheme is ML-DSA-87, and there is no classical fallback hiding behind it. Similar length is not compatibility. The explorer accepts the JAN form in its search box. Paste the whole address, including the three letters. Count the forty hex characters before you send, because one wrong nibble is a different account and the prefix will not catch it.",
    "kind": "marketing"
  },
  {
    "id": "m05",
    "title": "The wallet lives on the explorer",
    "text": "The explorer has a wallet for spending accounts. You create it in the browser, on the Wallet page at testnet.januschain.xyz. It can show a 36-word phrase or the raw 51-byte seed written as 0x and 102 hex characters. That secret is the spending key. Write it down somewhere you control, and do not paste it into a chat to prove the wallet works. This key is not the validator key. The validator key stays in a signer on the machine the operator runs. A person who can spend JANUS cannot, with that same secret, propose a block. The wallet is for the testnet. The coins it holds are not money you should treat as savings. Closing the tab does not delete the phrase you wrote down, and it does not upload that phrase anywhere for later recovery.",
    "kind": "marketing"
  },
  {
    "id": "m06",
    "title": "Two keys, on purpose",
    "text": "Janus separates the key that spends from the key that proposes. Both are ML-DSA-87, the large parameter set of the lattice signature NIST published as FIPS 204. They are not the same key, and you cannot derive one from the other by renaming a file. The spending seed can sit in the browser wallet. The validator public key is 2,592 bytes and a validator signature is 4,627 bytes. Those sizes are the standard, and a transfer is larger than one signed with a short elliptic-curve signature. That cost is accepted. If someone offers you a single phrase that claims to be both keys, it is not how this chain is built. A backup plan that stores both secrets in the same note has undone the split, even if both secrets are the right algorithm.",
    "kind": "marketing"
  },
  {
    "id": "m07",
    "title": "Why the signatures are large",
    "text": "Most account chains check a signature with elliptic-curve math. A large quantum computer running Shor's algorithm is expected to recover the private key from the public information, including for signatures already stored. Janus does not use that problem for either key. Validators and spending accounts both sign with ML-DSA-87. The earlier public name of that scheme was CRYSTALS-Dilithium. The public key is 2,592 bytes and the signature is 4,627 bytes. There is no smaller classical signature waiting as a backup. On this site, quantum-proof means the signatures are not that elliptic-curve problem. It does not mean an audit has certified the client. The audit is not finished.",
    "kind": "marketing"
  },
  {
    "id": "m08",
    "title": "Stake decides who may write",
    "text": "Janus does not give the next block to whoever spent the most electricity. Stake decides who may propose. On this testnet a slot is about ten seconds, and eight slots make an epoch, so a full cycle is about eighty seconds. Two genesis validators are doing that work. If the chosen validator misses the slot, the slot stays empty. Nobody else fills it late. An empty slot is a gap in the sequence, not a block with a blank name. The validators page on the site is the longer account of entry, ejection, and the key. The live set is on the explorer. Electricity still matters only inside the ergon, and only when a validator chooses to include one answer in the block they were already allowed to write.",
    "kind": "marketing"
  },
  {
    "id": "m09",
    "title": "A missed turn is left empty",
    "text": "When a validator is due to propose and does not, Janus leaves that slot empty. The chain does not hand the same turn to the next person in line, and it does not invent a block to keep the pictures pretty. The height you care about is the blocks that were actually written, which the explorer lists. The clock still moves. The next slot belongs to whoever the stake schedule names. A miss is visible because a number is absent, not because a message says the validator was sorry. This is a liveness rule, not a punishment you can pay to undo. The coins for that slot were not created, because an empty slot has no ergon either. Do not write a monitor that treats every gap as an outage. A gap of one slot is the rule working in public.",
    "kind": "marketing"
  },
  {
    "id": "m10",
    "title": "What it costs to enter as a validator",
    "text": "A new validator needs an effective balance of 40,000 JANUS. That figure is the entry, not a suggestion. Ejection is at 20,000, so the bond can fall and the chain still has a point where the seat is taken back. At most eight new validators can enter in one epoch. The Apply page on the explorer is a request. An operator can approve or reject it. Approval does not send the 40,000 JANUS. The stake still has to be put up by the applicant after a yes. The faucet will not do that for you. It pays 10 JANUS, once per address per day, and it refuses a validator-sized ask. Budget for the signer as well as the bond. The seat is software that has to be awake, not only a balance that has to be large.",
    "kind": "marketing"
  },
  {
    "id": "m11",
    "title": "The faucet is deliberately small",
    "text": "The faucet on the explorer pays 10 JANUS to an address, once in 24 hours. The whole faucet will only do 50 of those claims in a UTC day. That is enough to try a transfer, look at a fee, and see the balance move. It is not a treasury. It will not stake a validator. Entry is 40,000 JANUS, and approving an application still does not move coins. If you came for a bond, the faucet is the wrong door. The coins are test coins. Do not buy them from anyone, and do not send something you care about in exchange. Ten JANUS is enough to see a fee of 0.000021 JANUS move, and small enough that a script cannot confuse the drip with a distribution or with the 40,000 JANUS a validator still has to post.",
    "kind": "marketing"
  },
  {
    "id": "m12",
    "title": "How a block can mint new coins",
    "text": "New JANUS, beyond the genesis supply, comes from one place. A block that includes an ergon pays the finder 17 JANUS and the validator who includes it 3 JANUS. That split is the schedule for the first four years. One answer is allowed in a block. An empty answer mints nothing. The search is a Keccak-256 hash over the chain id, the slot, the parent block, the payout address, and a nonce. The work tag is the six-byte string JANUS1, and the work text is janus-work-v1. Difficulty starts at 262,144. You can try the search from the Ergon page on the explorer. Finding one does not make you a validator. Refresh the parent before a long search. A nonce against yesterday's block is a complete answer to a puzzle the chain has already left.",
    "kind": "marketing"
  },
  {
    "id": "m13",
    "title": "The supply has a floor and a ceiling",
    "text": "Genesis created 500,000,000 JANUS. Of that, 499,920,000 sat in the setup account and 40,000 was locked by each of two validators. Up to 500,000,000 more can appear later, and only when a block includes an ergon. The cap is 1,000,000,000. After that, included work does not mint. The base fee burns only while counted supply is above 500,000,000. At or below that floor, the base-fee amount goes back to the sender. The tip still goes to the proposer. Coins that sit still are not burned. There is no schedule that grinds the supply to zero. Deflationary, on this chain, means that one rule. It does not mean your balance shrinks while you do nothing.",
    "kind": "marketing"
  },
  {
    "id": "m14",
    "title": "A plain transfer is a tiny fee",
    "text": "The starting base fee is 1 gwei. A plain transfer at that fee costs 0.000021 JANUS. Until an ergon has pushed counted supply above 500,000,000, that base fee returns to the sender, and the tip, if you added one, goes to the proposer. The number is small on purpose. It lets a person see a receipt, a burn-or-return line, and a balance change without first needing a large account. The faucet's 10 JANUS covers a long stretch of those trials. The fee is not a price for the coin, and it is not a promise that mainnet, if there is one later, will use the same number. Read the receipt for whether that 0.000021 returned. The starting price and the burn rule are easy to quote as if they were the same fact.",
    "kind": "marketing"
  },
  {
    "id": "m15",
    "title": "Privacy is optional and already named",
    "text": "Optional privacy is part of the design from the start, not a feature scheduled for a later brand. The package is called janusprivacy. Using the chain does not require you to hide a transfer. A plain payment is still a plain payment, visible to anyone reading the explorer. What the privacy path is for, and what it refuses to be, is a separate choice from staking and from the ergon. Hiding a note does not change who may propose a block, and it does not mint coins. Do not describe Janus as a mixer with a new logo. The public ledger is the default, and the private path is optional. A plain transfer stays on the public pages. Choosing the private path is a property of that payload, not a fog over the validator set.",
    "kind": "marketing"
  },
  {
    "id": "m16",
    "title": "What you can try this afternoon",
    "text": "Open testnet.januschain.xyz. Read the latest blocks. Open Holders and see which addresses still have a balance. Open the faucet and claim 10 JANUS to an address you control, once. Open the wallet and create a spending account, then keep the phrase offline. If you want work rather than a gift, the Ergon page searches for an answer. A hit pays the finder 17 JANUS only when a validator includes it. If you want a seat, Apply is a written request, and a yes still does not send the 40,000 JANUS bond. Stop there if someone asks you to deposit real value, or to paste the seed into a form. This is a testnet, and the audit is not finished. Keep the second address's phrase too. A test transfer to an address you cannot spend is a thorough way to lose ten test coins.",
    "kind": "marketing"
  },
  {
    "id": "m17",
    "title": "What this testnet is not",
    "text": "The explorer is public. The coins are not a product you should pay for. Audits of the client are not finished. No model is signing blocks. There is no Janus listing in a Chrome Web Store, and the Android store page is not published. Contracts can be compiled on the explorer, which is not the same sentence as a finished application platform. The node does not take peers from the internet. RPC stays on the operator's machine. You read the chain through the explorer, or you do not read it. januschain.xyz is this site. testnet.januschain.xyz is the chain. They are both live, and they do different jobs. If a sentence needs a store link, an audit badge, or a price, it is not ready to post, because none of those exist on the project today.",
    "kind": "marketing"
  },
  {
    "id": "m18",
    "title": "A model does not hold the keys",
    "text": "A model can be allowed, later, to draft what a block should say. It cannot be the thing that holds the key. Anything a model can see, someone can try to talk it into handing over. The working rule is that the model may ask and a separate signer may refuse. On this testnet that question does not arise in practice. The two genesis validators are ordinary stake. No model is signing. No fleet is running. If a post tells you an assistant is already producing Janus blocks, it is describing a rule that was written, not a machine that is switched on. The signer can refuse. That refusal is the point of keeping the key out of the model, and on this testnet the model is not even in the path.",
    "kind": "marketing"
  },
  {
    "id": "m19",
    "title": "The name is about the gate",
    "text": "Janus is named for the Roman keeper of gates, drawn with two faces because a doorway looks both ways. The project uses that for a narrow reason. One face is the ledger already stored. The other is the next block, which does not exist until a signature lets it cross. Stake, in JANUS, decides who may propose that crossing. The name does not set the chain id, the coin, or the signature rules. Those are in the software: chain 36530, coin JANUS, symbol JAN, signatures ML-DSA-87. The story is on the lore page. The blocks are on the explorer. The name is not a roadmap. January still carries the Roman name. The chain does not schedule anything by that month, and the lore page does not pretend it does.",
    "kind": "marketing"
  },
  {
    "id": "m20",
    "title": "Reading a block without an account",
    "text": "You can read Janus without holding a coin and without connecting a wallet. The explorer's front page lists blocks. A block page shows the transactions inside it, the fee, and the validator who included the row. Search takes a block number, a hash, or a JAN address. Nothing on that path asks you to sign. Signing starts only if you open the wallet, claim from the faucet, or send a transaction. Looking is free of both coins and keys. That split matters. A public testnet people cannot read is just a private machine with a domain name. This one can be read. Search will take a hash from someone else's claim and show you the receipt. That is the whole verification, and it still does not ask you to connect.",
    "kind": "marketing"
  },
  {
    "id": "m21",
    "title": "Holders are just balances",
    "text": "The Holders page lists addresses that still have a balance. It is an index of the ledger, not a leaderboard and not a set of endorsements. A large balance on a testnet is often the setup account or a faucet, not a person you should follow. Addresses are JAN and forty hex characters. The page is useful when you want to see whether a claim arrived, whether a transfer left, or whether the genesis account is still where the supply story said it was. Do not treat a row there as a recommendation to send that address anything of value. There is nothing of value supposed to be on this chain. The setup account will dominate the list for a long time. Its size is the genesis remainder, 499,920,000 JANUS, not a vote of confidence.",
    "kind": "marketing"
  },
  {
    "id": "m22",
    "title": "Contracts, without the sales pitch",
    "text": "The explorer has a Contracts page. You can compile there, and you deploy from the wallet. That is a tool for people who want to see whether a contract they wrote will sit on this chain. It is not a promise that audits are done, and it is not a catalogue of trusted applications. The signature under a deployment is still ML-DSA-87 from the spending account. The validator key is not involved in your deploy. Stake does not review your source code. If a contract asks you to deposit real assets, close it. The testnet is the wrong place for that, even when the compiler is happy. A compiled result in the browser is not an address. The address exists after the wallet submits and the receipt succeeds, and not a moment earlier.",
    "kind": "marketing"
  },
  {
    "id": "m23",
    "title": "The ergon is work, not a second vote",
    "text": "Stake and the ergon answer different questions. Stake decides who may write the block. The ergon is a hash search a finder can run, and a validator may include one answer. The finder receives 17 JANUS and the including validator receives 3, for the first four years. If nobody brings an answer, the block adds no coins. The search covers the chain id, the slot, the parent block, the payout address, and a nonce. You cannot stockpile an answer on Monday and spend it on Friday against a different parent. The work is tied to that block's place in the chain. The Ergon page on the explorer is where that search is offered. It does not ask for your validator key, because you do not need one to look for an answer.",
    "kind": "marketing"
  },
  {
    "id": "m24",
    "title": "Why the prize is split",
    "text": "The 17 and the 3 are a split of one mint, not two mints. The finder did the search. The validator did the including, which means the answer only becomes coins when someone who is allowed to write a block chooses to put it in. Neither side is paid if the answer is missing, and neither side is paid twice for the same block. The split is the schedule for the first four years. It is not a wage, and it is not interest on stake. A validator who includes nothing extra still proposes. A finder who is not a validator still gets the 17, paid to the payout address inside the work. Difficulty starts at 262,144. The search is meant to be work, not a checkbox.",
    "kind": "marketing"
  },
  {
    "id": "m25",
    "title": "Genesis was not a crowd",
    "text": "The chain started with 500,000,000 JANUS and two validators. Each validator locked 40,000. The remaining 499,920,000 stayed in the setup account. There was no public sale beside that, and there is no second hidden allocation in the story this site tells. New coins after that opening are the ergon, up to another 500,000,000, and then the cap of 1,000,000,000 stops the mint. Included work past the cap does not create JANUS. The setup balance is a test balance on the operator's machine. It is not a treasury you can petition, and it is not a listing. Two bonds of 40,000 and a remainder of 499,920,000 are the entire opening. Any chart with a public sale slice is a chart of a different chain.",
    "kind": "marketing"
  },
  {
    "id": "m26",
    "title": "One machine, three jobs",
    "text": "The testnet runs on one computer. Three processes share it. The execution client stores accounts and JANUS balances. The beacon keeps the proof-of-stake clock. The validator signs for the two genesis keys. You do not see those processes on the public site. You see their result on the explorer. An older note from 19 October 2026 recorded block 50. That figure is a date, not the height now. The height now is whatever the explorer shows when you open it. The operator can ask the machine how far it has got without pasting a seed into a chat. A block number is enough. The public does not need that login at all. When the pages fail, say which process you think stopped. Restarting all three because the website returned a bad gateway is how a proxy problem becomes a chain problem.",
    "kind": "marketing"
  },
  {
    "id": "m27",
    "title": "Why the RPC stays closed",
    "text": "The node listens on 127.0.0.1:8545. That address means the same computer, not the internet. Publishing it would let strangers send transactions straight at the machine, and this testnet is not set up as a public peer network. The explorer is the published window. It reads the node locally and shows you the pages. Closing the port is not the same as hiding the blocks. Blocks, holders, validators, and transactions are on testnet.januschain.xyz. What stays private is the socket a script would use to talk to the client directly. If a tutorial tells you to open 8545, 8551, 4000, or 3500 to the world, ignore the tutorial. The explorer process on the same machine is what the public proxy is allowed to reach. Adding another public port is a different deployment, not a small fix.",
    "kind": "marketing"
  },
  {
    "id": "m28",
    "title": "Apply is a question, not a payment",
    "text": "The Apply page asks for a validator application. You give an address, a note, and the public key the runner will use. The desk stores that as pending. An operator later marks it approved or rejected. The mark changes the row. It does not transfer JANUS, and it does not start a validator process on your laptop. After a yes, the 40,000 JANUS effective balance is still your problem. The faucet's 10 JANUS will not cover it. Rejection leaves the row rejected and sends nothing back, because nothing was taken. Read the status on the page you submitted from. The chain does not owe you a seat because you filled in a form. Keep the ticket id the page returns. A second submit is a second row, and the desk decides rows one at a time from pending.",
    "kind": "marketing"
  },
  {
    "id": "m29",
    "title": "Eight new seats in a cycle",
    "text": "An epoch is eight slots, about eighty seconds on this testnet. In that window the chain will accept at most eight new validators. The limit is there so a rush of applications cannot rewrite the set between one cup of coffee and the next. Entry is still 40,000 JANUS of effective balance each. The cap on count does not discount the bond. The short epoch is so one operator can watch a full cycle. It is a testnet choice. It is not a published promise that a later network would keep an eighty-second cycle. Watching the cycle is the validators page on the explorer, not a guess from a social post. Pending applications may pile up faster than eight per epoch. The desk can say yes to more rows than the beacon will seat in that cycle.",
    "kind": "marketing"
  },
  {
    "id": "m30",
    "title": "Ejection is half the entry",
    "text": "Entry is 40,000 JANUS. Ejection is 20,000. The gap is the room between joining and being removed. A validator can lose effective balance and still have a seat, until the line at 20,000. Below that, the seat does not continue out of politeness. Nothing on the marketing site moves that line. It is a rule of the testnet the explorer is showing. Approving an application does not insure the bond, and the faucet does not top it up. If you are writing about becoming a validator, write both numbers. The entry without the ejection is an incomplete description. A missed slot is not the ejection. Ejection is the balance line. Mixing the two will start a rumor the explorer cannot show.",
    "kind": "marketing"
  },
  {
    "id": "m31",
    "title": "The spending seed is 51 bytes",
    "text": "A spending account starts from a 51-byte seed. The wallet can show that as 0x plus 102 hexadecimal characters, or as 36 words. Either form is the whole secret. A screenshot of the first line is not a backup. The passphrase you type, if you set one, is a second thing you must remember, and the chain cannot email it back. The next nonce comes from the chain. Signing a second transfer does not burn the key and does not walk through a one-time leaf. You can spend again. That seed is still only the spending key. Proposing a block wants the other ML-DSA-87 key, the one that does not live in the browser. Write the words in order, or save the hex form once. Saving both is one secret written twice, and saving the first line is not a backup at all.",
    "kind": "marketing"
  },
  {
    "id": "m32",
    "title": "Do not paste the phrase to prove it",
    "text": "A working wallet is proved by an address and a balance, not by showing the phrase. The explorer will show a JAN address of 43 characters once the account exists. That is the public half. The 36 words are the private half, and a stranger who asks to see them so they can confirm the testnet is asking for the coins. The same rule applies to a keystore password and to the validator signer. An operator checking the machine needs a block height, which the explorer already prints. They do not need your seed in a message. If you already pasted one, treat that account as finished and move the test coins somewhere else, understanding they were never real value.",
    "kind": "marketing"
  },
  {
    "id": "m33",
    "title": "What deflationary means here",
    "text": "People hear deflationary and picture a balance that shrinks every day. That is not this rule. Janus burns the base fee only while counted supply is above 500,000,000 JANUS. At or below that floor, the same amount returns to the sender. Coins you hold and never spend are not taxed by the protocol for existing. The tip is separate. It goes to the proposer and stays in circulation. New coins arrive only with an included ergon, 20 JANUS in the current split, until the cap of 1,000,000,000. While those rewards are still being paid, new coins usually outrun the burn. The word describes the fee rule, not a promise that the supply only falls. Quote the floor of 500,000,000 beside the word. Without the floor, deflationary gets heard as a tax on holding, which is the opposite of the rule.",
    "kind": "marketing"
  },
  {
    "id": "m34",
    "title": "Twenty coins, two recipients",
    "text": "An included ergon mints 20 JANUS in the first four years, and not as a single payment. Seventeen go to the payout address inside the work. Three go to the validator who put the answer in the block. The block that includes nothing from the search mints zero, even if the validator did the proposing job correctly. The 3 is not a share of your stake, and the 17 is not interest. Both are new coins, and both stop being new once the cap of 1,000,000,000 is reached. Work past the cap can still be a valid answer. It just does not increase the supply. The Ergon page is the place to try the search. The block page is the place to see whether an answer was included.",
    "kind": "marketing"
  },
  {
    "id": "m35",
    "title": "Difficulty is a starting line",
    "text": "The ergon search begins at a difficulty of 262,144. That number is the size of the haystack at the opening, not a trophy and not a hash-rate leaderboard. The work commits to chain 36530, the slot, the parent block, the payout address, and a nonce, and it is tagged with the six bytes JANUS1. The genesis text of the work is janus-work-v1. Because the parent is inside the hash, an answer is about that place in the chain. A lucky nonce from a different parent is a different puzzle. The finder does not need to be a validator. The validator does not need to have done the search. The block is where the two meet. Read the current difficulty when you start a round. A client that freezes 262,144 will one day find hashes the node no longer considers enough.",
    "kind": "marketing"
  },
  {
    "id": "m36",
    "title": "A first visit, in order",
    "text": "Start at testnet.januschain.xyz and read one block all the way through, including who proposed it and which transfers it holds. Then open Validators and look at the two genesis seats, each bonded at the entry size. Then open Holders and find an address with a balance, just to see the JAN prefix in a real row. Only after that, open the wallet and create a spending account. Claim 10 JANUS from the faucet to it. Send a small transfer to a second address you also created, and look at the 0.000021 JANUS base fee on the receipt. Leave Apply and the ergon until the simple payment makes sense. A bond of 40,000 is a different decision from a test transfer.",
    "kind": "marketing"
  },
  {
    "id": "m37",
    "title": "The site and the explorer do different jobs",
    "text": "januschain.xyz explains the rules: the name, the signatures, the stake, the coin, and the machine. testnet.januschain.xyz shows the chain those rules are running. The explanation can be a day behind a parameter. The explorer cannot, because it is reading the node. Use the site when you want to know why a missed slot stays empty, or why the burn waits for the supply to clear 500,000,000. Use the explorer when you want the latest block, a balance, or a faucet claim. Bookmark both. Quoting one as if it were the other is how a description gets mistaken for a balance. The manual can be a day behind a sentence. The explorer cannot be a day behind a balance, because it is the balance.",
    "kind": "marketing"
  },
  {
    "id": "m38",
    "title": "There is no store listing to install",
    "text": "Janus does not have a Chrome Web Store extension you can add, and the Android store page is not published. The wallet that exists is the page on the explorer. It runs in the browser you already have. It creates a JAN spending account. It does not replace the validator signer, and it does not hold that key. If a download page uses the name and asks for a seed you already created, assume it is not this project. The real wallet shows you the phrase once, at creation, on testnet.januschain.xyz. The absence of a store listing is a fact about today, not a teaser for a date. The wallet URL is the explorer's wallet path on testnet.januschain.xyz. Any other install file that asks for a phrase is not this project.",
    "kind": "marketing"
  },
  {
    "id": "m39",
    "title": "Audits are not a footnote you skip",
    "text": "The client has not been audited. That sentence stays in front of any feature. ML-DSA-87 can be the right signature and the surrounding software can still be wrong. A public explorer can show real blocks from a testnet and still not be something to trust with savings. The honest description is allowed to be attractive and unfinished at the same time. Chain 36530 is live to read. The coins are for experiments. The two validators are stake on one machine. No model holds their keys. Anyone selling certainty about the code is ahead of the work. Large signatures do not substitute for a review of the client around them. The byte counts and the unfinished audit are both part of an honest post.",
    "kind": "marketing"
  },
  {
    "id": "m40",
    "title": "Optional privacy is not the whole chain",
    "text": "You can use Janus without touching the private path. Blocks, transfers, holders, and validators are public on the explorer, and that is the ordinary way the testnet works. The private path is optional, it was designed in from the start, and the package that holds it is janusprivacy. Choosing it does not change the slot time, the 40,000 JANUS entry, or the 17-and-3 ergon split. Privacy is about what a particular payload reveals. It is not a second consensus. Describe it as optional. Describe the explorer as the default view. Those two sentences can both be true. janusprivacy is the package name to spell in full. A near miss will be quoted back as a second product the chain does not have.",
    "kind": "marketing"
  },
  {
    "id": "m41",
    "title": "Who the faucet will refuse",
    "text": "The faucet pays a spending address. It pays 10 JANUS, once per address each 24 hours, and it stops after 50 claims in a UTC day even if you have a fresh address. It rejects a request that is trying to fund a validator. The bond is 40,000 JANUS of effective balance, and a drip is not a bond. A refused claim is not a broken page. It is the policy. The balance the faucet itself still holds is shown with the form, so you can see whether the pot is empty before you blame the button. Test coins only. A person offering to sell you a claim is not part of the faucet. Look at the pot before you retry. An empty faucet, a full UTC day, and an address already paid are three different sentences and three different waits.",
    "kind": "marketing"
  },
  {
    "id": "m42",
    "title": "The tip and the base fee are not the same coin",
    "text": "Every transfer can carry two ideas of a fee. The base fee follows the protocol. At the start it is 1 gwei, and a plain transfer comes to 0.000021 JANUS. That part burns only when supply is above the 500,000,000 floor. Otherwise it returns to you. The tip is what you add for the proposer, and the proposer keeps it. A block with a high tip and a returned base fee is behaving. It is not a bug in the burn. The burn is conditional on purpose, so the chain does not eat its own genesis trying to look deflationary before any ergon has been mined. Read both lines on a receipt before you describe what the fee did. A proposer dashboard should chart tips, not base fees. The base fee is the part the proposer is not paid, whether it burns or returns.",
    "kind": "marketing"
  },
  {
    "id": "m43",
    "title": "Search is the front door",
    "text": "The explorer's search box takes a block number, a transaction hash, or a JAN address. It is the fastest way to check a claim someone made in a chat. Ask for the hash, paste it, and read the page. A story about a payment without a hash is just a story. The address form matters. JAN and forty hex characters is the display. A 0x string of a different length, or a prefix from another project, will not resolve to a Janus account. The chain is willing to be searched. It is not willing to pretend other address styles are native. Public pages do not require the operator wallet. That wallet is only for the unlisted desk. A block number, a hash, and a JAN address are different objects that happen to fit in one box. The lookup decides which, and a wrong-length address should miss loudly.",
    "kind": "marketing"
  },
  {
    "id": "m44",
    "title": "Two validators are the whole set today",
    "text": "Genesis started with two validators. Both are stake. Both sit on the operator's machine. Each locked 40,000 JANUS. The explorer's Validators page is the list that updates, and today that list is still that pair unless an application has been approved and then actually bonded, which approval alone does not do. Two is enough to see a slot pass, a miss stay empty, and an epoch of eight slots complete. It is not a picture of a worldwide set. Posts that talk about hundreds of Janus validators are talking about a future that is not on the page. No model is one of the two. Active count and pending count are different numbers. Approval fills the second. Only a real bond changes the first.",
    "kind": "marketing"
  },
  {
    "id": "m45",
    "title": "A block is about ten seconds",
    "text": "A slot on this testnet is about ten seconds. That is the rhythm of the chain, not a service-level agreement and not a measured average you should trade on. Eight of them make an epoch. In a quiet minute you can watch several proposals, or several empty numbers, depending on whether the signer is awake. The explorer is the right clock. A social post that says the chain produces a block every ten seconds is almost right, and wrong when a slot is missed, because a missed slot is not a block. Use the page. Refresh it. The row is the fact. A twelve-second gap is not a fault, and a missed slot makes a larger gap on purpose. Page a human when the head stops, not when a single number is absent.",
    "kind": "marketing"
  },
  {
    "id": "m46",
    "title": "What the homepage is claiming",
    "text": "The front of januschain.xyz says Janus is a deflationary proof-of-work and proof-of-stake layer-1 chain, with optional privacy built from the start. Each of those words has a narrow meaning on this testnet. Proof of stake assigns the block. Proof of work is the ergon, paid only when included. Deflationary is the base fee above 500,000,000 JANUS. Privacy is optional, under the name janusprivacy. The sentence is not a claim that a model is signing, that an audit is done, or that the coins are money. The next paragraph on the site keeps those limits. If you quote the hero line, quote the limits with it. The last word on that hero line is about optional privacy. It is not a claim that the network is hidden, and the explorer is the proof that it is not.",
    "kind": "marketing"
  },
  {
    "id": "m47",
    "title": "Leaving a little for the fee",
    "text": "A wallet that holds exactly the amount you want to send cannot send it. The fee has to come from somewhere. At the starting base fee a plain transfer is 0.000021 JANUS, and until supply is above the floor that part returns, but the transaction still has to be valid when it is submitted. The faucet's 10 JANUS is sized so a new address can pay and still have a balance left to look at. Validator entry is a different scale. Do not plan to assemble 40,000 JANUS out of faucet claims. Fifty claims a day, network-wide, at 10 each, is the whole daily pot, and a single address only gets one. Keep the test small enough that a mistake is a lesson. Fifty claims a day across the whole faucet is 500 JANUS at ten each. That ceiling is why a bond cannot be assembled out of patience.",
    "kind": "marketing"
  },
  {
    "id": "m48",
    "title": "The operator desk is not a public page",
    "text": "The explorer has a desk for one wallet. It is not in the navigation. From it, that wallet can close the public testnet pages, leave a short message, and approve or reject validator applications. Closing the pages does not stop the node from having a state. It stops the public HTML from offering the chain, and it stops the writes: faucet, apply, ergon, and sending a transaction. Reads of the rules on this website are a different host. The desk for links and for draft posts lives on the site, locked to the same wallet, and it does not move coins either. Neither desk wants your spending seed. They want a signature from the operator address. The same address opens the site desk, where the drafts and the empty link fields live. Neither door accepts the JAN spending phrase.",
    "kind": "marketing"
  },
  {
    "id": "m49",
    "title": "Closing the testnet is a switch",
    "text": "There are days when a public faucet and a public apply form should not be up. The operator can close the explorer's pages and write a message of at most 280 characters under the mark. While that switch is on, visitors see that the testnet is closed. The desk itself stays open, so the same person can open it again. A closed testnet is not a deleted chain. Blocks already written stay written. The message is a sign on the door, escaped as text, not a place to paste markup. If you arrive and see the closed screen, the sign is the status. There is no side door in the menu. Reads can stay available to a monitor while the HTML shows the sign. Writes have to stop, or the sign is only a picture.",
    "kind": "marketing"
  },
  {
    "id": "m50",
    "title": "Approval and coins are different verbs",
    "text": "An application row has an identity, an address, a runner, a note, a public key, and a status. Pending means nobody has decided. Approved means the operator said yes. Rejected means the operator said no. None of those words mean paid. The 40,000 JANUS effective balance is a chain rule about becoming a validator. The desk does not custody that bond and does not refund it, because it never held it. A truncated public key on the desk is enough to tell rows apart. It is not the secret, and it is not a full key you should reuse as a backup. Decide from the row. Send coins, if you ever do, from a wallet, on purpose, as a separate act. The truncated key on the desk is for telling rows apart. It is not a full validator key, and it is not something to paste into a genesis file.",
    "kind": "marketing"
  },
  {
    "id": "m51",
    "title": "A hash is the receipt that matters",
    "text": "When you tell someone a Janus payment happened, give them the transaction hash and let them open it on testnet.januschain.xyz. The page shows the sender, the recipient, the amount in JANUS, and whether the receipt succeeded. A screenshot of a wallet balance is weaker, because a balance can be edited in a picture and a hash on this explorer is read from the node. The address in that story should start with JAN. If it does not, it is not the display this chain uses, and the listener should stop and look again. Testnet receipts prove a test payment. They do not prove wealth. Succeeded on that page, inside a block number, is the statement. A wallet animation is not, and a testnet receipt is still not wealth.",
    "kind": "marketing"
  },
  {
    "id": "m52",
    "title": "Eighteen zeros under the unit",
    "text": "One JANUS is 1 followed by 18 zeros in the ledger. A balance the explorer shows as 1.5 is the integer 1500000000000000000 stored. If a script prints that integer, it is not an error and it is not a fortune. It is the base unit, the way 1.5 dollars is 150 cents, only with more places. The faucet's 10 JANUS and the transfer fee of 0.000021 JANUS are the same kind of number. The fee looks small because 1 gwei across a plain transfer really is that small. The bond of 40,000 is the same unit again, which is why the faucet cannot sneak up on it. Divide by 10 to the 18 before you compare a raw node value with the explorer. Parse human amounts with integers. A float on the way to 10 to the 18 will sign a nearby value and the explorer will show you the mistake exactly.",
    "kind": "marketing"
  },
  {
    "id": "m53",
    "title": "The prefix is not part of the account",
    "text": "JAN is three characters of display. The account underneath is 20 bytes. Stripping the letters does not produce a different account, and adding them does not shrink the space. What the letters do is stop a person from pasting the value into a tool that expects a different family of addresses and thinking it worked. Software written for this chain should print the JAN form. Software written for another chain should refuse it. The explorer's own wallet speaks JAN. A browser extension built for a different coin will not become a Janus wallet because the hex looks familiar. Forty hex characters after the prefix. Count them if a payment matters. Normalize hex case before you use an address as a key. Upper and lower are the same twenty bytes, and two dictionary entries would be a bug.",
    "kind": "marketing"
  },
  {
    "id": "m54",
    "title": "Work is tied to one parent",
    "text": "An ergon answer is a Keccak-256 hash that covers five things: chain id 36530, the slot, the parent block, the payout address, and a nonce. Change any one of them and the hash is about a different puzzle. That is why a finder cannot precompute a stack of answers over the weekend and pour them into later blocks. The parent will have moved. The tag on the work is the six-byte string JANUS1. The text the work commits to at genesis is janus-work-v1. One answer fits in a block. A second answer in the same block is not a second payday. The validator who includes it earns 3 JANUS. The payout address earns 17. The puzzle itself earns nothing if it is left out.",
    "kind": "marketing"
  },
  {
    "id": "m55",
    "title": "Empty work, empty mint",
    "text": "A block without an ergon is a normal block. The validator may still propose it, transactions may still sit in it, and the base fee and the tip still follow their rules. What does not happen is a mint. No finder is paid 17, and the validator is not paid the extra 3, because those numbers are for included work and only for included work. This is the part to say clearly when someone calls Janus a proof-of-work chain and stops. The work is optional per block. The right to write the block is stake. Both are real. Neither replaces the other. An empty answer is not a failed block. It is a block that chose not to mint. Tips can still move on that block. The absence of a mint is not the absence of fees, and a chart should not collapse the two.",
    "kind": "marketing"
  },
  {
    "id": "m56",
    "title": "The cap is a hard stop",
    "text": "One billion JANUS is the ceiling. Genesis accounts for the first 500,000,000. Included erga may account for up to 500,000,000 more. When the ceiling is reached, a valid answer can still be found and still be included, and it still does not create coins. The protocol would rather drop the mint than break the cap. There is no vote on the explorer to raise it, and there is no admin button that mints past it. The operator desk can close the website. It cannot edit the supply rule. Write the cap as 1,000,000,000 JANUS when you write it. Round numbers in a thread become different protocols by Thursday. Included work past the ceiling can still be valid as an answer. It simply does not increase supply, which is the rule beating the prize.",
    "kind": "marketing"
  },
  {
    "id": "m57",
    "title": "The floor under the burn",
    "text": "Five hundred million JANUS is both the genesis supply and the line the burn cares about. Above it, the base fee is destroyed. At it, or below it, the base fee returns to the sender. The line exists so the chain does not burn the original supply in the name of a slogan before the ergon has added anything. The tip never uses that line. Proposers are paid their tip either way. Holders are not charged for holding either way. If you are explaining deflationary in one sentence, use the line. Deflationary here means the base fee can burn minted coins above 500,000,000 JANUS, and only then. At exactly 500,000,000 the base fee returns. The burn begins on the next coin above that line, not on the line itself.",
    "kind": "marketing"
  },
  {
    "id": "m58",
    "title": "FIPS 204, in ordinary words",
    "text": "ML-DSA-87 is a signature scheme. 87 names the parameter set, the largest one in the standard NIST published as FIPS 204. Janus uses it twice: once for the validator who proposes, once for the account that spends. The two uses do not share a key. A validator public key is 2,592 bytes. A validator signature is 4,627 bytes. A spending seed is 51 bytes, which the wallet can turn into 36 words. The seed is small. The signature is large. Both facts come from the standard, not from a branding choice. There is no setting in the wallet to fall back to a shorter classical signature. The absence is the design. A library that defaults to a smaller parameter set will not produce a Janus validator key. Check for 2,592 bytes before you submit the application.",
    "kind": "marketing"
  },
  {
    "id": "m59",
    "title": "The fork the software expects",
    "text": "Clients that follow this testnet are on fork 0x10000038. The value is how software recognizes the rule set, the way chain id 36530 recognizes the network. You do not type it to use the explorer. You would care about it if you were bringing up a client and the client disagreed with the machine that is already running. A block explorer does not ask visitors for the fork. It asks the local node, and the node is already on the fork the genesis used. If your own build is on a different fork, you are not on this testnet, even if the coin name in your config looks right. The public check remains the explorer, not a screenshot of a config file. Chain id and fork id answer different questions. Log both when a local client refuses a head that the explorer is happy to show.",
    "kind": "marketing"
  },
  {
    "id": "m60",
    "title": "What a visitor should refuse",
    "text": "Refuse any Janus site that asks for the 36 words. Refuse a faucet that asks you to send coins somewhere else first. Refuse a validator application that wants a private key instead of a public key. Refuse a claim that a model is already signing, that an audit is complete, or that an app store listing exists. Refuse RPC instructions that open 8545 to the internet. The real faucet pays 10 JANUS outward and does not invoice you. The real apply form stores a pending row. The real wallet creates the phrase on testnet.januschain.xyz and then lets you leave with it. The testnet is interesting enough without the counterfeit version. The real apply form wants a public key. A form that wants a seed is the counterfeit, even if the colors match.",
    "kind": "marketing"
  },
  {
    "id": "m61",
    "title": "Balances you can check yourself",
    "text": "After a faucet claim, open the address on the explorer rather than trusting the button's own toast. The Holders list, or the address page, should show the 10 JANUS, minus anything you already sent. After a transfer, open the transaction and read the receipt. Succeeded means the ledger took it. A spinning button does not. The same habit works for the ergon. A found answer is not 17 JANUS until a block includes it and the payout address shows the credit. The including validator's extra 3 is a separate line, not a share of yours. Public pages make the habit cheap. Use them. Seventeen JANUS on the payout address, in the block that included the work, is a find. A nonce in a terminal is only a candidate.",
    "kind": "marketing"
  },
  {
    "id": "m62",
    "title": "The clock and the gap",
    "text": "Eight slots make an epoch, and a slot is about ten seconds, so an epoch on this testnet is about eighty seconds. The short cycle is deliberate. One operator can watch a full round without leaving the validators page. A missed slot inside that round stays a hole. The epoch does not stretch to wait for the late signer. At most eight new validators may enter during that epoch, which on this clock is a tight gate. Entry at 40,000 JANUS still applies to each of them. The count limit and the bond limit are both on. A longer epoch may be right for a different deployment. This page is not that deployment. The explorer is this one. Admissions are capped at eight in that eighty-second epoch. The clock being short is why the cap is tight, and both numbers belong in the same explanation.",
    "kind": "marketing"
  },
  {
    "id": "m63",
    "title": "Privacy does not hide the validator set",
    "text": "Even if a particular payload uses janusprivacy, the fact that a validator proposed a block stays a public fact. The explorer lists proposers. Stake is a public bond of JANUS. Optional privacy is not a fog over who is allowed to write. It is a choice about a message, not a rewrite of the consensus. The two genesis validators can be read by anyone. Their keys cannot. Public identity of a seat and secrecy of the signer are different things, and the chain wants the first without giving away the second. Do not advertise Janus as invisible stake. The stake is how the turn is assigned, and the assignment is readable. You can name the two genesis seats from the public page. You cannot export their keys from that page, and a post should not imply otherwise.",
    "kind": "marketing"
  },
  {
    "id": "m64",
    "title": "A note on the October record",
    "text": "On 19 October 2026 the machine that now runs this testnet had block 50 saved, which in hexadecimal is 0x32. That was a status call on that date. The chain has kept moving. Quoting block 50 as the current height is quoting a diary entry. The explorer is the current height, the current validator set, and the current balances. This website keeps the October figure only so nobody treats an old log as a live one. If you are writing a thread and you need a number, take it from the explorer the hour you post, and say that you did. Take the number you post from the explorer in the hour you post it. The October log is retired on purpose so it cannot be quoted as the head.",
    "kind": "marketing"
  },
  {
    "id": "m65",
    "title": "How to talk about the two faces",
    "text": "The lore is short on purpose. Janus keeps a gate. One direction is the chain already stored. The other direction is the block that has not been signed. A signature is the crossing. Stake decides who may ask for that crossing. The rest of the Roman story is not encoded in the client. You can tell that in a post without inventing a ritual, a supply burned on a holiday, or a second token for the second face. There is one coin, JANUS, symbol JAN. The art on the site is the two faces. The protocol is the paragraph above. They are allowed to sit next to each other. Stake decides who may propose the crossing. That is the whole protocol content of the metaphor, and it is enough.",
    "kind": "marketing"
  },
  {
    "id": "m66",
    "title": "Compiling is not deploying, and deploying is not auditing",
    "text": "The Contracts page will compile a source you paste. Deployment happens from the wallet, with the spending key, onto chain 36530. A successful deploy means the testnet accepted the bytes. It does not mean the bytes are safe, reviewed, or worth sending coins to. The client audit is not finished, and a contract audit is a further thing that has not been claimed here either. Read the address of what you deployed on the explorer, and keep the test coins inside addresses you created for the experiment. A verified-looking page is still a testnet page. Share the receipt address if you share anything. Share the compiler banner with nobody, because it will not exist for them.",
    "kind": "marketing"
  },
  {
    "id": "m67",
    "title": "The signer stays on the machine",
    "text": "The validator key does not live in the browser. It stays in a signer on the computer the operator runs. The spending key may live in the explorer wallet. Putting both in the same place would undo the split the protocol is built on. A person who compromises a laptop wallet should not, by that alone, be able to propose. The two genesis validators are that signer doing its job. You can see their proposals on the explorer. You cannot export them from the Wallet page, because they were never there. Treat any guide that says to paste the validator secret into the browser as a guide to a different, worse system. A laptop wallet that can spend and propose is a different design. Guides that build that design are not describing this testnet.",
    "kind": "marketing"
  },
  {
    "id": "m68",
    "title": "Test coins have a social problem",
    "text": "Because the faucet is public and the explorer is public, people will try to sell JANUS, wrap it, or quote a price. The project does not. There is no public sale in genesis, no listed market on this site, and no contract address published here for another chain. A number in a chat is not a listing. The operator desk on the website has a field for a Robinhood Chain contract address precisely so that, if one exists later, it is typed by the operator and not invented by a draft. Until that field is filled by hand, there is nothing to trade against. Do not put real value on this testnet. That includes not buying the test coins from a stranger. The contract field on the desk starts empty so a draft cannot invent a listing. Leave it empty until you have typed a real address yourself.",
    "kind": "marketing"
  },
  {
    "id": "m69",
    "title": "What the daily faucet limit protects",
    "text": "Fifty claims a day, at 10 JANUS each, is 500 JANUS leaving the faucet per UTC day if every claim succeeds. One address can take only one of those. The limit is what keeps a script from emptying the pot in a minute and what keeps the drip from being mistaken for a distribution. Entry at 40,000 would take eighty such claims even if one address were allowed to have them all, and it is not allowed. The pot itself was funded on the operator's machine. When it runs low, the page shows the balance. Waiting until tomorrow is the designed answer, not a second account farm as a right. The faucet is a tool for trying a transfer. Write it that way. One address, one claim, one day. A second browser does not create a second right if it is the same address, and a new address still shares the global fifty.",
    "kind": "marketing"
  },
  {
    "id": "m70",
    "title": "A quiet chain is still a chain",
    "text": "Some hours the explorer will show proposals and no transfers, or transfers and no ergon. That is allowed. Stake keeps the slots. Work mints only when it is found and included. A quiet block is not a stalled genesis. A stalled genesis is a machine whose clock ran past the start and never produced block one. This testnet already produces blocks. You do not fix a quiet hour by rerunning an operator script that throws blocks away. That tool exists for a chain that stayed at zero. It is the wrong tool for a chain you can read. If the pages load and the head moves, the testnet is live, even when your own address is idle. Empty of transfers is allowed. Empty of a moving head, on the node itself, is the case worth waking up for, and it is not fixed by deleting history.",
    "kind": "marketing"
  },
  {
    "id": "m71",
    "title": "Write the address in full",
    "text": "A JAN address is JAN plus 40 hex characters, 43 characters in all. Abbreviating it in a post is fine for a story and useless for a payment. The explorer search wants the whole string. So does the wallet. So does anyone trying to confirm they have the same account you think they have. Hex is case-insensitive in value and still worth copying rather than retyping. One wrong character is a different 20 bytes, or no account at all. The prefix will not save a typo in the tail. The operator address used for the desks is an ordinary 0x address of a browser wallet, not a JAN spending key. Do not mix those two forms up when you are writing instructions.",
    "kind": "marketing"
  },
  {
    "id": "m72",
    "title": "The desk wallet is not a JAN key",
    "text": "The operator signs in with a normal browser wallet at 0x4526505298CA44ffBC95DF617a72786C37E41d74. That is an Ethereum-style account used as a door key for two desks. It is not a Janus spending seed, it is not a validator key, and connecting it does not hold JANUS. The site desk asks that wallet to sign a short login sentence. The explorer desk asks it to sign a sentence the server wrote, with a one-time nonce. Anyone else's wallet gets a refusal. There is no password to fall back on, and there is no second operator address in the page. Keep that wallet for the door. Keep the JAN phrase for the testnet, somewhere else. Sign the sentence the explorer just issued, as text. Signing a hex copy of that sentence recovers a different door and the desk will refuse the right person.",
    "kind": "marketing"
  },
  {
    "id": "m73",
    "title": "Drafts stay drafts until you post them",
    "text": "The site desk holds a set of posts about Janus, some written for a general reader and some written for a technical reader. Copying one puts the title and the text on your clipboard. Marking one complete only remembers, in that browser, that you have used it. Nothing is posted to X by the button. Nothing is scheduled. The links beside the drafts, for X, Telegram, GitHub, Discord, YouTube, and a contract address, start empty. They save in the same browser when you type them. The site does not invent a handle to fill the gap. Use a draft as a draft. Read it once before it goes out, and cut it if the length is wrong for the moment. Marking a draft complete only clears it on this browser. It does not publish, and clearing the browser brings the draft back.",
    "kind": "marketing"
  },
  {
    "id": "m74",
    "title": "A transfer teaches the fee better than a diagram",
    "text": "Create two spending accounts in the explorer wallet. Fund the first with one faucet claim. Send a small amount of JANUS to the second. Open the transaction. You should see a base fee of 0.000021 JANUS at the starting 1 gwei, a tip if you set one, and a receipt. Then look at whether the base fee returned. If supply is still at the genesis floor, it should return to the sender. The tip should not. That single payment shows decimals, the JAN prefix, the fee split, and the burn rule more clearly than a table does. The table on the site is still the rule. The explorer is the evidence. Stop after a few of these. The faucet will not indulge a loop from the same address.",
    "kind": "marketing"
  },
  {
    "id": "m75",
    "title": "The chain id inside the work",
    "text": "A finder on the wrong network can burn a whole evening and produce an answer Janus will not pay. The hash covers chain id 36530. An answer that covered a different id is a valid hash of a different sentence. The Ergon page on this explorer builds the sentence for this chain. A script copied from somewhere else may not. The parent block and the slot are in there too, so even a correct chain id expires as the chain moves. Refresh the work, search again, and submit an answer that matches the head you can see. The payout address in the hash is where the 17 JANUS would go. Set it to an address you can actually spend from. A script copied from another network can hash all night and never be payable here. The explorer's ergon page builds the preimage for 36530 so you do not have to.",
    "kind": "marketing"
  },
  {
    "id": "m76",
    "title": "Inclusion is the validator's choice of one answer",
    "text": "The protocol allows one ergon in a block, not a bundle. If several finders are searching, the validator includes at most one. The others keep searching against the new parent. There is no queue page that promises your nonce will be the next one picked, and there is no fee you pay the validator inside the protocol to jump a line. The 3 JANUS is the inclusion payment from the mint, not a bid you attached. That makes the ergon a race tied to a slot, not an auction. Stake already decided who may choose. Work decides whether there is anything worth choosing. Watch the block, not a pending-answer counter that this testnet does not publish. There is no bid inside the protocol to jump that choice. The three JANUS is the mint for including, not a tip the finder attached.",
    "kind": "marketing"
  },
  {
    "id": "m77",
    "title": "What holders are not",
    "text": "A holder on this testnet is an address with a balance. The setup account is a holder. The faucet is a holder. A brand-new wallet after one claim is a holder. The page does not rank them by reputation, identity, or how early they arrived. Early, on a chain that started with two validators and one setup account, is not a community role. Use the page to audit a story. Someone says they received 17 JANUS from work. Find the address. See if the balance moved by 17, and find the block that included the answer. The page is a mirror. It is a poor place to look for people to trust. Find the address, find the block, and match the amount. That is the audit. A large row with no story is not a person to follow.",
    "kind": "marketing"
  },
  {
    "id": "m78",
    "title": "Say testnet every time you say live",
    "text": "The testnet is live. That sentence is true, and it is easy to abuse. Live means blocks are being written and the explorer will show them. It does not mean the coin is money, the audit is done, the node welcomes peers, or a mobile store carries a wallet. The Android page is not published. A model is not signing. RPC is not a public endpoint. The careful post says both halves. You can open testnet.januschain.xyz and read the head. You should not move savings onto what you read there. Half of that paragraph, posted alone, is how a testnet gets misquoted. Live, on this project, means the head moves on the explorer. It does not mean peers, a public socket, or a finished review.",
    "kind": "marketing"
  },
  {
    "id": "m79",
    "title": "The setup account is not a faucet",
    "text": "Most of the genesis supply, 499,920,000 JANUS, sits in the setup account. The other 80,000 is the two validator bonds. People see the large number on Holders and assume it pays claims. It does not. The faucet is a separate balance, filled on purpose, and it pays 10 JANUS under a daily cap. The setup account is the operator's test inventory on that machine. Asking in public to be sent a slice of genesis is asking the wrong account for the wrong reason. There is no grant program encoded in the supply. The number matters because it is the floor the burn rule uses, once you add the bonds and call it 500,000,000. It is not a prize pool. The faucet has its own address and its own balance, filled by a deliberate transfer. Attribute claims to that address or the ledger will not reconcile.",
    "kind": "marketing"
  },
  {
    "id": "m80",
    "title": "A good post names one mechanism",
    "text": "Janus is easier to mis-explain in a list of adjectives than in a single mechanism. Pick one. The missed slot stays empty. The base fee returns below the floor. The two keys are both ML-DSA-87 and are not the same key. The ergon pays 17 and 3 only when included. The faucet is 10 JANUS and not the bond. Any one of those, with the chain id and the explorer link, is a complete post. A paragraph that tries to say all of them at once becomes a brochure, and brochures are where the limits get dropped. The limits are the part a reader needs. One mechanism, stated with its number, is enough for one draft. Chain 36530 and the explorer link can ride along with the one mechanism. A second mechanism belongs in a second draft, where it will not crowd the limit out.",
    "kind": "marketing"
  },
  {
    "id": "m81",
    "title": "Where a new reader should start",
    "text": "Send a new reader to three places, in this order. The homepage, for what the chain is and what it refuses to be. The protocol page, for slots, keys, and the size of a signature. The explorer, for proof that the description is running. Lore is for the name. The token page is for supply, decimals, and the burn. Validators is for the bond and the signer. Do not send them to a contract address, a Telegram, or an X handle unless you have typed that destination yourself. The drafts do not contain those links because the project is not going to invent them. A reader who has seen a block, a JAN address, and the 40,000 entry has the shape of the system.",
    "kind": "marketing"
  },
  {
    "id": "m82",
    "title": "The art is not the protocol",
    "text": "The site and the explorer carry pictures: a gate, a coin with two faces, a machine, a network. They are there so the pages are recognizably Janus. They do not encode a parameter. Nothing in the art changes the slot time, the signature size, or the cap. If a caption and a table disagree, the table is the rule and the explorer is the live value. Enjoy the two faces as a way to remember which project you are looking at. Remember the protocol as numbers you can check: 36530, 40,000, 20,000, 17, 3, 500,000,000, 1,000,000,000, 2,592 bytes, 4,627 bytes. Pictures get shared. Numbers keep the thread honest. Share the picture if you want the two faces recognized. Put 36530, 40,000, and ML-DSA-87 in the words, or the picture will be asked to carry a specification.",
    "kind": "marketing"
  },
  {
    "id": "m83",
    "title": "A validator miss is not a slash story",
    "text": "This testnet's visible consequence for a missed slot is the empty slot. The turn is not reassigned, and the block is not made up later to fill the gap. Do not import a slash narrative from some other chain and attach it to Janus in a post. Ejection is a balance line at 20,000 JANUS of effective balance, not a mood the explorer is in. What you can say is simpler. Show up for your slot or the slot stays empty. Keep the effective balance at the entry you claimed, or the seat ends at the ejection line. Include an ergon or mint nothing extra. Those are the consequences written down. Add no others for color. Show the gap on the block list if you need evidence. A missing number is the whole public consequence this testnet is willing to show.",
    "kind": "marketing"
  },
  {
    "id": "m84",
    "title": "The browser wallet creates, it does not import the signer",
    "text": "On the Wallet page you create a spending account. The page can show the 36 words and the address that spends. It is not an import box for the genesis validator, and it should not be used as one. The validator public key is thousands of bytes. The spending seed is 51 bytes. They look nothing alike if you actually see them, which is a mercy. Create the account, store the phrase, claim 10 JANUS, and send a test transfer. That is the whole intended tour. A passphrase you add is yours to remember. The chain has no recovery email. When you are done for the day, the phrase stays offline and the tab can close. A validator public key is thousands of bytes. If a paste into the wallet looks short and familiar, it is the spending seed, and it still cannot propose.",
    "kind": "marketing"
  },
  {
    "id": "m85",
    "title": "Public read, private socket",
    "text": "Janus publishes the chain and withholds the socket. Anyone can read blocks, transactions, holders, and validators at testnet.januschain.xyz. Nobody on the public internet is invited to dial 127.0.0.1:8545, because that address is not their computer. The explorer process reads the node from the same machine and serves the pages. This is a normal shape for a young testnet run by one operator. It becomes a lie only if the posts start saying the network is a mesh of peers. It is not. It is one machine, readable by many people. Say it that way and the architecture stays something a reader can picture. Many readers, one machine. That sentence is the architecture, and it stays true until a peer port is opened on purpose, which this deployment does not do.",
    "kind": "marketing"
  },
  {
    "id": "m86",
    "title": "Three JANUS for including, not for existing",
    "text": "A validator does not earn the ergon's 3 JANUS by holding the seat. The 3 is paid when that validator's block includes an answer. A quiet block pays the validator nothing from the mint. Stake assigned the pen. Work brought the sentence worth paying for. Forgetting either half produces a wrong incentive story, the kind where people think proposing itself prints coins. The finder's 17 is equally conditional. A hash that never gets into a block never becomes a balance. There is no consolation mint for a near miss. The block page tells you which of those things happened. The slogan does not. A quiet block pays the proposer only their tips, which may be zero. The mint is not a salary for holding the seat.",
    "kind": "marketing"
  },
  {
    "id": "m87",
    "title": "What 1 gwei is doing here",
    "text": "The starting base fee is 1 gwei. On a chain with 18 decimals, a plain transfer at that fee is 0.000021 JANUS. The point of starting there is that fees are visible and cheap during the test, not that 1 gwei is a brand. The burn rule can later destroy that fee, but only above the supply floor. Below the floor you see the fee and then you see it returned. A reader who has used other chains will recognize gwei and then must be told the rest, because the return rule is the part they will not guess. The tip, if any, is the part the proposer actually keeps. Quote the 0.000021 with the 1 gwei, or the unit will get lost in the thread. Say 0.000021 JANUS in the same sentence as 1 gwei, for a plain transfer. A contract will use more gas and the fee will not match that example.",
    "kind": "marketing"
  },
  {
    "id": "m88",
    "title": "The testnet has a front and a back",
    "text": "The front is the explorer: blocks, validators, holders, faucet, apply, wallet, contracts, ergon. The back is one computer running the execution client, the beacon, and the validator signer. The site you are reading is a third thing, the manual, and it is careful not to pretend it is either of the others. You can verify the front with a browser. You cannot verify the back without being the operator, and you do not need to. A moving head on the explorer is the public evidence that the back is alive. When you write, point at the front. Describe the back as one machine. Leave the manual for the rules. A moving head is the evidence the back is alive. You do not need the operator's login to see it, and you should not ask anyone for a seed to confirm it.",
    "kind": "marketing"
  },
  {
    "id": "m89",
    "title": "No classical signature in the back pocket",
    "text": "Some chains ship a new signature and keep the old one so nothing breaks. Janus does not. Spending and proposing both use ML-DSA-87, and a classical signature is not accepted as a stand-in. The cost is size. A validator signature is 4,627 bytes and the public key is 2,592. Transfers are heavier than the ones people are used to. The reason is the problem those shorter signatures depend on, which a large quantum computer is expected to break, including for old transactions. There is no date in the client when the old math switches off, because it was not switched on. Write that as a choice, with the byte counts, not as a slogan about the future.",
    "kind": "marketing"
  },
  {
    "id": "m90",
    "title": "A claim of finality needs a block, not a mood",
    "text": "On this testnet a slot is about ten seconds and a missed one stays empty, so the chain's idea of moving forward is visible: a new block appears, or a number is skipped. Do not tell readers their transfer is final because a button animates. Tell them to open the transaction on the explorer and read the receipt. Succeeded, in a block, with a block number, is the statement. The same standard applies to an ergon payment and to a faucet claim. If it is not on the address page, it has not happened yet. Pending, in a wallet, is a wish. The explorer is deliberately plain about this. The posts should be too. Pending is a wish. Included, with a receipt, is the payment. Use those words and the explorer can back you up.",
    "kind": "marketing"
  },
  {
    "id": "m91",
    "title": "Teach the bond before the glory",
    "text": "The romantic version of a validator is someone who writes blocks. The operational version is someone who posts 40,000 JANUS of effective balance, stays above 20,000, runs a signer that is not their spending key, and shows up every slot they are given. Miss the slot and it stays empty. There is no audience award for the empty one. The Apply page can start the conversation. It cannot finish it. Approval is a status. The bond is a transfer the applicant still has to make, and the signer is software the applicant still has to run. Posts that skip straight to proposing are how people arrive underfunded and confused. Forty thousand to enter, twenty thousand to be removed, a separate key, and an empty slot if you miss. That is the job, before anyone mentions a reward.",
    "kind": "marketing"
  },
  {
    "id": "m92",
    "title": "The homepage table is the rules, not the head",
    "text": "The values table on januschain.xyz is the record of how this testnet is set: chain 36530, the coin, the timings, the keys. It is not a live feed, and the page says so. The live feed is the explorer. Both can be true without one embarrassing the other. A rule does not have to flicker to be accurate. A block height does. When you quote a rule, the site is a fair source. When you quote a height, a balance, or a validator count beyond the two genesis seats, look at the explorer the same day. Readers can tell when a project confuses its brochure with its ledger. Do not. Quote the site for a rule and the explorer for a number that moves. Readers notice when a project confuses the two, and they should.",
    "kind": "marketing"
  },
  {
    "id": "m93",
    "title": "Why the epoch admits only eight",
    "text": "A testnet that lets a thousand validators join in one eighty-second epoch is a testnet that can be knocked over by a script. Janus allows eight new validators per epoch. Combined with a 40,000 JANUS entry, joining is both expensive in test coins and slow in count. That is the point while one operator is watching the set. Eight is not a target for the population. It is a speed limit on change. The set can still grow, epoch after epoch, if the bonds are real and the applications are approved and then funded. It cannot grow in a single burst. The explorer shows the set you actually have, which is the number that belongs in a post. Eight is a speed limit on change, not a population target. The set you should mention is the set the explorer shows, which starts at the genesis pair.",
    "kind": "marketing"
  },
  {
    "id": "m94",
    "title": "A payout address is a choice you hash",
    "text": "The ergon does not pay the finder to whatever wallet happens to be open. The payout address is one of the fields inside the hash. Change it after you find the nonce and the answer no longer matches. Choose a JAN address you control before you start the search, and leave it alone until the block includes the work or the parent moves and you start over. Seventeen JANUS to an address you cannot spend is a very thorough way to lose a find. The protocol will still pay it. The protocol does not check that you kept the phrase. Write the address down next to the nonce if you are scripting. Then check the address page after inclusion. Change the address after the hash and you have a different puzzle, not a corrected paycheck. Pick a JAN address you can spend, and leave it in the preimage.",
    "kind": "marketing"
  },
  {
    "id": "m95",
    "title": "The message on a closed door",
    "text": "When the operator closes the public explorer, visitors get a plain screen and, if one was set, a short message. The message is text, capped at 280 characters, and shown as text. It is the right place for a sentence such as a time to come back. It is the wrong place for a link that asks anyone to connect a seed. The admin page keeps working so the door can be opened again. Assets keep loading so the closed page itself can draw. Writes do not. A faucet claim during a closure fails with the closed error, which is what you want if you closed it because the faucet was being emptied. Reopening is the same desk, the same wallet, the other button. Keep the sign short and literal. Two hundred and eighty characters is the cap, and a tag typed there should show up as text, not as a live element.",
    "kind": "marketing"
  },
  {
    "id": "m96",
    "title": "Genesis bonds are already in the set",
    "text": "The two validators did not apply through the public form. They were in the genesis, each with 40,000 JANUS locked. The public Apply page is for anyone who comes after. Treating the genesis pair as if they had won a contest is a story the chain does not tell. They are the seats that let the clock start. Their stake is visible. Their signers are not on the website. Proposals from them are the ordinary rhythm of the explorer's front page. Later seats, if they arrive, will have a pending row in their past. These two do not need one. Later seats can have a pending row in their history. These two do not. Do not write them as the winners of a public application round.",
    "kind": "marketing"
  },
  {
    "id": "m97",
    "title": "A professional description leaves the magic out",
    "text": "Janus is a layer-1 testnet. Chain id 36530. Coin JANUS, symbol JAN, 18 decimals. Stake assigns the block on slots of about ten seconds. An optional hash search, the ergon, mints 17 JANUS for the finder and 3 for the including validator when a block carries an answer, and mints nothing when it does not. Both keys are ML-DSA-87. The public record is testnet.januschain.xyz. The supply started at 500,000,000 and caps at 1,000,000,000. That paragraph is enough for a serious reader. It does not need a threat, a price, or a claim that the future of cryptography has been settled. The rest of these drafts are that paragraph opened one mechanism at a time.",
    "kind": "marketing"
  },
  {
    "id": "m98",
    "title": "Come for the blocks, stay for the receipt",
    "text": "The most convincing thing Janus can show a new person is not a diagram. It is a block moving on the explorer, then a faucet claim appearing on an address page, then a transfer with a fee of 0.000021 JANUS. Three pages, one afternoon, no trust required beyond what the node is willing to display. Everything else is commentary. The commentary is worth writing, because the fee return, the two keys, and the empty slot are easy to miss if you only watch balances. Write the commentary after the reader has a page open. Send them to testnet.januschain.xyz first. Explain second. The fee return, the two keys, and the empty slot are easy to miss if you only watch balances. Look at one receipt before you try to explain them.",
    "kind": "marketing"
  },
  {
    "id": "m99",
    "title": "The project in one careful invitation",
    "text": "If you want to see Janus, open the explorer and read the chain. If you want 10 JANUS to experiment with, use the faucet once and keep the phrase off the internet. If you want to understand the design, read the protocol page before you read anyone's thread, including these drafts. If you want to propose blocks, understand that the seat is 40,000 JANUS and a separate key, and that a form is only a form. If you want a return, an audit badge, or a store app, this testnet does not have them today. The invitation is to look, and to try a payment you can afford to see fail. Looking is the part anyone can do today. The bond, the audit, and a store app are not the invitation, and the drafts should not imply they are.",
    "kind": "marketing"
  },
  {
    "id": "m100",
    "title": "Private names the payload, not the network",
    "text": "The homepage ends its description with the word private. Read it beside the words in front of it. Optional privacy is built in from the start, and the package is janusprivacy. The word is not a claim that the testnet is hidden. The testnet is public to read at testnet.januschain.xyz. Blocks, holders, and validators are ordinary pages. A closed explorer is a different event. That is an operator switch, a sign on the door, and it is off unless someone turned it on. Privacy, when a sender chooses it, is about a payload. The switch is about the whole public face. Use private for the optional path. Use public for the explorer. The chain can be both, because they are not the same layer.",
    "kind": "marketing"
  },
  {
    "id": "t01",
    "title": "Slot, epoch, and the empty number",
    "text": "Time on this testnet is a sequence of slots of about ten seconds. An epoch is eight slots, so about eighty seconds. The proposer for a slot is fixed by stake before the slot opens. If that proposer does not produce a block, the slot number is simply absent. The next slot does not inherit the job, and no filler block is written with an empty body to keep the count pretty. That absence is observable. The explorer's block list will jump. A client that assumes every integer exists will mis-handle the gap, so anything you write against this chain should treat block numbers as a sparse sequence. The short epoch is a testnet choice so a full cycle can be watched by one operator. Do not hard-code eighty seconds as a forever parameter in a client you hope to reuse.",
    "kind": "technical"
  },
  {
    "id": "t02",
    "title": "What the ergon hash actually covers",
    "text": "An ergon answer is one Keccak-256 search. The hashed material covers the chain id, the slot, the parent block, the payout address, and a nonce. The work is tagged with the six-byte string JANUS1, and the genesis text of the work is janus-work-v1. Difficulty starts at 262,144. Because the parent and the slot are inside the preimage, a nonce is not a bearer asset. It goes stale when the parent changes, which on this chain is about as often as blocks are produced. A miner that does not refresh the parent is hashing a historical puzzle. One answer is admitted per block. A second solution in the same block is not a second reward. Log the parent, the slot, the payout, and the chain id on a rejected share. Most failures are a stale field, not bad luck against the starting difficulty.",
    "kind": "technical"
  },
  {
    "id": "t03",
    "title": "The mint is conditional on inclusion",
    "text": "The protocol mints on inclusion, not on discovery. For the first four years an included answer creates 17 JANUS for the payout address carried in the work and 3 JANUS for the validator who included it. A block with no answer creates no JANUS from this path, regardless of how many transactions it carries and regardless of how close a finder was. There is no mempool promise that a submitted answer will be the one included. The proposer may include at most one. If yours is not it, you search again against the new parent. Past the supply cap of 1,000,000,000 JANUS the same inclusion can be valid as work and still mint zero. Cap checks and answer checks are different gates.",
    "kind": "technical"
  },
  {
    "id": "t04",
    "title": "Supply accounting, without the slogan",
    "text": "Genesis supply is 500,000,000 JANUS. Of that, 40,000 is locked as the effective balance of each of two validators, and 499,920,000 remains in the setup account. The arithmetic is the whole genesis. There is not a third bucket. The only later mint is the ergon, and it is capped so that total supply cannot pass 1,000,000,000. Counted supply is also the input to the base-fee rule. Above 500,000,000 the base fee is burned. At or below that line the base fee is refunded to the sender. The tip is outside both sentences and always credits the proposer. A wallet that shows only a balance will hide this. A serious client should show base fee, tip, and whether the base fee was burned or returned.",
    "kind": "technical"
  },
  {
    "id": "t05",
    "title": "Base fee at 1 gwei, in base units",
    "text": "The starting base fee is 1 gwei. JANUS has 18 decimals, so 1 gwei is 1,000,000,000 base units, and a plain transfer priced at that fee costs 21,000 times that, which is 21,000,000,000,000 base units, or 0.000021 JANUS. The explorer prints the short form. A script that compares against the raw integer must not compare against 0.000021. While counted supply is at the genesis floor, that base fee returns to the sender. The return is not a second transaction you should look for. It is the fee rule of the same transaction. The tip, if the sender set one, does not return. Hard-coding the 0.000021 figure is fine for a test assertion and wrong as a forever gas table. The base fee is a protocol variable that starts at 1 gwei.",
    "kind": "technical"
  },
  {
    "id": "t06",
    "title": "Address bytes versus the JAN prefix",
    "text": "The account is 20 bytes. The display is the ASCII prefix JAN plus 40 hexadecimal characters of those bytes. The prefix is not hashed into the account and is not stored as part of the 20 bytes. A parser should strip a leading JAN, require exactly 40 hex characters, and reject other lengths rather than truncate. A 0x prefix plus 40 hex characters names the same 20 bytes and is accepted in places a human might paste it, but software you ship for this chain should emit JAN. A prefix from a different project, even one with 40 hex characters behind it, is not this display and should not be silently rewritten. Chain id 36530 does not change the byte length. It changes which network will accept a signature over a transaction to that account.",
    "kind": "technical"
  },
  {
    "id": "t07",
    "title": "Two ML-DSA-87 keys, and the sizes",
    "text": "Validator duty and spending accounts both use ML-DSA-87, FIPS 204, which is the largest parameter set of that lattice signature. A validator public key is 2,592 bytes. A validator signature is 4,627 bytes. A spending seed is 51 bytes, displayed either as 0x and 102 hex characters or as 36 words. The next nonce for a spend comes from the chain. Spending does not consume a one-time leaf. The keys are not interchangeable. Possessing the spending seed does not let you propose, and the validator secret is not in the browser wallet. There is no classical signature scheme accepted as a fallback if a verifier thinks the lattice signature is inconveniently large. A client that truncates either signature to save a column will simply fail verification. Store them whole.",
    "kind": "technical"
  },
  {
    "id": "t08",
    "title": "Fork id is not chain id",
    "text": "Chain id 36530 tells a transaction which network it belongs to. Fork 0x10000038 tells a client which rule set the running chain is on. You can imagine two clients with the same chain id and a different fork, and they will not agree about blocks even though every address looks native. The running testnet is that fork value together with that chain id. The explorer does not ask you to type either one. It is already pointed at the local node, and the node was started from the genesis that carries both. A second build that guesses the fork will look almost right and then reject the head. Log both values next to each other when you diagnose a peer that refuses to follow. This testnet has no public peers, so the usual diagnosis is a local client pointed at the wrong directory.",
    "kind": "technical"
  },
  {
    "id": "t09",
    "title": "Why RPC is bound to loopback",
    "text": "The execution RPC is 127.0.0.1:8545. Loopback is the security boundary, not an unfinished config line. The machine does not accept peers from the internet, and the ports 8545, 8551, 4000, and 3500 are not published. The explorer is a separate process on 127.0.0.1:8787, and the public web server proxies only that process. A script you run on the operator's machine may dial 8545. A script you run on a laptop may not, and should use the explorer's pages instead. The faucet signer, if it is installed, listens on 127.0.0.1:8790 and is reached by the explorer, not by the public. If your client library defaults to a public endpoint, override it. There is no public endpoint to discover.",
    "kind": "technical"
  },
  {
    "id": "t10",
    "title": "Effective balance is the seat, not the wallet",
    "text": "Entry requires 40,000 JANUS of effective balance. Ejection is at 20,000. Effective balance is the stake figure the consensus uses for the seat. It is not the same number as a spending wallet's liquid balance, and moving coins in the browser wallet does not automatically edit the seat. The two genesis validators locked their 40,000 at genesis. A later applicant, even after the desk marks them approved, still has to put the bond in place. The approval transaction does not exist, because approval is a row in the explorer's database, not a transfer. A client that shows one balance and calls it stake will mislead. Label the spending balance and the effective balance as different fields, because they are different keys as well as different numbers. At most eight new seats are admitted per epoch, on top of the bond rule. Both limits apply.",
    "kind": "technical"
  },
  {
    "id": "t11",
    "title": "Application rows do not move value",
    "text": "The application table stores an id, an address, a runner, a note, a public key, a status, and a created time. Submit inserts status pending. The operator desk may set that status to approved or rejected, and only from pending. A second click on a decided row does not change it again. No column in that flow is a transaction hash of a payout, because there is no payout. The 40,000 JANUS entry remains a consensus rule the applicant must satisfy afterwards. The faucet path is separate and rejects validator-sized funding. It pays 10 JANUS, once per address per 24 hours, with a global cap of 50 claims per UTC day. If you are writing an integration, treat the application response as a ticket id. Poll the application by address for the latest row. Do not poll a balance and expect the approval to have changed it.",
    "kind": "technical"
  },
  {
    "id": "t12",
    "title": "The gate is a database flag, not a fork",
    "text": "The explorer can refuse its public pages without stopping the node. A single row records whether the testnet UI is closed and an optional message of at most 280 characters. While the flag is set, HTML pages and the contracts workshop render a closed screen. The operator page stays up. Styles, scripts, and images still load, because the closed screen needs them. Read APIs keep working. Writes do not: faucet claims, applications, ergon submissions, and raw send or submit calls are rejected with the closed error. The flag is not a consensus parameter. Closing the website does not pause slots, erase blocks, or change supply. Opening it does not replay anything. It only changes what the public process is willing to do. The message is escaped as text. Do not store markup in it and expect the page to render tags.",
    "kind": "technical"
  },
  {
    "id": "t13",
    "title": "Operator login is a recovered signature",
    "text": "The explorer desk does not use a password. It offers a one-time sentence, Sign in to the Janus explorer, plus a nonce that lives for five minutes. The browser wallet signs that exact UTF-8 string. The server recovers the address from the signature and accepts the session only if the recovered address equals both the submitted address and 0x4526505298CA44ffBC95DF617a72786C37E41d74. The session is a random token in an HttpOnly cookie, kept in memory for twelve hours. Restarting the explorer process drops it. A copied cookie from before the restart is not a session. A signature over a different sentence, or over a nonce that was already used, is not a session either. The site desk is a static page and checks the same address in the browser. It cannot bind a server session, because the site has no server. Do not confuse the two locks.",
    "kind": "technical"
  },
  {
    "id": "t14",
    "title": "What the spending nonce is, and is not",
    "text": "A spending account's next nonce comes from the chain. You do not pick a fresh key for every transfer, and you do not advance through a tree of one-time leaves. Signing twice does not destroy the 51-byte seed. If a transfer fails, the seed is still the seed. If a transfer succeeds, the chain's nonce for that account increments, and the next transfer must use the next nonce. This is the opposite of a scheme in which each signature spends a leaf and reusing a leaf is fatal. Do not import that operational habit. Back up the seed once, carefully, and then stop handling it. The risk is disclosure, not exhaustion. The validator key is a different secret with a different job, even though it is the same signature algorithm.",
    "kind": "technical"
  },
  {
    "id": "t15",
    "title": "Hash tag, work text, and versioning",
    "text": "JANUS1 is six bytes and it is the tag on the work hash. janus-work-v1 is the genesis text of the work. They are identifiers a miner must match, not slogans. A searcher that omits the tag, shortens it, or uses a text from a different deployment will find nonces the node will not accept. The chain id inside the same preimage, 36530, does a similar job at the network layer. When you log a failed submission, log the parent, the slot, the payout address, the tag, and the chain id you actually hashed. Most rejected work is a stale parent or a wrong field, not bad luck against difficulty 262,144. Refresh from the explorer's ergon endpoint rather than from a cached parent you wrote down in the morning.",
    "kind": "technical"
  },
  {
    "id": "t16",
    "title": "One answer, and the race that implies",
    "text": "The block structure admits a single ergon. A proposer who sees several valid answers picks one. The protocol does not specify a public auction for that pick, and it does not pay the losers a consolation mint. The 3 JANUS goes to the including validator and the 17 goes to the payout address of the included answer. Everyone else starts again, because their nonce was bound to a parent that is no longer the parent. A mining client should therefore optimize for a fresh view of the head, not for a deep queue of stale solutions. Submitting a stale answer quickly is still stale. Difficulty 262,144 is the starting target. Do not assume it is constant in code you want to keep. Read it from the chain when you build the search.",
    "kind": "technical"
  },
  {
    "id": "t17",
    "title": "Burn versus refund, as a predicate",
    "text": "Implement the base-fee rule as a predicate on counted supply, not as a permanent burn flag. If counted supply is greater than 500,000,000 JANUS, the base fee is destroyed. Otherwise the base fee amount is credited back to the sender. The tip is credited to the proposer in either branch. Coins that are not spent are never an input to this predicate. There is no demurrage on a quiet balance. A test can set this up cleanly. Before any ergon is included, supply is the genesis figure and a plain transfer's base fee must come back. After included work pushes supply above the line, the same transfer's base fee must not come back. The 0.000021 JANUS figure, at the starting 1 gwei, is the amount you assert against. Do not assert a burn on a chain that has not yet minted.",
    "kind": "technical"
  },
  {
    "id": "t18",
    "title": "Decimals and the integer you sign",
    "text": "The ledger stores an integer. One JANUS is 10 to the 18 of those units. The wallet and the explorer divide for display. A transaction's value field is the integer. If you build a raw transaction from a human string, parse JANUS to base units before you sign, and do not pass the string through a floating-point type on the way. 0.000021 is not a friendly float. 21000000000000 is the integer you wanted for a plain transfer's fee at 1 gwei, and the value being sent is a separate integer. The faucet pays 10 JANUS, which is 10 times 10 to the 18. A client that displays 10 and then submits 10 base units has sent nothing a human can see. Eighteen decimals do not make the account 18 bytes. The account stays 20 bytes.",
    "kind": "technical"
  },
  {
    "id": "t19",
    "title": "Receipt status is the success bit",
    "text": "A transaction hash existing is not success. The receipt has a status, and the explorer reports that status as succeeded or not. A transfer that was included and failed still occupies the nonce and still tells you something. A transfer that was never included tells you nothing except that the node has not taken it. Because RPC is not public, your own program cannot sit on the internet and poll 8545. Read the explorer's transaction page, or run on the operator's machine. For an ergon, success is inclusion plus a balance change at the payout address of 17 JANUS, and a separate 3 at the proposer, during the first four years and under the cap. The hash of the work is not the balance. Write tests against the receipt and the balance, not against the moment the button returned.",
    "kind": "technical"
  },
  {
    "id": "t20",
    "title": "The closed flag and the write methods",
    "text": "While the explorer gate is closed, reject a raw send and a raw work submission, and reject the explorer's own faucet, apply, and ergon posts. Leave chain-id reads, block reads, and the operator page alone. A gate that also blocks reads makes it impossible to see what you closed, and a gate that leaves writes open is only a costume on the HTML. The closed HTML is a 200 with a clear title, not a transport error. Clients that treat any 200 as an open faucet will misread it. Check the body, or call a write and expect the closed error string. Reopening is a write on the gate endpoint with the operator cookie. It is not a restart, and it should not be scripted as one.",
    "kind": "technical"
  },
  {
    "id": "t21",
    "title": "Session memory and restarts",
    "text": "Operator sessions live in the explorer process, not in the database. A restart forgets them, which is the desired failure mode for a desk that can close the public site. The nonce store is likewise memory, with a five-minute life, and a nonce is deleted when it is used so a signed message cannot be replayed at the login endpoint. The cookie is HttpOnly and SameSite strict, named for this explorer, and scoped to the path. Script on the page cannot read it, which is why the browser simply calls the admin endpoints and the browser attaches the cookie. A cross-site form post should not carry it. If you are testing login, sign the server's exact string. Hex-encoding the message and signing the hex text will recover a different signer, and the desk will refuse you even when the wallet is the right one.",
    "kind": "technical"
  },
  {
    "id": "t22",
    "title": "Public key truncation on the desk",
    "text": "The application list shows a shortened public key when the key is longer than 30 characters: the first 18, an ellipsis, and the last 8. Validator public keys are 2,592 bytes, so the desk is not a place to copy a key from for use in a genesis file. It is a place to tell two pending rows apart and to see that a key was submitted at all. The full key stays in the row. A decision uses the numeric id, not the shortened text. Approving the wrong id because two prefixes looked alike is the operational hazard, so read the address and the runner as well before you confirm. Rejection and approval are both single updates from pending. There is no undo in the endpoint. A new application is a new row.",
    "kind": "technical"
  },
  {
    "id": "t23",
    "title": "Faucet policy, as numbers",
    "text": "The faucet signer, when installed, pays 10 JANUS. It will pay a given address once per 24 hours. It will pay at most 50 claims per UTC day. It refuses a request whose posture is a validator bond. Captcha verification is optional in the configuration and, when the secret is unset, the client sends a local token the server accepts. That is a testnet convenience, not a claim that the endpoint is hardened for a hostile internet. The endpoint is still bound to loopback and reached through the explorer. The seed that signs faucet payments is a file on the operator's machine, not a value in the repository and not a value anyone should paste into a ticket. Health output is allowed to show the faucet address and the remaining balance. It is not allowed to show the seed. A balance of 10 on the destination is the assertion. A transaction hash from the faucet is the evidence.",
    "kind": "technical"
  },
  {
    "id": "t24",
    "title": "Genesis validators versus later ones",
    "text": "The two genesis validators are in the consensus state from block zero, each with an effective balance of 40,000 JANUS. They do not have application rows unless someone later submitted one by hand, and they do not need those rows to propose. Later validators go through the public form, an operator decision, and then an actual bond. Skipping the bond and expecting the approved status to make the beacon accept them will fail, because the beacon never read that status. The status is an explorer table. Keep those layers distinct in any tooling. Explorer database, execution state, beacon state. Approval edits the first. Stake edits the second and third. A closed website edits only the first. The proposer you see on a block is beacon state made visible. It is the layer that matters for who wrote the block.",
    "kind": "technical"
  },
  {
    "id": "t25",
    "title": "Parent hash, and why miners block on it",
    "text": "The parent block inside the ergon preimage is the hash of the block the answer is trying to extend. A miner who fetches it once and then hashes for a minute is hashing for a parent the chain has already left, several times over, at a ten-second slot. The practical loop is short: read the parent, search briefly, read the parent again, throw the old nonce away. The slot in the same preimage has the same consequence. An answer for slot N does not become an answer for slot N plus one by editing a field after the hash. Editing any covered field requires a new search. Log the parent you hashed beside any nonce you bother to submit, so a rejection is explainable.",
    "kind": "technical"
  },
  {
    "id": "t26",
    "title": "Difficulty 262144 as a starting target",
    "text": "262,144 is the difficulty at the start of the work. In a search client it is the target the hash must satisfy, not a count of hashes you are owed and not a score the explorer awards. As the chain changes difficulty, a client that baked in 262,144 will either waste work or submit hashes that no longer qualify. Read the current difficulty when you start a round. The tag JANUS1 and the text janus-work-v1 do not change with difficulty. They change only if the work definition changes, which is a different kind of event and one you should treat as a new program rather than a parameter tweak. One qualifying hash is enough for a block, because one answer is the maximum. Extra qualifying hashes against the same parent do not stack.",
    "kind": "technical"
  },
  {
    "id": "t27",
    "title": "Cap logic after the mint",
    "text": "Order the checks so a finder can understand a zero payout. First the answer has to be valid for that parent, slot, chain id, and payout address. Then the block has to include it. Then the mint is 17 plus 3, unless that mint would carry total supply past 1,000,000,000 JANUS, in which case the included answer does not increase supply. A client that displays 17 on every valid hash is displaying a hope. Genesis already occupies 500,000,000 of the cap, so the ergon's entire budget is the other 500,000,000. At 20 JANUS per included answer in the current schedule, the count of paid answers is bounded. The first four years are the schedule window for the 17 and the 3. Do not write the split as a permanent constant past that window without reading the rule again. The explorer's block page is the right place to see the mint that actually happened.",
    "kind": "technical"
  },
  {
    "id": "t28",
    "title": "Refunds are not a second transfer",
    "text": "When the base fee returns to the sender, an indexer that sums every transfer value will mis-count supply unless it understands the fee leg. The return is part of transaction execution, not a later payment from a burn address. Below the 500,000,000 line you should observe the sender's balance drop by the value plus the tip, and not by the base fee, once the dust of the gas accounting is applied correctly. Above the line the base fee should be absent from every balance, which is the burn. The proposer's balance should gain the tip in both regimes, and should gain the extra 3 JANUS only on a block that included an ergon and only while the mint is active. Test both regimes explicitly. The interesting bug is an indexer that always burns.",
    "kind": "technical"
  },
  {
    "id": "t29",
    "title": "Signature sizes and block weight",
    "text": "A validator signature of 4,627 bytes and a public key of 2,592 bytes are large next to a 64-byte classical signature, and a spending signature under the same scheme is in the same family of sizes. Blocks are heavier. History grows faster per transaction. Clients that assume a few hundred bytes per signature will underestimate bandwidth and storage, and verifiers that allocate a short buffer will reject valid blocks as malformed. This is the cost that was accepted so the chain would not depend on elliptic-curve signatures a large quantum computer is expected to forge, including retroactively. There is no dual-signature period in which the short signature also counts. Size your storage for the standard, not for the diagram.",
    "kind": "technical"
  },
  {
    "id": "t30",
    "title": "FIPS 204 parameters, pinned",
    "text": "ML-DSA-87 means one parameter set, not a menu. The 87-class public key is 2,592 bytes and the signature is 4,627 bytes, from the standard, and Janus pins that set for both roles. A library that defaults to a smaller ML-DSA parameter will produce keys this chain will not treat as validator keys. Check the lengths before you submit an application. A public key of the wrong length is a bad application, not a quirky encoding. The spending seed is the input to the same scheme and is 51 bytes. Deriving a public key from it is a local operation. Asking a server to derive it for you means you sent the seed to the server, which is the failure mode the wallet is built to avoid. Generate locally. Submit the public key. Keep the seed.",
    "kind": "technical"
  },
  {
    "id": "t31",
    "title": "Chain id inside transactions and inside work",
    "text": "36530 appears in two places a client must not mix up. A spending transaction carries the chain id so a signature cannot be replayed on another network. The ergon preimage also covers the chain id so a nonce cannot be replayed into another network's blocks. Same integer, different envelopes. A bug that updates one and not the other will either send a transaction the node rejects or find work the node rejects, and the two failures look unrelated in a log. The explorer wallet is built for 36530. A generic wallet pointed at a different chain id will not become correct because you renamed the ticker to JAN. The address prefix will not save you either. The node checks the signature and the chain id, not the three letters. Print the chain id in the client's status line so the mistake is visible before the first send.",
    "kind": "technical"
  },
  {
    "id": "t32",
    "title": "Loopback, the proxy, and what is public",
    "text": "Public HTTPS for the explorer terminates at the web server and proxies to 127.0.0.1:8787. That is the whole public surface intended for the chain. The execution port, the beacon ports, and the faucet port stay on loopback. A health check from another computer should hit the explorer URL and should not be aimed at 8545. A health check on the machine itself may curl the local ports. The site at januschain.xyz is static. It does not proxy to the node and it does not hold a session for the desk. Links saved there live in the browser. Posts served there are files. Neither is a chain read. When something looks down, decide which of the three you mean before you restart anything. Restarting the explorer process is not restarting genesis.",
    "kind": "technical"
  },
  {
    "id": "t33",
    "title": "Indexing sparse slots",
    "text": "An indexer should key blocks by their block number and should tolerate gaps. If slot 100 is missed, the next block may be 101, and a query for 100 should say the slot was empty rather than walking backward and returning 99 with a shrug. The explorer's job is to show that difference. A block page for a missing number and a block page for a real block are different responses. Parent hashes still chain across the gap in the sense that the next produced block names the previous produced block as parent. The missing slot is a consensus gap, not a broken parent pointer. Do not invent a synthetic block to satisfy a foreign API that requires dense numbers. Tests in the explorer seed a short dense history for fixtures. Production history will not stay dense. Write the fixture and the sparse case as two tests.",
    "kind": "technical"
  },
  {
    "id": "t34",
    "title": "The 17 and the 3 are separate credits",
    "text": "Account for the ergon mint as two credits from one inclusion. Credit the payout address by 17 JANUS. Credit the proposer by 3 JANUS. Do not credit the proposer by 20 and assume they will tip the finder. Do not credit the finder by 20 and leave the proposer unpaid. Do not credit either side on a block whose ergon field is empty. Both credits are new supply, so both count toward the cap. A block at the cap boundary that cannot mint the full 20 should not mint a partial story your client made up. Follow the cap rule, and show zero new supply if that is what the rule produced. The fee tip is a third credit, from the sender to the proposer, and it is not part of the 3.",
    "kind": "technical"
  },
  {
    "id": "t35",
    "title": "UTC day, not a rolling rumor",
    "text": "The faucet's global cap is 50 claims per UTC day, not per rolling 24 hours for the pot as a whole. The per-address limit is once per 24 hours. Those are different windows. An address can be inside the global day and still inside its own 24-hour refusal. A client should show the server's error rather than invent a countdown. The server knows which window failed. Fifty times 10 JANUS is 500 JANUS of maximum outflow per UTC day. Use that figure to size the faucet balance. A pot with less than 10 JANUS cannot pay the next claim even if the counters allow it. The health fields expose the remaining balance for that reason. Do not raise the 50 in a local patch and call it the same faucet. The public page describes the deployed policy.",
    "kind": "technical"
  },
  {
    "id": "t36",
    "title": "Cookie name and header hygiene",
    "text": "The explorer session cookie is janus_admin. There is no password header and no shared admin header a script can set to skip the signature. A request to the application list or the gate without a live cookie is a 401, and the desk returns to the wallet picker. Logout clears the cookie and forgets the server token. Send the login POST with the address, the signature, and the message. The message must be the one just issued, not a message you assembled because it looked similar. The prefix is checked and the nonce is consumed. Cross-origin calls from a random page should fail the cookie policy. Keep the desk on the explorer's own origin. There is no password header that skips the signature. A request without the live cookie is signed out, and a copied cookie from before a restart is signed out too.",
    "kind": "technical"
  },
  {
    "id": "t37",
    "title": "Static site lock, and its limit",
    "text": "The website desk checks that the connected browser wallet is 0x4526505298CA44ffBC95DF617a72786C37E41d74 and asks for a personal signature over a fixed login sentence. That stops a casual visitor. It does not stop someone from reading the post file, because a static host serves the file to anyone who asks for the script. The drafts are not secrets. The links a person types are stored in local storage on their own browser and are not published to other visitors. Do not put a seed, a keystore, or a faucet signing key into that form. The fields are a contract address and social URLs, saved locally, starting empty. If a link needs to be true for the public, it has to be deployed as content, not typed into one browser and assumed to have propagated.",
    "kind": "technical"
  },
  {
    "id": "t38",
    "title": "Escape the closed message",
    "text": "The closed-page message is interpolated into HTML. It has to be escaped. A message containing a tag must appear as the characters of the tag, not as an element. The length cap is 280 characters after the whitespace is collapsed, matching the field on the desk. An over-long message is a 400, not a truncated surprise. The closed page uses the explorer stylesheet and the mark, and its title says the testnet is closed. The operator page must not use that template. A bug that closes the desk as well strands the switch in the on position until someone edits the database by hand. Test both directions. Close, observe the public page and a rejected faucet post, open, observe the public page render again.",
    "kind": "technical"
  },
  {
    "id": "t39",
    "title": "Demo fixtures are not the live supply",
    "text": "The explorer ships a self-test with a short fixture chain, a handful of blocks, and a faucet response marked as a demo when no signer is behind it. Those numbers are for the test. They are not the genesis supply, not the live height, and not the two real validator keys. A fixture balance of a couple of JANUS is there so a receipt can be rendered. On the real machine the supply story is the 500,000,000 genesis figure, the bonds, and whatever erga have been included since. The self-test does not mine those. Do not point a public post at a fixture hash and call it the testnet. The self-test's job is that the pages answer, the gate closes and opens, and a signature recovery round-trips.",
    "kind": "technical"
  },
  {
    "id": "t40",
    "title": "Recovery must match one address",
    "text": "Login recovers an address from the signature and compares it in lowercase to the submitted address and to the single operator address. Both comparisons have to succeed. A signature by the right key over the wrong message fails. A signature by a different key over the right message fails. A malformed hex signature fails without a recovery attempt that throws. The implementation hashes the message with the Ethereum signed-message prefix and Keccak-256, then recovers the secp256k1 key. That is a property of the door key, which is an ordinary browser wallet. It is not the signature scheme of JANUS transfers. ML-DSA-87 is not involved in opening the desk, and a JAN spending key cannot open it. Keep that boundary in the client. The wallet picker for the desk is MetaMask, Rabby, Coinbase, or whatever else announces itself. The wallet page for JANUS is a different page.",
    "kind": "technical"
  },
  {
    "id": "t41",
    "title": "Announcement events and the picker",
    "text": "The desk discovers wallets through the standard announcement event. It asks the page for providers, listens for announcements, and also offers the injected browser wallet if one is already present. Each announced provider becomes a button with the wallet's own name. Connecting calls the account request, checks the address, and only then asks for the signature. A browser with no extension sees a sentence that says so, not a dead button. A browser with two extensions sees two buttons, because the wrong one should be selectable and then rejected cleanly if it is the wrong account. The picker is shared in spirit by both desks and implemented twice, once in each project, because they do not share a server.",
    "kind": "technical"
  },
  {
    "id": "t42",
    "title": "Nonce lifetime and clock skew",
    "text": "Login nonces expire after five minutes by the explorer's clock. A wallet that waits on the user past that window produces a signature the server will reject as expired, and the client should request a fresh message rather than retrying the old one. The old nonce is already deleted if it expired, and deleted if it was used. There is no refresh of a single nonce. Clock skew between the operator's laptop and the server matters only past that window. Five minutes is wide of ordinary skew and narrow of a stolen message sitting in a log. Do not lengthen it casually. A longer window is a longer replay period if the consume-on-use path is ever skipped. The session that follows is twelve hours or until restart, whichever is first.",
    "kind": "technical"
  },
  {
    "id": "t43",
    "title": "Write paths that must check the gate",
    "text": "Any new write endpoint on the explorer has to consult the gate or it will bypass a closure. Today the checked writes are the faucet, the application submit, the ergon open and beat, and the raw methods that send a transaction or submit work. A future endpoint that posts a transfer by another name is a hole if it forgets the check. Reads are intentionally unchecked: status, blocks, a single block, a transaction, an address, search, validators, holders, and the ergon view. An operator closing the door still needs to see the chain, and so does a reader who is only looking, though the HTML for those readers is replaced by the closed screen. The API reads remaining available is a deliberate asymmetry. Document a new write beside the gate check in the same change. Do not document it later.",
    "kind": "technical"
  },
  {
    "id": "t44",
    "title": "Same-origin cookies and the desk fetch",
    "text": "The admin fetches use same-origin credentials, so the session cookie is stored and sent without the script reading it. A fetch that disables credentials will log in, receive the cookie, and then appear logged out on the next call. If the desk bounces back to the picker after a successful signature, check that before you blame the recovery math. The login response does not need to echo a token in JSON. The cookie is the token. Logging the JSON to debug and expecting a bearer secret will mislead you into building a second channel the server does not check. Logout posts to the same origin and clears the cookie. A half-failed logout still forgets the server-side token if the request arrived, so the cookie alone, afterwards, is dead.",
    "kind": "technical"
  },
  {
    "id": "t45",
    "title": "Validator signature versus spending signature",
    "text": "Both signatures are ML-DSA-87, and a verifier still has to know which public key it is checking. A block proposal is checked against the validator key scheduled for that slot. A transfer is checked against the spending account's key. Feeding a spending signature to the block verifier, or the reverse, fails even when both keys are well formed and both secrets live on the same disk. That failure is the feature. It is how the two roles stay apart after someone copies the wrong file into the wrong process. Lengths are a cheap early check. 4,627 bytes is the validator signature length from the standard. A shorter blob is not a compact form of the same signature. Reject it before you do heavier work. The application form asks for the runner's public key, not a signature, and not a seed.",
    "kind": "technical"
  },
  {
    "id": "t46",
    "title": "The work text is a domain separator",
    "text": "janus-work-v1 separates this search from any other Keccak search a person might run on similar fields. Without a domain separator, a hash that meant something else could be presented as work. The six-byte tag JANUS1 does the same job in the other direction, marking the hash so a generic preimage cannot be relabeled. Both are fixed for this genesis. A miner should treat them as constants beside the variable fields: chain id, slot, parent, payout, nonce. If a future genesis changes the text, old miners will quietly find useless nonces. Surface the text in the miner's startup log so the constant is visible. Difficulty is not a separator. Two searches at different difficulties and the same text are the same protocol.",
    "kind": "technical"
  },
  {
    "id": "t47",
    "title": "Inclusion reward versus transaction fees",
    "text": "A proposer's income on a block is the sum of tips, plus 3 JANUS if an ergon was included and the mint is live. It is not the sum of base fees. Base fees are either burned or refunded. A dashboard that charts proposer revenue from the base fee will show a number the proposer never received, and it will show it most loudly in the regime where the fee was burned. Compute three buckets per block. Refunded or burned base fee. Tips credited to the proposer. Mint, split into 17 and 3, or zero. The explorer already has the raw material on the block page. An external dashboard should not collapse the buckets to look simpler. The starting base fee of 1 gwei makes the first bucket small on purpose, so the buckets are easy to tell apart in a test.",
    "kind": "technical"
  },
  {
    "id": "t48",
    "title": "Effective balance hysteresis",
    "text": "The 20,000 between entry and ejection is hysteresis. A seat is gained at 40,000 JANUS of effective balance and lost at 20,000, so noise around a single line cannot flap the set in and out every epoch. A client that uses one threshold for both transitions will disagree with the chain about who is a validator, and then about who is allowed to propose. The eight-per-epoch cap is a third constraint, on admissions, not on ejections. You can lose more seats in an epoch than you can add. That asymmetry is acceptable on a testnet watched by one operator, and it should be coded as two different limits rather than as a generic churn cap. None of these numbers are changed by the website desk.",
    "kind": "technical"
  },
  {
    "id": "t49",
    "title": "Application public keys are not seeds",
    "text": "The apply form submits a public key. A runner field names the operator of that validator in human text. Neither field should be used to upload a secret, and a client that helpfully sends the seed because the user pasted it in the wrong box has created a permanent disclosure. The table will store what it was sent. Do not build a feature that stores it more carefully. Build a form that refuses a value the length of a seed when a public key was required. 2,592 bytes is the length to expect for a validator public key. 51 bytes is the length of a spending seed, which does not belong in the form at all. A 36-word phrase does not belong there either. The desk displays a truncation so the full key is not casually copied into a chat.",
    "kind": "technical"
  },
  {
    "id": "t50",
    "title": "Self-test covers the door",
    "text": "The explorer's self-test checks the fixture chain, the public pages, the Keccak test vector, a signature recovery round-trip on a throwaway key, the admin page, and the gate. It closes the gate, expects the faucet page to render the closed screen with the message escaped, expects the admin page to stay open, then opens the gate and expects the home page to render normally. It does not use the operator's real key, and it should not grow a copy of that key for convenience. Recovery is tested with an ephemeral secret. The production check that only one address may log in is a comparison against a constant, which the test can also hit with a signature from the wrong key. Run the self-test before shipping an explorer change. A gate regression is the sort of bug that looks like a styling tweak.",
    "kind": "technical"
  },
  {
    "id": "t51",
    "title": "HTML closure versus API reads",
    "text": "Closing the gate replaces public HTML and the workshop with the closed screen, and it rejects writes. It does not require every JSON read to start failing. That split lets an operator, or a monitor, see the head while visitors cannot claim coins. Clients that render their own UI from the JSON will still be able to read during a closure. That is a known limit of a gate implemented in the explorer process rather than in the node. The node is supposed to keep running. If a closure must stop even custom clients, the node itself would have to refuse transactions, which is a different, sharper tool and not what the desk button does. The button is a door on the public UI and on the write helpers the UI uses. Describe the button accurately in any runbook. It closes the public face.",
    "kind": "technical"
  },
  {
    "id": "t52",
    "title": "Fee recipient is a JAN address",
    "text": "The proposer is paid at a JAN address, 20 bytes under the prefix, the same account width as a spending address. The fee recipient on a block should be displayed in JAN form. A client that prints it as a bare 0x value is not wrong about the bytes and is wrong about the convention, and it will confuse every human check against the explorer. The 3 JANUS mint, when it happens, credits that same proposing validator. The tip credits the proposer as well. They remain separate credits. A block with a tip and no ergon shows the tip only. A block with an ergon and no tip shows the mint only. Empty slots have no fee recipient, because they have no block. Do not invent a recipient for the gap.",
    "kind": "technical"
  },
  {
    "id": "t53",
    "title": "Workshop writes count as writes",
    "text": "The contracts workshop is public HTML, so a closed gate replaces it with the closed screen. Deployment itself is a transaction, so it also has to be stopped by the write checks or a person with the raw endpoint could deploy while the page claims to be closed. The raw send is one of the methods the gate rejects. Compiling in the browser without submitting is not a chain write, but the page that hosts the compiler is still closed, because the door is the public UI and not a per-button policy. A local compiler cache is not consensus. A deployed bytecode address on 36530 is. After a deploy, the evidence is the transaction receipt on the explorer, not the compiler's own success banner. None of this audits the contract. The client audit is unfinished, and a contract is a further surface.",
    "kind": "technical"
  },
  {
    "id": "t54",
    "title": "Privacy package name, and no extra claims",
    "text": "The privacy package is janusprivacy. Optional privacy is part of the chain's design from the start. A technical post can say that, and can say that a plain transfer does not have to use it. It should not invent a circuit, a note format, a trusted setup, or a performance number the repository has not pinned down in public. The explorer's ordinary pages show the public ledger. They are not a view into a private note. Consensus does not depend on someone using the private path. Slots, stake, and the ergon all proceed on the public rules. A client that refuses to sync unless a privacy feature is configured is mis-built. Keep the package name exact. A near-spelling will get quoted as a second product.",
    "kind": "technical"
  },
  {
    "id": "t55",
    "title": "Beacon port and the published surface",
    "text": "The beacon is part of the three processes on the operator's machine. Its port is not a public API, and it should not be opened to make a dashboard someone saw on another chain. The explorer already exposes the validator set and the blocks, which is the public projection of that process. Default ports in sample configs are a common way this gets leaked. Leave them on loopback. The execution client is the same story on 8545. The explorer talks to it locally. Visitors talk to the explorer. Adding a public RPC for convenience undoes the boundary the testnet was brought up with, and it is not required for any page that exists today. A status script on the machine is the operator's view. The explorer is everyone else's.",
    "kind": "technical"
  },
  {
    "id": "t56",
    "title": "Restart the process, not the chain",
    "text": "Shipping an explorer change means updating the code and restarting the explorer process. It does not mean touching genesis, the validator signer, or the execution client. The gate flag lives in the explorer's database, so it survives an explorer restart. Operator sessions do not, because they live in memory. Plan on signing in again after a deploy. Do not plan on re-approving applications that were already decided. Those rows survive too. A restart that is actually a genesis refresh is a different script, and it throws away blocks. It exists for a chain that never left height zero. Using it because an HTML page looked stale is how you destroy a live testnet. The public symptom of a successful explorer deploy is the new page at the same URL, with the same chain id, and a head that is still moving.",
    "kind": "technical"
  },
  {
    "id": "t57",
    "title": "Idempotency of decisions",
    "text": "An approve call is idempotent in the only way that matters: a second approve on the same id fails because the row is no longer pending, and it does not pay anyone the first time either. Clients should treat a not-waiting error as a refresh signal, not as a prompt to retry blindly. Fetch the list again. The status you see is the status the database committed. The same applies to reject. There is no toggle. If a decision was wrong, the correction is a new application from the runner, not an update verb that the endpoint does not have. Store the id you acted on in your own log, next to the time, so a disputed row can be matched to a click without reading the server's memory.",
    "kind": "technical"
  },
  {
    "id": "t58",
    "title": "Empty slot and empty answer are different gaps",
    "text": "An empty slot means the scheduled proposer produced no block. An empty answer means a block was produced and carried no ergon. The first gap has no transactions, no tip, no base fee, and no mint. The second can have all of the ordinary transfer machinery and still mint zero from work. Indexers that collapse both into a single null reward will mis-report quiet blocks as missed slots, or missed slots as thrifty validators. The explorer shows the difference by which rows exist. A missing number is the slot. A block page without an ergon credit is the empty answer. Tests should create one of each if the fixture allows, and at least should not use one name for both in the UI. Neither gap slashes by itself on this testnet. Do not add a penalty in the indexer to make the chart look busy.",
    "kind": "technical"
  },
  {
    "id": "t59",
    "title": "Parent links skip the missed number",
    "text": "The parent hash of a block points at the previous block that exists, not at a placeholder for a slot that was missed. Walking parent links is how you get the produced chain. Walking consecutive integers is how you notice the misses. A tool that does only one of those walks is half a tool. The explorer's block list is the integer walk. A block's parent field is the hash walk. When you verify an ergon, the parent inside the work has to be the parent the block actually extends. A nonce hashed against an older ancestor is not rescued by being included in a later block. The inclusion check and the preimage check both have to pass. Log the parent hash in full when a submission fails. A shortened hash is how two different parents get confused in a ticket.",
    "kind": "technical"
  },
  {
    "id": "t60",
    "title": "Twenty JANUS is 17 plus 3, not a blended rate",
    "text": "The current mint is 20 JANUS only as arithmetic. The protocol pays it as 17 to the payout address and 3 to the including validator. A rewards exporter that emits a single 20 JANUS line with no recipient will not reconcile against either balance. Emit two lines, with the two addresses, or do not emit the mint. The schedule is the first four years. Code that treats 17 and 3 as timeless constants should say so in a comment next to the place a future schedule would be read. The cap is timeless in a different way. It is 1,000,000,000 JANUS, and it binds even during the first four years if the mint would pass it. A test of inclusion should assert both balances and the new total supply.",
    "kind": "technical"
  },
  {
    "id": "t61",
    "title": "Setup balance is an account, not a contract",
    "text": "The 499,920,000 JANUS genesis remainder is an account balance on the operator's machine. It is not a contract with a withdraw function, not a vesting schedule, and not an allowance the explorer can call. The two bonds of 40,000 are likewise account stake, not tokens sitting in a pool contract. A token-explorer habit of looking for a contract address at genesis will find nothing, and that absence is correct. The faucet is yet another account, funded by an explicit transfer, paying 10 JANUS under its policy. Do not attribute faucet payments to the setup account in a ledger export. The sender of a faucet payment is the faucet's address, which the health output can show. Label the three roles in any genesis diagram. Setup, bond, faucet. Only the first two exist at genesis.",
    "kind": "technical"
  },
  {
    "id": "t62",
    "title": "Display rounding versus exact units",
    "text": "Eighteen decimals invite rounding bugs in the last places. The explorer should print a transfer of 0.000021 JANUS exactly, because that value is 21,000 times 1 gwei and it lands on a digit the decimal can represent. A balance that is not a short decimal should not be rounded silently into a different payable amount. Keep the integer in the client and format only at the edge. Parsing user input has the reverse hazard. A field that accepts JANUS, multiplies by 10 to the 18 through a float, and signs the result can be off by ulps on values that looked clean. Use an integer parser. The wallet's job is to refuse an amount it cannot represent, not to guess a nearby integer. The raw node value and the short form are the same quantity. Tests should check both.",
    "kind": "technical"
  },
  {
    "id": "t63",
    "title": "Hex case is not a different account",
    "text": "The 40 hex characters of a JAN address are case-insensitive in value. JAN followed by uppercase hex and JAN followed by lowercase hex are the same 20 bytes. A lookup table keyed on the display string without normalizing case will split one account in two. Normalize to one case before you key, and keep the JAN prefix in the display you show back to humans. Do not accept 39 characters, 41 characters, or a 64-character hash with a JAN prefix glued on. The account is 20 bytes. A transaction hash is a different object and belongs in the transaction lookup, not the address lookup. The explorer's search has to decide which one a paste is before it queries. A wrong-length paste should be an error that names the 20-byte rule, not a fuzzy match.",
    "kind": "technical"
  },
  {
    "id": "t64",
    "title": "The door key is a different algorithm",
    "text": "The operator address is a secp256k1 browser-wallet account. JANUS transfers and validator proposals are ML-DSA-87. The desk recovers the door key with the signed-message hash browsers already know how to produce. Nothing about that recovery is a JANUS signature, and a successful login does not authorize a spend. The session cookie authorizes gate changes and application decisions only. A reviewer who sees secp256k1 in the login path and concludes the chain has a classical fallback has mixed the door with the ledger. The login code should stay in its own module so that mix is harder to make. The spend path should not import the login verifier. Tests can round-trip the door with a throwaway secret. They should never embed the operator's real key, and they should never embed a JANUS seed.",
    "kind": "technical"
  },
  {
    "id": "t65",
    "title": "Personal-sign parameter order",
    "text": "The browser call that signs the login sentence takes the message and then the address. The message is the UTF-8 string the server issued, not a hex encoding of that string. Some libraries hex-encode anything that reaches a signer. Those libraries will produce a signature the server cannot recover to the operator, because the server hashes the original sentence. Pass the sentence through. The address must be the account that will sign, in the usual 0x form. The server compares it in lowercase. Checksum case does not matter. A different account selected inside the wallet matters a great deal, and the error is the same one a stranger gets. The desk does not reveal whether the nonce was valid once the signer is wrong. Request accounts first, compare, and only then sign, so the operator is not prompted to sign with a wallet they have already seen is the wrong one.",
    "kind": "technical"
  },
  {
    "id": "t66",
    "title": "Provider announcements can repeat",
    "text": "Wallet extensions announce themselves, sometimes more than once, sometimes after the page has already painted. The picker keeps a list keyed by the announcement's identifier and ignores a repeat. Without that, one extension becomes two buttons and the operator cannot tell which click is live. The injected wallet, if it exists, is added as well, under a stable name, and a duplicate of an extension that is also injected should not create a second, broken entry if you can help it. A late announcement should still add a button. Pages that look only once, at load, miss extensions that wake up a moment later. A short second look is enough. No extension means a sentence, not an exception in the console and a blank desk.",
    "kind": "technical"
  },
  {
    "id": "t67",
    "title": "Health output is safe, the seed file is not",
    "text": "A faucet health response may include the paying address, the remaining balance, the transfer size, and the daily cap. It must not include the seed, the phrase, or the path contents. The seed file on the machine is mode-restricted and owned by the faucet user. Pasting it into a status screenshot undoes the file mode. Logs of the signer should be read with the same suspicion. A debug line that prints the signing key is a leaked key, even on loopback, because logs get copied. The explorer's public faucet panel shows what a visitor needs to decide whether a claim is worth attempting. Balance low, cap reached, or address already paid. Those three states are enough. Fund the faucet with a deliberate transfer from the operator, not by teaching the signer to spend the setup account on its own.",
    "kind": "technical"
  },
  {
    "id": "t68",
    "title": "Claim errors should stay specific",
    "text": "The faucet has several honest refusals, and a client that maps them all to failed will cause people to retry the wrong way. Already paid this address, the daily cap is full, the pot is empty, the testnet is closed, and this request looks like a validator bond are different facts. Show the server's sentence. The once-per-24-hours rule is about the address. The 50-claim rule is about the UTC day. The closure is about the gate. The bond refusal is about the shape of the request. A success is 10 JANUS and a transaction the address page can show. Store that hash if you are automating a demo, and do not store the destination's seed beside it. The demo response, when no signer is configured, must be visibly a demo so a test harness does not treat it as a payment.",
    "kind": "technical"
  },
  {
    "id": "t69",
    "title": "WAL and the gate row",
    "text": "The explorer database uses write-ahead logging so a reader can load pages while a sync is writing blocks. The gate row is in that same database. A close and an open are ordinary commits. They do not need a private table engine, and they should not be written beside the process in a file the restart does not see. After a commit, a new request must observe the new flag. The in-memory session list is the only gate-related state that a restart is allowed to forget. Application decisions are commits in the same sense. A crash between the click and the commit must leave the row pending, so the operator can click again. A crash after the commit must leave the decided status, so the operator's second click gets the not-waiting error rather than a double story. Test the flag with a fresh request, not with a variable you set in the same process and forgot to persist.",
    "kind": "technical"
  },
  {
    "id": "t70",
    "title": "Search has to classify the paste",
    "text": "The search box receives one string and must decide whether it is a block number, a transaction hash, or an address. A decimal integer in range is a block number, with the sparse-slot caveat. A JAN prefix plus 40 hex characters is an address. A long hex hash is a transaction or a block hash, and the lookup order should be deterministic so the same paste always takes the same path. Ambiguous strings should miss cleanly rather than return a nearby object. Reject address-like strings that are the wrong width with an error that says the account is 20 bytes. A silent trim is worse than a miss, because it can pay the wrong account in a client that copies the search behavior. The classifier is part of the public API, not only the form. Anything that shares the search endpoint inherits it.",
    "kind": "technical"
  },
  {
    "id": "t71",
    "title": "Holders are an index, not a proof of personhood",
    "text": "The holders endpoint lists addresses with a remaining balance. It is derived from the ledger the explorer has indexed. It does not attest that a key is online, that a person exists, or that the address can sign. A balance can belong to the setup account, the faucet, a validator bond, or a spending account whose phrase is in a drawer. Rank by balance if you want a table. Do not rank by importance. Pagination and a limit matter once the testnet has more than a handful of addresses. The genesis picture is small. A faucet that has paid for a week is less small. Build the page for a list, not for two rows. A zero balance does not need to stay on the page. Holders means still holding.",
    "kind": "technical"
  },
  {
    "id": "t72",
    "title": "Validator rows the API already has",
    "text": "A validator entry the explorer serves includes the public key length, the stake, and a status. On this testnet the public key is 2,592 bytes and the genesis stake displays as the bond those seats locked. Status active means the seat is in the set the node is reporting. The API is a view of the node, not a second consensus. If the node is down, the honest response is that the view is unavailable, not a cached set presented as live. The public key in that payload is the full key the node knows. The application desk's truncated key is a different view, for pending humans, and should not be substituted into the validator list to save space. Two genesis validators are the expected fixture and the expected production start. A larger list means later seats actually bonded.",
    "kind": "technical"
  },
  {
    "id": "t73",
    "title": "Block page fields worth keeping apart",
    "text": "A block page should show the number, the hash, the parent, the time, the proposer, the transactions, the base fee, the tip, and whether an ergon was included. Burned base fee and returned base fee should not share a label. Minted JANUS should name the 17 and the 3 separately when both exist. A single fee field is how the conditional burn becomes invisible. Gas used and gas limit, if the client exposes them, are capacity figures. They are not the JANUS fee. A reader who adds them to the tip will get a nonsense cost. Label units on the page, in JANUS or in gas, and do not make the reader guess. The fixture tests check a known burn of 0.000021 JANUS on a known transfer. Keep that assertion, and keep a second assertion for the refund regime if the fixture supply is under the floor.",
    "kind": "technical"
  },
  {
    "id": "t74",
    "title": "Transaction page is the nonce story",
    "text": "An address page lists the transactions that touch the account, which is the practical way to see the nonce sequence. The next spend must use the next nonce the node expects. A wallet that caches a nonce at open and then lets the user send twice from two tabs will collide, and one of the sends will fail. Refresh the nonce at sign time. The page should show value, fee, and receipt status as separate columns. A failed receipt still consumed the nonce if it was included. A not-found hash consumed nothing. Those are the two cases a wallet has to explain in different words. Because the RPC is local, the wallet on the explorer is the client that can ask. A remote script is not, unless it is running on the machine.",
    "kind": "technical"
  },
  {
    "id": "t75",
    "title": "Workshop compiler output is not chain state",
    "text": "Compiling a contract in the browser produces bytecode and metadata in the page. That output is not deployed, has no address, and will vanish on refresh if the user does not save it. Deployment is a spending-key transaction on chain 36530. Only the receipt creates an address worth sharing. The workshop page exists so a person can compile without installing a toolchain. It is not a hosting service for source, and it is not a review. If the gate is closed, the page is replaced and the send path is rejected. Opening a cached copy of the compiler from a service worker would be a bug if it could still send. The send has to check the gate on the server, not only hide the button. Source in the compiler is the user's. Do not log it on the server as a side effect of a future endpoint.",
    "kind": "technical"
  },
  {
    "id": "t76",
    "title": "Ergon page should not ask for a signature",
    "text": "The search itself needs no JANUS signature. It needs the chain id, the slot, the parent, a payout address, and a nonce, and it needs the tag and the work text. A page that demands the spending phrase before it will hash has misunderstood the split. The phrase is for spending the 17 JANUS later, from the payout address, if the answer is included. Until then the finder can search with only the public fields. Submitting the answer is the step that touches the node. That submission is a write, and the gate can refuse it. The hashing can happen in the browser either way. A refused submission leaves the finder with a stale puzzle, not with a broken key. One answer per block means the page should also make the current parent obvious, so the user can see their puzzle expire.",
    "kind": "technical"
  },
  {
    "id": "t77",
    "title": "Difficulty is an input, not a trophy",
    "text": "Read difficulty at the start of a search round and pass it into the target check. The genesis value is 262,144. A round that runs long enough for the chain to move should be abandoned because the parent moved, not because you want to grind a harder personal best. There is no scoreboard. There is an inclusion or there is not. Log the difficulty you used next to a rejected share. A rejection at the wrong target looks like a stale parent if you do not record both. They are different bugs, and only one of them is fixed by refreshing faster. Do not let a user type a weaker difficulty to get a comforting hit. The node will not honor a target the user invented.",
    "kind": "technical"
  },
  {
    "id": "t78",
    "title": "Payout address formatting inside the preimage",
    "text": "The payout address inside the ergon is the 20-byte account, not the three display letters. Hashing the ASCII JAN prefix into the preimage, if the protocol hashed the raw account, would produce a nonce the node rejects. Confirm which encoding the running client uses and test a known answer against it rather than guessing from the display. The human-facing form remains JAN plus 40 hex characters. The hashed form is whatever the work definition says, and the work definition is janus-work-v1 plus the tag JANUS1 plus the fields. A miner that lets the user paste either JAN or 0x should normalize to the bytes before hashing, and should show the JAN form back, so the user can see where 17 JANUS would land. A mismatch here is silent. The hash still looks random. Only inclusion fails.",
    "kind": "technical"
  },
  {
    "id": "t79",
    "title": "Slot time is approximate on purpose",
    "text": "About ten seconds is the slot. Clients should not assert that two blocks are exactly ten seconds apart, and they should not treat a twelve-second gap as a fault. Missed slots make the gap larger by whole slots. A monitor that pages a human every time an interval exceeds ten seconds will page on ordinary misses, which are a protocol outcome, not an outage. Page when the produced head stops advancing for a stretch that is long compared with the epoch, or when the explorer itself stops answering. Those are operator problems. A single empty slot is a proposer problem, visible on the block list, and it does not require a genesis refresh. The epoch of eight slots is the unit for admissions. It is not a heartbeat you need to alert on.",
    "kind": "technical"
  },
  {
    "id": "t80",
    "title": "Eight admissions, counted at the epoch",
    "text": "The admission cap is eight new validators per epoch, not eight per slot and not eight pending applications. The application table can hold more pending rows than the epoch will admit. Approval of a ninth row in the same epoch does not push the beacon past the cap. The beacon enforces the cap. The desk does not. An operator can approve faster than the chain can seat, and the bond still has to be in place. Tooling should show pending count and active count as different numbers. The active count starts at two. The pending count starts at zero. Mixing them is how a status report claims a dozen validators while the explorer shows the genesis pair. Ejections are not limited by the same eight. Do not reuse the counter.",
    "kind": "technical"
  },
  {
    "id": "t81",
    "title": "Ejection does not refund through the desk",
    "text": "Falling through 20,000 JANUS of effective balance removes the seat. It is a consensus transition. It does not create an explorer event the desk has to approve, and it does not route coins to the operator wallet. Whatever the protocol does with the remaining balance is the protocol's rule, not a manual payout on the application row. The application row, if one exists, stays in whatever status it had. Do not overload rejected to mean ejected. Rejected means a human said no before the seat existed. A client that wants to show ejection should read the validator set from the node and notice who disappeared, then confirm the balance condition. Guessing from a missed slot will mark every brief outage as an ejection. The entry line and the exit line stay 40,000 and 20,000. Display both.",
    "kind": "technical"
  },
  {
    "id": "t82",
    "title": "No peer port is a feature flag",
    "text": "This deployment has no public peer port because it is one machine. A client configured to dial out for peers will sit in a retry loop and look broken. Configure it to the local chain, or do not run it off the machine. The explorer is the remote read path. It is enough for balances, blocks, and the validator set. Opening a peer port later is a deliberate change to the threat model, not a checkbox in a getting-started guide. Until that change exists, posts and docs should say the node does not take peers from the internet. The sentence is a specification. Local processes still talk to each other over loopback. That is not peering. That is the machine talking to itself.",
    "kind": "technical"
  },
  {
    "id": "t83",
    "title": "Three processes, three failure modes",
    "text": "If blocks stop, the execution client, the beacon, and the signer are different suspects. The execution client can be up while the signer is not, which looks like empty slots. The beacon can be up while the explorer is down, which looks like a website outage and is not a chain outage. The explorer can be up against a dead node, which looks like errors on the pages. Read which port answers before restarting all three. The public proxy only knows the explorer port. A bad gateway on the domain points at the explorer process, not at genesis. Restarting the chain for a bad gateway is the wrong repair, and refreshing genesis for a bad gateway is a destructive wrong repair. The status command on the machine tells you whether the head is moving. Use it before you use anything that deletes data.",
    "kind": "technical"
  },
  {
    "id": "t84",
    "title": "A bad gateway is the proxy",
    "text": "The public site for the explorer proxies to 127.0.0.1:8787. A bad gateway means that process is not accepting connections. The unit runs as the chain user, with its working directory on the explorer, and it should be restarted as a service, not by a second copy in a shell that then fights the service for the port. Two explorers on one port is a confusing outage. Confirm the local port answers before you touch the proxy config. If the local port answers and the domain does not, the proxy is the layer to read. If the local port refuses, the process is the layer to read. The certificate and the domain were already in place when the pages worked. Leave the loopback binds alone while you do that. The repair for a down explorer is not to publish 8545.",
    "kind": "technical"
  },
  {
    "id": "t85",
    "title": "Deploy order for an explorer change",
    "text": "Update the code on the machine, then restart the explorer service. Sessions drop. The gate flag and the application rows remain. Sign in again with the operator wallet if you need the desk. Confirm a public page renders, confirm the head matches the node, and confirm the admin page still demands the wallet. Then, if you meant to, exercise the gate on a throwaway message and open it again. Do not restart the execution client as part of an HTML change. Do not regenerate genesis. Do not rotate the faucet seed because the stylesheet changed. The faucet is a different service on a different port, and it should keep running across an explorer restart so claims still work when the new process comes up. The site at the other domain is a separate pull. Shipping the explorer does not ship the manual, and shipping the manual does not restart the node.",
    "kind": "technical"
  },
  {
    "id": "t86",
    "title": "Static drafts and local completion",
    "text": "Completed-post marks live in the browser's local storage under a key for this site. Another browser, or a cleared browser, shows every draft as unused. That is acceptable because the marks are a personal checklist, not a publication record. The posts themselves are a script file. Editing a draft means editing the file and deploying the site. The desk does not have a save-the-prose endpoint, and it should not grow one that writes to the public site from a cookie the static host cannot check. Copy puts the title, a blank line, and the body on the clipboard. It does not open X and it does not shorten the text. Some drafts are longer than a single short post. Cutting them is an editorial step, done by a person, after the copy. Search filters the title and the body of the current tab. It does not search the other tabs, so a missing draft may simply be on the technical list or already marked complete.",
    "kind": "technical"
  },
  {
    "id": "t87",
    "title": "Link fields start empty and stay local",
    "text": "The site desk stores six strings: a contract address, X, Telegram, GitHub, Discord, and YouTube. Empty is the honest initial value. A future contract address is typed by the operator into that browser. It is not fetched from the chain, because this chain does not hold that contract, and it is not seeded with a plausible address, because a plausible address would be a lie. Visitors to the public site do not see these strings unless someone later puts them in the public pages on purpose. Treat the fields as notes. A typo in a contract address, saved locally, can still be copied into a public post by mistake. Read it back from the field before you publish. The desk will not checksum it for you. Clearing the browser clears the notes. There is no server copy to restore.",
    "kind": "technical"
  },
  {
    "id": "t88",
    "title": "Fixture chain id must be 36530",
    "text": "The self-test asserts chain id 36530, JAN addresses on fee recipients, and the public pages answering. A refactor that points the fixture at a different id will pass a careless assertion and fail the moment it meets the real node. Keep the id in the test explicit. Keep the address prefix explicit. A fixture that uses a convenient 0x address for a Janus account is testing a chain you are not shipping. The known transfer in the fixture checks value, receipt status, and the base fee amount. Those are display contracts. If you change the fee formatter, update the assertion in the same change and look at a real receipt on the explorer afterwards. Formatter bugs are quiet and public. The banned-word scan over the static files is part of the same test. A new page is not done until that scan is clean.",
    "kind": "technical"
  },
  {
    "id": "t89",
    "title": "Word scan and the wallet exception",
    "text": "The explorer's static scan rejects a list of old names in HTML, scripts, styles, and pictures, with a narrow exception for the wallet bundle that still contains library strings. New pages do not get that exception. The operator page, its script, and the closed screen have to pass the scan. The site has the same duty in spirit. Drafts must not revive those names to explain history. Explain Janus with Janus words: chain 36530, JANUS, JAN, ML-DSA-87, ergon, janusprivacy. If a dependency update pulls a forbidden string into a file the scan sees, pin or wrap the dependency. Do not weaken the scan to land the update. The scan is how the public surface stays one project. The door-key code uses ordinary browser-wallet terms. Those terms are not the forbidden list. Keep them in the login module and out of the marketing copy where they would be easy to misunderstand as the chain's own signatures.",
    "kind": "technical"
  },
  {
    "id": "t90",
    "title": "Bytes on the wire for a validator proof",
    "text": "Plan for 2,592 bytes of public key and 4,627 bytes of signature on the validator path, every proposal, from the standard parameter set. Compression is not part of the consensus rule. A transport that gzips the connection can still save bandwidth, and the verifier still has to see the original lengths after decompression. Reject early when the lengths are wrong. A wrong length will not become right in the lattice check, and failing fast keeps a bad peer, if you ever have peers, from wasting the slot. The spending path is the same scheme from a 51-byte seed. Store seeds as 51 bytes or as the 36-word form, not as a validator secret with a different envelope. Mixing the envelopes is the operational bug the two-key design cannot save you from if you ignore the lengths. Log lengths on failure. They are not secret.",
    "kind": "technical"
  },
  {
    "id": "t91",
    "title": "36 words are a rendering of 51 bytes",
    "text": "The spending seed is 51 bytes. The 36 words are a rendering of those bytes for a person to write down. They are not 36 separate secrets and they are not a validator mnemonic from a different ecosystem. Restoring the account means restoring every word, in order, and the passphrase if one was set. A missing word is a missing seed, not a prompt for the explorer to guess. The hex form, 0x and 102 hex characters, is the same seed. A backup of both is a backup of one secret written twice. Store one, carefully. The wallet shows them at creation so you can write them down. It should not show them again on every visit. The validator secret does not have this rendering in the browser, because it is not in the browser.",
    "kind": "technical"
  },
  {
    "id": "t92",
    "title": "Passphrase is local and unrecoverable",
    "text": "If the wallet offers a passphrase on top of the 36 words, that passphrase is an extra input to restoring the account. The chain does not store it, the explorer database does not store it, and the operator desk cannot reset it. A lost passphrase with a saved phrase is a lost account, in the ordinary way of local encryption. Choose one you can keep, or do not set one on a test account whose whole balance is 10 JANUS from the faucet. Do not send the passphrase to the faucet, to the apply form, or to anyone offering to help you debug a claim. A claim needs the address, which is public. The same refusal covers the operator's browser-wallet password. The desk never asks for it. The wallet extension asks for it, on the operator's machine, to itself.",
    "kind": "technical"
  },
  {
    "id": "t93",
    "title": "Gas figures are not JANUS figures",
    "text": "If a block exposes gas used and gas limit, those numbers measure computation, not the coin. The coin movements are the value, the base fee, the tip, and any ergon mint. Adding gas to JANUS is a unit error. The plain transfer's cost of 0.000021 JANUS already has the gas schedule baked into it at 1 gwei. You do not multiply by gas a second time when you display that fee. A contract deployment will use more gas than a plain transfer, so its base fee at the same gas price will be larger than 0.000021 JANUS. Say that, rather than promising every transaction costs the transfer price. The starting price is 1 gwei. The gas is whatever the transaction does. Label the columns. The fixture's 0.000021 assertion is for the plain transfer it actually included.",
    "kind": "technical"
  },
  {
    "id": "t94",
    "title": "Cap check uses counted supply",
    "text": "The mint check and the burn check both read counted supply, and they answer different questions. The burn check asks whether supply is above 500,000,000. The mint check asks whether adding this ergon's new coins would pass 1,000,000,000. A block can be in the burn regime and still under the cap. A block cannot mint its way through the cap in the name of the burn having room. Implement them as two predicates with two constants, not as one band. Genesis supply equals the burn line, so the chain starts with burn off and cap room of 500,000,000. The first included ergon turns burn on, if the full mint lands, because supply moves above the line. A test that includes one answer and then transfers should see a burn on the transfer and a mint on the block. Order the assertions so the transfer is not the block that mined. Off-by-one at the line is the bug. At exactly 500,000,000 the base fee returns. Above it, the base fee burns.",
    "kind": "technical"
  },
  {
    "id": "t95",
    "title": "Do not synthesize a halving",
    "text": "The published schedule is the first four years at 17 JANUS and 3 JANUS for an included answer. What happens after that window is a rule you should read from the client when you are in that window, not a halving you invent because other work chains halve. A chart that draws a halving curve is fan fiction. A post that announces a halving date is a false specification. The cap, by contrast, is specified. 1,000,000,000 JANUS, with genesis occupying half and the ergon allowed to create the other half. That is enough chart for the supply. Flat at the cap is the ending, not a dramatic drop to zero. If you graph anything, graph included answers against the cap, and stop at the cap.",
    "kind": "technical"
  },
  {
    "id": "t96",
    "title": "Fork constant beside the chain id",
    "text": "Log 0x10000038 next to 36530 in any client banner you control. Operators comparing two data directories need both, because either mismatch is enough to refuse the head. The explorer does not have to print the fork on the public bar. The public bar prints the chain id, which is the number a visitor can use. The fork is for people running the process. A document that mentions only the chain id is fine for a reader. A runbook that mentions only the chain id is incomplete for an operator. Put the fork in the runbook next to the ports that must stay closed. Do not encode the fork as a JAN address, a difficulty, or a supply figure. It is a rule-set identifier. It looks like a small hex constant because it is one.",
    "kind": "technical"
  },
  {
    "id": "t97",
    "title": "Status on the machine is a block number",
    "text": "The operator's status command asks the local node how far it has got. A block number other than zero means blocks are being saved. That is the check after any restart of the chain processes. It is not a check that requires a seed, a password, or a screenshot of a keystore. The explorer's head should agree with it once the explorer has indexed. If the explorer is behind, wait for the indexer or look at the process, and do not conclude the chain is at the explorer's number if the node says otherwise. The website's old dated record of block 50 is not a status command. Do not compare the node with October and call a difference drift. The node moved on. The sentence on the site is there to retire that number. Public evidence remains the explorer. Operator evidence remains the local status. They should match, and the node wins if they do not.",
    "kind": "technical"
  },
  {
    "id": "t98",
    "title": "Index lag is not a reorg story",
    "text": "The explorer indexes the node in the background. A freshly restarted explorer can show an older head for a short while and then catch up. That lag is not a reorg, not a second chain, and not a reason to refresh genesis. Refreshing genesis discards blocks. Lag discards nothing. The repair for lag is to let the indexer run, or to fix the indexer, while the node keeps its data. A gate check during lag still works, because the gate is local to the explorer database and does not depend on the head. Applications are the same. You can approve a row while the head is catching up. You still have not staked anyone. Tell operators, in the runbook, the difference between behind and broken. Behind finishes. Broken stays at the same height on the node itself.",
    "kind": "technical"
  },
  {
    "id": "t99",
    "title": "One write, one gate check, one error string",
    "text": "Use a single closed error string for every refused write, so a client can branch on it. The public pages use a separate closed screen for humans. Do not make the human screen the only signal, and do not make each endpoint invent its own wording for the same flag. Faucet, apply, ergon, and raw submission should agree. A monitor can then tell a closure from a faucet policy refusal, because the policy refusal has its own sentence about the cap, the address, or the bond. Keep the string stable. Translating it per request makes the branch impossible. The optional closed message on the HTML screen is the place for human nuance. The error string is the place for a constant. Test one write of each kind under the flag. A single faucet test does not prove the ergon path checks the gate.",
    "kind": "technical"
  },
  {
    "id": "t100",
    "title": "Same address, two desks, two threats",
    "text": "Both desks lock to one browser-wallet address, and the threats differ. On the explorer, a forged login can close the public site or decide applications, so the server recovers the signature and keeps the session. On the static site, a forged login can only show drafts that are already in a public script, so the check is local and the signature is a prompt, not a proof anyone else relies on. Spending the operator's browser wallet is a third threat, handled by that wallet's own password, and neither desk asks to move those coins. Do not unify these by putting the site behind the explorer login. They are different hosts. Do not unify them by dropping the explorer check down to a local compare. The explorer can move a public switch. Document the operator address once, and expect it in checksum form in prose and in lowercase in comparisons.",
    "kind": "technical"
  }
];
