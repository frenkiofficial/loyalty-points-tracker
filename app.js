// Built by @frenkiofficial — https://github.com/frenkiofficial
"use strict";
const K_TIERS = ["All", "Bronze", "Silver", "Gold"];
let kMembers = [];
let kFilter = "All";
let kQuery = "";
let kSelectedId = null;
let kSampleUsed = false;

function kTier(points) {
  let current = DATA.tiers[0];
  for (const t of DATA.tiers) { if (points >= t.min) current = t; }
  return current.name;
}
function kTierInfo(points) {
  const tiers = DATA.tiers;
  let idx = 0;
  for (let i = 0; i < tiers.length; i++) { if (points >= tiers[i].min) idx = i; }
  const current = tiers[idx];
  const next = tiers[idx + 1] || null;
  const progress = next ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100)) : 100;
  return { current, next, progress, toNext: next ? next.min - points : 0 };
}
function kEarnPoints(amount) { return Math.round(amount * DATA.pointsPerDollar); }
function kTotals(members) {
  return {
    members: members.length,
    points: members.reduce((s, m) => s + m.points, 0),
    gold: members.filter(m => kTier(m.points) === "Gold").length,
    redeemed: members.reduce((s, m) => s + m.redeemed, 0)
  };
}
function kVisible(members, filter, query) {
  const q = query.trim().toLowerCase();
  return members.filter(m =>
    (filter === "All" || kTier(m.points) === filter) &&
    (!q || m.name.toLowerCase().includes(q)));
}
function kCanRedeem(member, reward) { return member.points >= reward.cost; }
function kRewardById(id) { return DATA.rewards.find(r => r.id === id); }

if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  function render() {
    const t = kTotals(kMembers);
    $("statMembers").textContent = t.members;
    $("statPoints").textContent = t.points.toLocaleString("en-US");
    $("statGold").textContent = t.gold;
    $("statRedeemed").textContent = t.redeemed;
    $("filters").innerHTML = K_TIERS.map(f =>
      '<button class="chip' + (f === kFilter ? " active" : "") + '" data-filter="' + f + '">' + f + "</button>").join("");
    document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => { kFilter = c.dataset.filter; render(); }));
    const list = kVisible(kMembers, kFilter, kQuery).slice().sort((a, b) => b.points - a.points);
    $("countLine").textContent = list.length + " of " + kMembers.length + " members shown";
    $("list").innerHTML = list.length ? list.map(m => {
      const info = kTierInfo(m.points);
      return '<button class="row' + (m.id === kSelectedId ? " selected" : "") + '" data-id="' + m.id + '">' +
        '<span class="pts">' + m.points.toLocaleString("en-US") + '<small>pts</small></span>' +
        '<span class="who"><strong>' + m.name + "</strong><small>" + m.visits + " visits · joined " + m.joined + "</small></span>" +
        '<span class="bar"><i style="width:' + info.progress + '%"></i></span>' +
        '<span class="badge b-' + kTier(m.points).toLowerCase() + '">' + kTier(m.points) + "</span></button>";
    }).join("") : '<p class="empty">No members match this filter.</p>';
    document.querySelectorAll(".row").forEach(el => el.addEventListener("click", () => { kSelectedId = el.dataset.id; render(); }));
    const m = kMembers.find(x => x.id === kSelectedId);
    if (!m) { $("detail").innerHTML = '<p class="empty">Select a member to see points, tier progress and rewards.</p>'; return; }
    const info = kTierInfo(m.points);
    $("detail").innerHTML =
      "<h2>" + m.name + "</h2>" +
      '<p class="sub">' + m.id + " · " + m.visits + " visits · member since " + m.joined + "</p>" +
      '<p class="bigpts">' + m.points.toLocaleString("en-US") + ' <span>points</span></p>' +
      '<p class="tierline"><span class="badge b-' + info.current.name.toLowerCase() + '">' + info.current.name + "</span> " + info.current.perk + "</p>" +
      '<div class="progress"><i style="width:' + info.progress + '%"></i></div>' +
      '<p class="progresslabel">' + (info.next ? info.toNext + " points to " + info.next.name + " (" + info.progress + "%)" : "Top tier reached — enjoy the Gold perks.") + "</p>" +
      '<h3>Earn points</h3>' +
      '<div class="earn"><input id="purchaseAmt" type="number" min="1" step="0.01" value="12.50" aria-label="Purchase amount in dollars"><span>$ purchase = <strong id="earnPreview">' + kEarnPoints(12.50) + " points</strong></span></div>" +
      '<button class="primary" id="earnBtn">Add purchase</button>' +
      "<h3>Redeem a reward</h3>" +
      DATA.rewards.map(r =>
        '<div class="reward"><span><strong>' + r.name + "</strong><small>" + r.cost + " points</small></span>" +
        '<button class="ghost redeem" data-reward="' + r.id + '"' + (kCanRedeem(m, r) ? "" : " disabled") + ">Redeem</button></div>").join("") +
      '<p class="note" id="actionNote"></p>';
    const amt = $("purchaseAmt");
    amt.addEventListener("input", () => {
      const v = parseFloat(amt.value);
      $("earnPreview").textContent = (isNaN(v) || v <= 0 ? 0 : kEarnPoints(v)) + " points";
    });
    $("earnBtn").addEventListener("click", () => {
      const v = parseFloat(amt.value);
      if (isNaN(v) || v <= 0) return;
      const earned = kEarnPoints(v);
      m.points += earned; m.visits += 1;
      render();
      const n = $("actionNote");
      if (n) n.textContent = "+" + earned + " points for " + m.name + " — new balance " + m.points.toLocaleString("en-US") + ".";
    });
    document.querySelectorAll(".redeem").forEach(btn => btn.addEventListener("click", () => {
      const r = kRewardById(btn.dataset.reward);
      if (!kCanRedeem(m, r)) return;
      m.points -= r.cost; m.redeemed += 1;
      render();
      const n = $("actionNote");
      if (n) n.textContent = m.name + " redeemed “" + r.name + "” for " + r.cost + " points — balance " + m.points.toLocaleString("en-US") + ".";
    }));
  }
  document.addEventListener("DOMContentLoaded", () => {
    kMembers = DATA.members.map(m => Object.assign({}, m));
    kSelectedId = "M-01";
    $("search").addEventListener("input", e => { kQuery = e.target.value; render(); });
    $("sampleBtn").addEventListener("click", () => {
      if (kSampleUsed) return;
      kSampleUsed = true;
      const sm = DATA.samplePurchase;
      const m = kMembers.find(x => x.id === sm.memberId);
      if (m) {
        const earned = kEarnPoints(sm.amount);
        m.points += earned; m.visits += 1;
        kSelectedId = m.id; render();
        const n = $("actionNote");
        if (n) n.textContent = "+" + earned + " points for " + m.name + " — new balance " + m.points.toLocaleString("en-US") + ".";
      }
      $("sampleBtn").textContent = "Sample purchase added ✓";
      $("sampleBtn").disabled = true;
    });
    $("resetBtn").addEventListener("click", () => {
      kMembers = DATA.members.map(m => Object.assign({}, m));
      kFilter = "All"; kQuery = ""; $("search").value = ""; kSelectedId = "M-01"; kSampleUsed = false;
      $("sampleBtn").textContent = "Add sample purchase ($12.50)"; $("sampleBtn").disabled = false;
      render();
    });
    render();
  });
}
if (typeof module !== "undefined") module.exports = { kTier, kTierInfo, kEarnPoints, kTotals, kVisible, kCanRedeem };
