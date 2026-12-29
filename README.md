# YouTube automation planner by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/youtube-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try YouTube automation on a fictional workshop recording. Build a proposed Shorts edit from timestamped highlights without uploading or modifying any video.

![YouTube automation planner showing the sample shorts edit list](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20youtube-automation) and mention `youtube-automation`.

## Try the example

The default 45-second budget fits four highlights totaling 42 seconds. The closer view overlaps the inking shot. Reduce the budget to 35 seconds, then reserve the final highlight to see which clip it displaces.

This rule takes the earliest non-overlapping clips that fit. Reserving the last highlight by start time gives it first priority. Display order stays chronological. This is a local editing exercise.

This independent example uses fictional data and runs entirely in your browser. It never reads an account, publishes content or contacts a live service. The examples describe this simulator’s rules. They do not represent platform requirements.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/youtube-automation/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("0-9 Intro\n14-28 Ink\n22-35 Close-up",45).used); // 23
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
