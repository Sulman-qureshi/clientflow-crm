"use strict";
/* ClientFlow CRM — interactive demo preview.
   In the full MERN build this data comes from the Express REST API
   (see ../server). Here it is local sample data so the preview runs
   by simply opening index.html. */

const CLIENTS = [
  { name: "Ayesha Khan",    email: "ayesha@khantextiles.pk",   company: "Khan Textiles",      status: "Active",  value: 18400, last: "Today",     color: "avatar-rose" },
  { name: "Bilal Ahmed",    email: "bilal@techsol.io",         company: "TechSol",            status: "Active",  value: 12750, last: "Yesterday", color: "avatar-sky" },
  { name: "Sara Malik",     email: "sara@brightmedia.co",      company: "Bright Media",       status: "Lead",    value: 8200,  last: "2 days ago",color: "avatar-amber" },
  { name: "Omar Farooq",    email: "omar@farooqlogistics.com", company: "Farooq Logistics",   status: "Active",  value: 24100, last: "2 days ago",color: "avatar-teal" },
  { name: "Hina Shahid",    email: "hina@shahidfoods.pk",      company: "Shahid Foods",       status: "At Risk", value: 6900,  last: "6 days ago",color: "avatar-accent" },
  { name: "Daniel Reed",    email: "daniel@reedconsulting.com",company: "Reed Consulting",    status: "Lead",    value: 15300, last: "3 days ago",color: "avatar-green" },
  { name: "Fatima Noor",    email: "fatima@noorinteriors.pk",  company: "Noor Interiors",     status: "Active",  value: 9800,  last: "4 days ago",color: "avatar-rose" },
  { name: "Usman Tariq",    email: "usman@tariqbuilders.pk",   company: "Tariq Builders",     status: "Lead",    value: 11200, last: "5 days ago",color: "avatar-sky" }
];

const PIPELINE = [
  { stage: "New Lead",    deals: 12, value: 48200, pct: 100, color: "#7d9bb3" },
  { stage: "Qualified",   deals: 9,  value: 61400, pct: 78,  color: "#5f8a8b" },
  { stage: "Proposal",    deals: 8,  value: 58900, pct: 62,  color: "#2f6f6a" },
  { stage: "Negotiation", deals: 5,  value: 31700, pct: 44,  color: "#7a5c48" },
  { stage: "Closing",     deals: 3,  value: 12700, pct: 28,  color: "#4c7a57" }
];

const TASKS = [
  { title: "Call Ayesha Khan about renewal",       meta: "10:30 AM · Khan Textiles",   prio: "high", done: true },
  { title: "Send proposal to Reed Consulting",     meta: "12:00 PM · $15,300 deal",    prio: "high", done: true },
  { title: "Follow up with Hina Shahid (at risk)", meta: "2:00 PM · Shahid Foods",     prio: "med",  done: false },
  { title: "Prepare Q1 pipeline report",           meta: "3:30 PM · Internal",         prio: "med",  done: false },
  { title: "Demo call with Bright Media",          meta: "4:15 PM · Sara Malik",       prio: "low",  done: false },
  { title: "Update deal stages for closing week",  meta: "5:00 PM · Pipeline",         prio: "low",  done: false }
];

const REVENUE = {
  labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  current: [42, 48, 45, 56, 61, 58, 67, 72, 69, 79, 86, 94],
  previous: [35, 38, 41, 40, 47, 50, 49, 55, 58, 60, 66, 71]
};

const $ = (sel) => document.querySelector(sel);
const money = (n) => "$" + n.toLocaleString("en-US");
const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const STATUS_BADGE = { "Active": "badge-green", "Lead": "badge-accent", "At Risk": "badge-red" };

let activeStatus = "all";
let searchTerm = "";

function renderClients() {
  const rows = CLIENTS.filter((c) => {
    const matchesStatus = activeStatus === "all" || c.status === activeStatus;
    const haystack = (c.name + " " + c.company + " " + c.email).toLowerCase();
    return matchesStatus && haystack.includes(searchTerm);
  });
  $("#clientRows").innerHTML = rows.map((c) => `
    <tr>
      <td><div class="client-cell"><div class="avatar ${c.color}">${initials(c.name)}</div>
        <div><div class="client-name">${c.name}</div><div class="client-email">${c.email}</div></div></div></td>
      <td>${c.company}</td>
      <td><span class="badge ${STATUS_BADGE[c.status]}">${c.status}</span></td>
      <td class="money">${money(c.value)}</td>
      <td class="muted">${c.last}</td>
    </tr>`).join("");
  $("#emptyState").hidden = rows.length > 0;
  $("#clientCount").textContent = `Showing ${rows.length} of 128 clients`;
}

function renderPipeline() {
  $("#pipelineStages").innerHTML = PIPELINE.map((s) => `
    <div class="stage-row">
      <div class="stage-name">${s.stage}</div>
      <div class="stage-track"><div class="stage-fill" style="width:${s.pct}%;background:${s.color}"></div></div>
      <div class="stage-meta"><b>${s.deals}</b> · ${money(s.value)}</div>
    </div>`).join("");
}

function renderTasks() {
  $("#taskList").innerHTML = TASKS.map((t, i) => `
    <li class="task-item ${t.done ? "done" : ""}">
      <input type="checkbox" data-task="${i}" ${t.done ? "checked" : ""} aria-label="Mark task done">
      <div>
        <div class="task-title">${t.title}</div>
        <div class="task-meta"><span class="prio prio-${t.prio}">${t.prio}</span><span>${t.meta}</span></div>
      </div>
    </li>`).join("");
  const done = TASKS.filter((t) => t.done).length;
  const pct = Math.round((done / TASKS.length) * 100);
  $("#taskSummary").textContent = `${done} of ${TASKS.length} completed`;
  $("#taskPct").textContent = pct + "%";
  $("#taskProgress").style.width = pct + "%";
  document.querySelectorAll("[data-task]").forEach((box) => {
    box.addEventListener("change", () => {
      TASKS[Number(box.dataset.task)].done = box.checked;
      renderTasks();
    });
  });
}

function renderChart(months) {
  const svg = $("#revenueChart");
  const W = 720, H = 240, padL = 38, padR = 10, padT = 14, padB = 28;
  const labels = REVENUE.labels.slice(12 - months);
  const current = REVENUE.current.slice(12 - months);
  const previous = REVENUE.previous.slice(12 - months);
  const max = 100;
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(months - 1, 1);
  const y = (v) => padT + (1 - v / max) * (H - padT - padB);
  const line = (data) => data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line(current)} L${x(months - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;

  let grid = "";
  [0, 25, 50, 75, 100].forEach((v) => {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${W - padR}" y2="${y(v)}" stroke="#e9e1d2" stroke-width="1"/>
             <text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="10.5" fill="#8a8378">$${v}k</text>`;
  });
  const xLabels = labels.map((l, i) =>
    `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#8a8378">${l}</text>`).join("");
  const dots = current.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="#fffdf8" stroke="#2f6f6a" stroke-width="2"/>`).join("");

  svg.innerHTML = `
    
    ${grid}
    <path d="${area}" fill="#2f6f6a" fill-opacity="0.12"/>
    <path d="${line(previous)}" fill="none" stroke="#b9b3a6" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>
    <path d="${line(current)}" fill="none" stroke="#2f6f6a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}${xLabels}`;
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { el.hidden = true; }, 3200);
}

/* Interactions */
$("#globalSearch").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderClients();
});
$("#statusFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#statusFilters .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeStatus = btn.dataset.status;
  renderClients();
});
$("#rangeToggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".seg");
  if (!btn) return;
  document.querySelectorAll("#rangeToggle .seg").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderChart(Number(btn.dataset.range));
});
$("#exportBtn").addEventListener("click", () => {
  const csv = "Name,Email,Company,Status,Deal Value\n" +
    CLIENTS.map((c) => [c.name, c.email, c.company, c.status, c.value].join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url; a.download = "clientflow-clients-demo.csv"; a.click();
  URL.revokeObjectURL(url);
  toast("Client list exported as CSV (demo).");
});

const backdrop = $("#modalBackdrop");
const closeModal = () => { backdrop.hidden = true; };
$("#addClientBtn").addEventListener("click", () => { backdrop.hidden = false; });
$("#modalClose").addEventListener("click", closeModal);
$("#modalCancel").addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
$("#addClientForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  CLIENTS.unshift({
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    company: data.get("company").trim(),
    status: data.get("status"),
    value: Number(data.get("value")) || 0,
    last: "Just now",
    color: "avatar-accent"
  });
  closeModal();
  e.target.reset();
  renderClients();
  toast("Client added to the demo list.");
});

renderClients();
renderPipeline();
renderTasks();
renderChart(12);
