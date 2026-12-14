const verify = document.querySelector("#verify");
const reset = document.querySelector("#disconnect");
const openThread = document.querySelector("#open-thread");
const accountStatus = document.querySelector("#account-status");
const threadStatus = document.querySelector("#thread-status");
const card = document.querySelector("#timeline-card");

verify.addEventListener("click", () => {
  accountStatus.textContent = "Demo identity verified: @demo_store.";
  verify.disabled = true;
  reset.hidden = false;
  openThread.disabled = false;
});

openThread.addEventListener("click", () => {
  threadStatus.textContent = "One synthetic one-to-one thread loaded.";
  card.hidden = false;
  openThread.disabled = true;
});

reset.addEventListener("click", () => {
  verify.disabled = false;
  reset.hidden = true;
  openThread.disabled = true;
  accountStatus.textContent = "Demo account disconnected.";
  threadStatus.textContent = "";
  card.hidden = true;
  verify.focus();
});
