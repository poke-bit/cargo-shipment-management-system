const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cargo Shipment Management System — Web Prototype</title>
  <style>
    :root {
      --bg: #0b1120;
      --surface: #111827;
      --surface-2: #1e293b;
      --border: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #6366f1;
      --emerald: #10b981;
      --sky: #38bdf8;
      --amber: #f59e0b;
      --rose: #f43f5e;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg); color: var(--text); line-height: 1.5;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 24px 16px 48px; }
    header {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
      gap: 16px; padding-bottom: 16px; margin-bottom: 20px; border-bottom: 1px solid var(--border);
    }
    h1 { font-size: 1.45rem; font-weight: 700; }
    .subtitle { color: var(--muted); font-size: 0.85rem; margin-top: 2px; }
    button {
      cursor: pointer; border: 1px solid var(--border); background: var(--surface-2);
      color: var(--text); padding: 8px 14px; border-radius: 8px; font-size: 0.85rem; font-weight: 500;
    }
    button:hover { background: #2b3648; }
    button.primary { background: var(--accent); border-color: var(--accent); }
    button.danger { color: #fda4af; border-color: rgba(244, 63, 94, 0.35); }

    .kpi-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px; margin-bottom: 20px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px;
    }
    .kpi-label { font-size: 0.78rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-val { font-size: 1.55rem; font-weight: 700; margin-top: 4px; font-variant-numeric: tabular-nums; }

    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
    .tab.active { background: var(--accent); border-color: var(--accent); }

    .grid-2 { display: grid; grid-template-columns: 340px 1fr; gap: 20px; align-items: start; }
    @media (max-width: 880px) { .grid-2 { grid-template-columns: 1fr; } }

    .card h2 { font-size: 1rem; font-weight: 600; margin-bottom: 12px; }
    .field { margin-bottom: 10px; }
    label { display: block; font-size: 0.78rem; color: var(--muted); margin-bottom: 4px; }
    input, select {
      width: 100%; padding: 8px 10px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.88rem;
    }
    .err { color: #fda4af; font-size: 0.78rem; min-height: 18px; margin-bottom: 6px; }

    table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }
    th, td { text-align: left; padding: 9px 8px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-size: 0.74rem; text-transform: uppercase; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    .badge {
      display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; font-weight: 600;
    }
    .b-deliv, .b-paid { background: rgba(16, 185, 129, 0.15); color: var(--emerald); }
    .b-trans, .b-pick { background: rgba(56, 189, 248, 0.15); color: var(--sky); }
    .b-book, .b-pend { background: rgba(245, 158, 11, 0.15); color: var(--amber); }
    .b-canc { background: rgba(244, 63, 94, 0.15); color: var(--rose); }
    .hidden { display: none; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <h1>Cargo Shipment Management System</h1>
        <p class="subtitle">DBMS Web Prototype (CargoShipmentDB) · B. Karthik, B. Harshavardhan, K. Dhanush (CSE – Cyber Security, GCET)</p>
      </div>
      <button id="btnReset" class="danger">Reset Sample DB</button>
    </header>

    <section class="kpi-grid">
      <div class="card"><div class="kpi-label">Total Shipments</div><div class="kpi-val" id="kShip">0</div></div>
      <div class="card"><div class="kpi-label">Total Revenue (Active)</div><div class="kpi-val" style="color:var(--emerald)" id="kRev">Rs. 0</div></div>
      <div class="card"><div class="kpi-label">Payments Received</div><div class="kpi-val" style="color:var(--sky)" id="kPaid">Rs. 0</div></div>
      <div class="card"><div class="kpi-label">Total Cargo Weight</div><div class="kpi-val" id="kWeight">0 kg</div></div>
    </section>

    <div class="tabs">
      <button class="tab active" data-tab="shipments">Shipment_Details & Booking</button>
      <button class="tab" data-tab="tracking">Shipment_Tracking</button>
      <button class="tab" data-tab="payments">Customer_Payments</button>
      <button class="tab" data-tab="fleet">Vehicles, Cargo & Employees</button>
    </div>

    <div id="tab-shipments" class="grid-2">
      <section class="card">
        <h2>Book Shipment (Transaction)</h2>
        <form id="bookForm">
          <div class="field"><label for="bCust">Customer</label><select id="bCust"></select></div>
          <div class="field"><label for="bCargo">Cargo</label><select id="bCargo"></select></div>
          <div class="field"><label for="bSrc">Source Location</label><select id="bSrc"></select></div>
          <div class="field"><label for="bDst">Destination Location</label><select id="bDst"></select></div>
          <div class="field"><label for="bVeh">Vehicle</label><select id="bVeh"></select></div>
          <div class="field"><label for="bCost">Shipping Cost (Rs.)</label><input id="bCost" type="number" min="0" value="4500" required /></div>
          <div class="field">
            <label for="bPayMethod">Payment Method</label>
            <select id="bPayMethod"><option>UPI</option><option>Card</option><option>Cash</option><option>Bank Transfer</option></select>
          </div>
          <div class="err" id="bookErr"></div>
          <button type="submit" class="primary" style="width:100%;">START TRANSACTION & COMMIT</button>
        </form>
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
          <h2 style="margin:0;">VIEW: Shipment_Details</h2>
          <select id="statusFilter" style="width:auto;">
            <option value="ALL">All Statuses</option>
            <option>Booked</option><option>Picked Up</option><option>In Transit</option>
            <option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option>
          </select>
        </div>
        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Cargo</th><th>Route</th><th>Booking</th><th class="num">Cost</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody id="shipBody"></tbody>
          </table>
        </div>
      </section>
    </div>

    <div id="tab-tracking" class="card hidden">
      <h2>Shipment_Tracking Log</h2>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Tracking ID</th><th>Shipment ID</th><th>Current City</th><th>Status</th><th>Remarks</th></tr></thead>
          <tbody id="trackBody"></tbody>
        </table>
      </div>
    </div>

    <div id="tab-payments" class="card hidden">
      <h2>VIEW: Customer_Payments</h2>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Customer</th><th>Shipment ID</th><th class="num">Amount (Rs.)</th><th>Method</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="payBody"></tbody>
        </table>
      </div>
    </div>

    <div id="tab-fleet" class="grid-2 hidden">
      <section class="card">
        <h2>Vehicles</h2>
        <table>
          <thead><tr><th>Number</th><th>Type</th><th class="num">Capacity (kg)</th><th>Status</th></tr></thead>
          <tbody id="vehBody"></tbody>
        </table>
      </section>
      <section class="card">
        <h2>Cargo Inventory</h2>
        <table>
          <thead><tr><th>Cargo</th><th>Type</th><th class="num">Weight (kg)</th><th class="num">Qty</th></tr></thead>
          <tbody id="cargoBody"></tbody>
        </table>
      </section>
    </div>
  </div>

  <script>
    function seed() {
      return {
        customers: [
          { id: 1, name: "Rahul Sharma", phone: "9876543210", address: "Hyderabad" },
          { id: 2, name: "Priya Reddy", phone: "9876543211", address: "Bangalore" },
          { id: 3, name: "Arjun Kumar", phone: "9876543212", address: "Chennai" },
          { id: 4, name: "Sneha Patel", phone: "9876543213", address: "Mumbai" },
          { id: 5, name: "Vikram Singh", phone: "9876543214", address: "Delhi" },
          { id: 6, name: "Aditya Rao", phone: "9876543215", address: "Pune" }
        ],
        locations: [
          { id: 1, city: "Hyderabad" }, { id: 2, city: "Bangalore" }, { id: 3, city: "Chennai" },
          { id: 4, city: "Mumbai" }, { id: 5, city: "Delhi" }, { id: 6, city: "Pune" }
        ],
        vehicles: [
          { id: 1, number: "TS09AB1234", type: "Truck", cap: 5000, status: "Available" },
          { id: 2, number: "KA05CD5678", type: "Mini Truck", cap: 2000, status: "Available" },
          { id: 3, number: "TN10EF9012", type: "Container Truck", cap: 10000, status: "Available" },
          { id: 4, number: "MH12GH3456", type: "Van", cap: 1000, status: "Available" }
        ],
        cargo: [
          { id: 1, name: "Electronics", type: "Fragile", weight: 200, qty: 10 },
          { id: 2, name: "Furniture", type: "Heavy", weight: 500, qty: 5 },
          { id: 3, name: "Clothing", type: "General", weight: 100, qty: 50 },
          { id: 4, name: "Machinery", type: "Industrial", weight: 1500, qty: 2 },
          { id: 5, name: "Books", type: "General", weight: 80, qty: 100 },
          { id: 6, name: "Medical Equipment", type: "Fragile", weight: 300, qty: 4 }
        ],
        shipments: [
          { id: 1, cust: 1, cargo: 1, veh: 1, src: 1, dst: 2, book: "2026-10-20", exp: "2026-10-23", status: "In Transit", cost: 5000 },
          { id: 2, cust: 2, cargo: 2, veh: 2, src: 2, dst: 3, book: "2026-10-21", exp: "2026-10-25", status: "Booked", cost: 3500 },
          { id: 3, cust: 3, cargo: 3, veh: 3, src: 3, dst: 4, book: "2026-10-22", exp: "2026-10-26", status: "Delivered", cost: 2500 },
          { id: 4, cust: 4, cargo: 4, veh: 1, src: 4, dst: 5, book: "2026-10-23", exp: "2026-10-28", status: "Picked Up", cost: 8000 },
          { id: 5, cust: 5, cargo: 5, veh: 4, src: 5, dst: 1, book: "2026-10-24", exp: "2026-10-27", status: "Delivered", cost: 1500 },
          { id: 6, cust: 6, cargo: 6, veh: 3, src: 6, dst: 1, book: "2026-10-25", exp: "2026-10-29", status: "Booked", cost: 6000 }
        ],
        tracking: [
          { id: 1, sid: 1, loc: 1, status: "In Transit", remarks: "Dispatched from Hyderabad" },
          { id: 2, sid: 1, loc: 2, status: "In Transit", remarks: "Reached Bangalore" },
          { id: 3, sid: 2, loc: 2, status: "Booked", remarks: "Booking confirmed" },
          { id: 4, sid: 3, loc: 4, status: "Delivered", remarks: "Delivered in Mumbai" },
          { id: 5, sid: 4, loc: 4, status: "Picked Up", remarks: "Cargo picked up from Mumbai" },
          { id: 6, sid: 5, loc: 1, status: "Delivered", remarks: "Delivered in Hyderabad" },
          { id: 7, sid: 6, loc: 6, status: "Booked", remarks: "Shipment booked in Pune" }
        ],
        payments: [
          { id: 1, sid: 1, amount: 5000, method: "UPI", status: "Paid" },
          { id: 2, sid: 2, amount: 3500, method: "Card", status: "Pending" },
          { id: 3, sid: 3, amount: 2500, method: "Cash", status: "Paid" },
          { id: 4, sid: 4, amount: 8000, method: "Bank Transfer", status: "Paid" },
          { id: 5, sid: 5, amount: 1500, method: "UPI", status: "Paid" },
          { id: 6, sid: 6, amount: 6000, method: "Card", status: "Pending" }
        ]
      };
    }

    let db = seed();

    function statusClass(s) {
      if (s === "Delivered" || s === "Paid") return "b-deliv";
      if (s === "In Transit" || s === "Picked Up") return "b-trans";
      if (s === "Cancelled") return "b-canc";
      return "b-book";
    }

    function populateSelects() {
      document.getElementById("bCust").innerHTML = db.customers.map(c => '<option value="' + c.id + '">' + c.name + '</option>').join("");
      document.getElementById("bCargo").innerHTML = db.cargo.map(c => '<option value="' + c.id + '">' + c.name + ' (' + c.weight + ' kg)</option>').join("");
      const locs = db.locations.map(l => '<option value="' + l.id + '">' + l.city + '</option>').join("");
      document.getElementById("bSrc").innerHTML = locs;
      document.getElementById("bDst").innerHTML = locs;
      document.getElementById("bDst").value = "3";
      document.getElementById("bVeh").innerHTML = db.vehicles.map(v => '<option value="' + v.id + '">' + v.number + ' (' + v.type + ')</option>').join("");
    }

    function render() {
      const custById = Object.fromEntries(db.customers.map(c => [c.id, c.name]));
      const cargoById = Object.fromEntries(db.cargo.map(c => [c.id, c.name]));
      const locById = Object.fromEntries(db.locations.map(l => [l.id, l.city]));
      const shipById = Object.fromEntries(db.shipments.map(s => [s.id, s]));

      const rev = db.shipments.filter(s => s.status !== "Cancelled").reduce((a, s) => a + s.cost, 0);
      const paid = db.payments.filter(p => p.status === "Paid").reduce((a, p) => a + p.amount, 0);
      const wt = db.cargo.reduce((a, c) => a + c.weight, 0);

      document.getElementById("kShip").textContent = db.shipments.length;
      document.getElementById("kRev").textContent = "Rs. " + rev.toLocaleString("en-IN");
      document.getElementById("kPaid").textContent = "Rs. " + paid.toLocaleString("en-IN");
      document.getElementById("kWeight").textContent = wt.toLocaleString("en-IN") + " kg";

      const f = document.getElementById("statusFilter").value;
      const rows = db.shipments.filter(s => f === "ALL" || s.status === f);
      document.getElementById("shipBody").innerHTML = rows.map(s =>
        '<tr>' +
          '<td>' + s.id + '</td>' +
          '<td>' + custById[s.cust] + '</td>' +
          '<td>' + cargoById[s.cargo] + '</td>' +
          '<td>' + locById[s.src] + ' → ' + locById[s.dst] + '</td>' +
          '<td>' + s.book + '</td>' +
          '<td class="num">' + s.cost.toFixed(2) + '</td>' +
          '<td><span class="badge ' + statusClass(s.status) + '">' + s.status + '</span></td>' +
          '<td>' + (s.status !== "Delivered" ? '<button style="padding:3px 8px;font-size:0.75rem" onclick="markDelivered(' + s.id + ')">Deliver</button>' : '—') + '</td>' +
        '</tr>'
      ).join("");

      document.getElementById("trackBody").innerHTML = db.tracking.map(t =>
        '<tr><td>' + t.id + '</td><td>#' + t.sid + '</td><td>' + locById[t.loc] + '</td>' +
        '<td><span class="badge ' + statusClass(t.status) + '">' + t.status + '</span></td><td>' + t.remarks + '</td></tr>'
      ).join("");

      document.getElementById("payBody").innerHTML = db.payments.map(p => {
        const s = shipById[p.sid];
        return '<tr><td>' + (s ? custById[s.cust] : '—') + '</td><td>#' + p.sid + '</td><td class="num">' + p.amount.toFixed(2) + '</td>' +
          '<td>' + p.method + '</td><td><span class="badge ' + statusClass(p.status) + '">' + p.status + '</span></td>' +
          '<td>' + (p.status === "Pending" ? '<button style="padding:3px 8px;font-size:0.75rem" onclick="markPaid(' + p.id + ')">Mark Paid</button>' : '—') + '</td></tr>';
      }).join("");

      document.getElementById("vehBody").innerHTML = db.vehicles.map(v =>
        '<tr><td>' + v.number + '</td><td>' + v.type + '</td><td class="num">' + v.cap + '</td><td>' + v.status + '</td></tr>'
      ).join("");

      document.getElementById("cargoBody").innerHTML = db.cargo.map(c =>
        '<tr><td>' + c.name + '</td><td>' + c.type + '</td><td class="num">' + c.weight + '</td><td class="num">' + c.qty + '</td></tr>'
      ).join("");
    }

    // Simulates UpdateShipmentAfterDelivery trigger
    window.markDelivered = function(sid) {
      const s = db.shipments.find(x => x.id === sid);
      if (!s) return;
      s.status = "Delivered";
      db.tracking.push({
        id: db.tracking.length + 1, sid, loc: s.dst, status: "Delivered",
        remarks: "Trigger UpdateShipmentAfterDelivery executed"
      });
      render();
    };

    window.markPaid = function(pid) {
      const p = db.payments.find(x => x.id === pid);
      if (p) { p.status = "Paid"; render(); }
    };

    document.getElementById("bookForm").addEventListener("submit", e => {
      e.preventDefault();
      const err = document.getElementById("bookErr"); err.textContent = "";
      const src = parseInt(document.getElementById("bSrc").value, 10);
      const dst = parseInt(document.getElementById("bDst").value, 10);
      const cost = parseFloat(document.getElementById("bCost").value);
      if (src === dst) { err.textContent = "CHECK constraint failed: source_location <> destination_location"; return; }
      if (!(cost >= 0)) { err.textContent = "CHECK constraint failed: shipping_cost >= 0"; return; }
      const sid = db.shipments.length + 1;
      const today = new Date().toISOString().slice(0, 10);
      db.shipments.push({
        id: sid,
        cust: parseInt(document.getElementById("bCust").value, 10),
        cargo: parseInt(document.getElementById("bCargo").value, 10),
        veh: parseInt(document.getElementById("bVeh").value, 10),
        src, dst, book: today, exp: today, status: "Booked", cost
      });
      db.payments.push({
        id: db.payments.length + 1, sid, amount: cost,
        method: document.getElementById("bPayMethod").value, status: "Pending"
      });
      db.tracking.push({
        id: db.tracking.length + 1, sid, loc: src, status: "Booked", remarks: "Booked via ACID transaction"
      });
      render();
    });

    document.getElementById("statusFilter").addEventListener("change", render);
    document.getElementById("btnReset").addEventListener("click", () => { db = seed(); render(); });

    document.querySelectorAll(".tab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.tab;
        ["shipments", "tracking", "payments", "fleet"].forEach(t => {
          document.getElementById("tab-" + t).classList.toggle("hidden", t !== target);
        });
      });
    });

    populateSelects();
    render();
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "cargo-shipment-system" });
    }
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  },
};
