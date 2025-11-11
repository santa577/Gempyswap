const STAKING_CONTRACT = "ALAMAT_KONTRAK_HASIL_DEPLOY"; // ganti setelah deploy

const stakingABI = [
  "function stake(uint _amount) external",
  "function unstake() external",
  "function claimReward() external",
  "function getPendingReward(address _user) external view returns (uint)",
];

let stakingContract;

async function initStaking() {
  if (!provider) provider = new ethers.providers.Web3Provider(window.ethereum);
  stakingContract = new ethers.Contract(STAKING_CONTRACT, stakingABI, signer);
}

// Tombol aksi
document.getElementById("stakeButton").addEventListener("click", async () => {
  await initStaking();
  const amount = document.getElementById("stakeAmount").value;
  const token = new ethers.Contract(TOKEN_ADDRESS, ["function approve(address,uint256)"], signer);
  const tx = await token.approve(STAKING_CONTRACT, ethers.utils.parseUnits(amount, TOKEN_DECIMALS));
  await tx.wait();
  const stakeTx = await stakingContract.stake(ethers.utils.parseUnits(amount, TOKEN_DECIMALS));
  await stakeTx.wait();
  alert("Stake successful!");
});

async function claimReward() {
  await initStaking();
  const tx = await stakingContract.claimReward();
  await tx.wait();
  alert("Reward claimed!");
}