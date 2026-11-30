    function BusRoute(id, name, color, frequencyMins, firstBus, lastBus, stops) {
      this.id = id;
      this.name = name;
      this.color = color;
      this.frequencyMins = frequencyMins;
      this.firstBus = firstBus;
      this.lastBus = lastBus;
      this.stops = stops;
    }

    const busRoutes = [
      new BusRoute(
        "R1",
        "Main Gate ↔ Engineering Express",
        "#ea580c",
        20,
        "07:30 AM",
        "09:30 PM",
        ["Main Gate", "1-2", "3-8", "13-15", "29-38", "41-47", "45-52", "56-58"]
      ),
      new BusRoute(
        "R2",
        "Girls Hostel & Academic Loop",
        "#2563eb",
        20,
        "07:45 AM",
        "09:00 PM",
        ["9-12", "13-15", "18-21", "25-28", "29-38"]
      ),
      new BusRoute(
        "R3",
        "Apartments & Admin Shuttle",
        "#16a34a",
        20,
        "08:00 AM",
        "08:30 PM",
        ["41-47", "29-38", "13-15", "3-8", "Main Gate"]
      ),
      new BusRoute(
        "R4",
        "Boys Hostel & Polytechnic",
        "#9333ea",
        20,
        "08:15 AM",
        "10:00 PM",
        ["45-52", "56-58", "41-47", "29-38", "13-15"]
      )
    ];

    // Complete LPU Campus Directory grounded from attached Campus Map
    const campusBlocks = [
      { block: "1", name: "School of Fashion", zone: "Education", routes: ["R1"] },
      { block: "2", name: "Baldev Raj Auditorium", zone: "Administrative", routes: ["R1"] },
      { block: "3", name: "Physiotherapy", zone: "Education", routes: ["R1", "R3"] },
      { block: "4, 7", name: "Pharmacy", zone: "Education", routes: ["R1", "R3"] },
      { block: "6", name: "Architecture", zone: "Education", routes: ["R1", "R3"] },
      { block: "8", name: "Animation & Fine Arts", zone: "Education", routes: ["R1", "R3"] },
      { block: "9, 10, 11, 12", name: "Girls Hostel (Blocks 9–12)", zone: "Residential", routes: ["R2"] },
      { block: "13", name: "Business & Student Welfare", zone: "Education", routes: ["R1", "R2", "R3"] },
      { block: "15", name: "Hotel Management", zone: "Education", routes: ["R1", "R2", "R3", "R4"] },
      { block: "18", name: "Education", zone: "Education", routes: ["R2"] },
      { block: "19", name: "Performing Arts", zone: "Education", routes: ["R2"] },
      { block: "20", name: "Film & Journalism, Law", zone: "Education", routes: ["R2"] },
      { block: "21A, 21B", name: "Girls Hostel (21A, 21B)", zone: "Residential", routes: ["R2"] },
      { block: "25, 26", name: "Agriculture", zone: "Education", routes: ["R2"] },
      { block: "27", name: "Physical Science", zone: "Education", routes: ["R2"] },
      { block: "28", name: "Biotechnology", zone: "Education", routes: ["R2"] },
      { block: "29, 30, 31", name: "Administrative, Prochancellor & Chancellor", zone: "Administrative", routes: ["R1", "R2", "R3", "R4"] },
      { block: "32", name: "Admission Office", zone: "Administrative", routes: ["R1", "R2", "R3", "R4"] },
      { block: "33", name: "Computer Application", zone: "Education", routes: ["R1", "R2", "R3", "R4"] },
      { block: "34", name: "Computer Science", zone: "Education", routes: ["R1", "R2", "R3", "R4"] },
      { block: "35", name: "Shantidevi Auditorium", zone: "Administrative", routes: ["R1", "R2", "R3", "R4"] },
      { block: "36, 37, 38", name: "Electronic Telecom, Research & Civil", zone: "Education", routes: ["R1", "R3", "R4"] },
      { block: "41, 42, 43, 44", name: "Residential Apartments", zone: "Residential", routes: ["R1", "R3", "R4"] },
      { block: "47", name: "Indoor Stadium / Complex", zone: "Administrative", routes: ["R1", "R3", "R4"] },
      { block: "45, 48–53", name: "Boys Hostel (45, 48, 49, 50, 51, 52, 53)", zone: "Residential", routes: ["R1", "R4"] },
      { block: "56", name: "Mechanical Engineering", zone: "Education", routes: ["R1", "R4"] },
      { block: "57, 58", name: "Polytechnic & Project Lab", zone: "Education", routes: ["R1", "R4"] }
    ];

    const stopDetailsMap = {
      "Main Gate": { title: "Main Gate & Visitor Parking", desc: "Campus Entrance, Security Gate, and Main Shuttle Bay.", routes: "R1, R3" },
      "1-2": { title: "Blocks 1 & 2", desc: "School of Fashion (1), Baldev Raj Auditorium (2).", routes: "R1" },
      "3-8": { title: "Blocks 3 to 8", desc: "Physiotherapy (3), Pharmacy (4, 7), Architecture (6), Animation & Fine Arts (8).", routes: "R1, R3" },
      "9-12": { title: "Girls Hostel 9–12", desc: "Residential Girls Hostel Blocks 9, 10, 11, and 12.", routes: "R2" },
      "13-15": { title: "Blocks 13 to 15", desc: "Business & Student Welfare (13), Hotel Management (15).", routes: "R1, R2, R3, R4" },
      "18-21": { title: "Blocks 18 to 21", desc: "Education (18), Performing Arts (19), Film & Law (20), Girls Hostel 21A/B.", routes: "R2" },
      "25-28": { title: "Blocks 25 to 28", desc: "Agriculture (25, 26), Physical Science (27), Biotechnology (28).", routes: "R2" },
      "29-38": { title: "Central Hub (Blocks 29–38)", desc: "Admin/Chancellor/Admission (29–32), Computer App & CSE (33–34), Shantidevi Aud. (35), ECE/Research/Civil (36–38).", routes: "R1, R2, R3, R4" },
      "41-47": { title: "Apartments & Indoor (41–47)", desc: "Residential Apartments (41–44) and Indoor Complex (47).", routes: "R1, R3, R4" },
      "45-52": { title: "Boys Hostel (45, 48–53)", desc: "Boys Hostel Residential Zone.", routes: "R1, R4" },
      "56-58": { title: "North Engineering (56–58)", desc: "Mechanical (56), Polytechnic (57, 58), Project Lab (58).", routes: "R1, R4" }
    };

    const orderedSpineStops = [
      "Main Gate", "1-2", "3-8", "9-12", "13-15", "18-21", "25-28", "29-38", "41-47", "45-52", "56-58"
    ];

    let activeZoneFilter = "ALL";

    function renderRouteCards(selectedRouteId) {
      const container = document.getElementById("routes-container");
      const filtered = selectedRouteId === "ALL"
        ? busRoutes
        : busRoutes.filter((r) => r.id === selectedRouteId);

      const cardsHtml = filtered.map((route) => {
        return `
          <div class="route-card" style="border-top-color: ${route.color};">
            <h3>${route.id}: ${route.name}</h3>
            <p><small><strong>Frequency:</strong> Every ${route.frequencyMins} mins</small></p>
            <p><small><strong>Hours:</strong> ${route.firstBus} &ndash; ${route.lastBus}</small></p>
            <p style="margin-top: 8px; font-size: 0.88rem;"><strong>Stops:</strong> ${route.stops.join(" &rarr; ")}</p>
          </div>
        `;
      });

      container.innerHTML = cardsHtml.join("");
    }

    const renderDirectory = () => {
      const searchInput = document.getElementById("block-search").value.trim().toLowerCase();
      const tbody = document.getElementById("directory-tbody");
      const badge = document.getElementById("block-count-badge");

      const matched = campusBlocks.filter((item) => {
        const matchesZone = activeZoneFilter === "ALL" || item.zone === activeZoneFilter;
        const matchesText =
          item.block.toLowerCase().includes(searchInput) ||
          item.name.toLowerCase().includes(searchInput) ||
          item.routes.join(" ").toLowerCase().includes(searchInput);
        return matchesZone && matchesText;
      });

      badge.textContent = `${matched.length} Result${matched.length === 1 ? "" : "s"}`;

      if (matched.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">No campus blocks matched "${searchInput}". Try searching 34, Hostel, or Pharmacy.</td></tr>`;
        return;
      }

      tbody.innerHTML = matched.map((item) => `
        <tr>
          <td><strong>Block ${item.block}</strong></td>
          <td>${item.name}</td>
          <td>${item.zone}</td>
          <td><span class="badge">${item.routes.join(", ")}</span></td>
        </tr>
      `).join("");
    };

    const highlightSvgRoute = function (routeId) {
      const paths = document.querySelectorAll(".route-path");
      paths.forEach((p) => {
        if (routeId === "ALL") {
          p.classList.remove("dimmed", "highlighted");
        } else if (p.id === `path-${routeId}`) {
          p.classList.remove("dimmed");
          p.classList.add("highlighted");
        } else {
          p.classList.remove("highlighted");
          p.classList.add("dimmed");
        }
      });
    };

    // Populate Trip Estimator Dropdowns using for loop
    function populateTripDropdowns() {
      const originSel = document.getElementById("origin-stop");
      const destSel = document.getElementById("dest-stop");

      for (let i = 0; i < orderedSpineStops.length; i++) {
        const key = orderedSpineStops[i];
        const label = stopDetailsMap[key].title;
        originSel.innerHTML += `<option value="${key}">${label}</option>`;
        destSel.innerHTML += `<option value="${key}" ${i === 7 ? "selected" : ""}>${label}</option>`;
      }
    }

    function calculateCampusTrip() {
      const resultBox = document.getElementById("trip-result");
      try {
        const origin = document.getElementById("origin-stop").value;
        const dest = document.getElementById("dest-stop").value;
        const role = document.querySelector('input[name="calcRole"]:checked').value;

        if (origin === dest) {
          throw new Error("Origin and destination stops cannot be the same. Please choose two different blocks.");
        }

        const startIdx = orderedSpineStops.indexOf(origin);
        const endIdx = orderedSpineStops.indexOf(dest);
        const stopsCount = Math.abs(endIdx - startIdx);
        const estMinutes = stopsCount * 2 + 2;
        let fare = "₹10";
        if (role === "student") {
          fare = "₹10 (Student ID)";
        } else if (role === "faculty") {
          fare = "₹10 (Faculty ID)";
        }

        let suggestedRoute = "R1 (Main Spine)";
        if (origin === "9-12" || dest === "9-12" || origin === "18-21" || dest === "18-21" || origin === "25-28" || dest === "25-28") {
          suggestedRoute = "R2 (Girls Hostel & Academic Loop)";
        } else if (origin === "45-52" || dest === "45-52" || origin === "56-58" || dest === "56-58") {
          suggestedRoute = "R1 or R4 (North Engineering / Boys Hostel)";
        }

        resultBox.className = "feedback-banner success";
        resultBox.innerHTML = `
          <strong>Trip Summary:</strong> ${stopDetailsMap[origin].title} &rarr; ${stopDetailsMap[dest].title}<br>
          <strong>Stops:</strong> ${stopsCount} &bull; <strong>Est. Travel Time:</strong> ~${estMinutes} mins &bull; <strong>Fare:</strong> ${fare}<br>
          <strong>Recommended Bus:</strong> ${suggestedRoute}
        `;
      } catch (error) {
        resultBox.className = "feedback-banner error";
        resultBox.textContent = error.message;
      } finally {
        console.log("Trip calculation executed.");
      }
    }


    let fleetIntervalId = null;
    const r1Coords = [
      { x: 770, y: 433, label: "Near Main Gate" },
      { x: 610, y: 393, label: "Near Block 1-2" },
      { x: 530, y: 363, label: "Near Block 3-8" },
      { x: 440, y: 288, label: "Near Block 13-15" },
      { x: 370, y: 223, label: "Near Admin / CSE (29-38)" },
      { x: 300, y: 168, label: "Near Apartments / Indoor (41-47)" },
      { x: 205, y: 63, label: "Near Boys Hostel (45-52)" },
      { x: 80, y: 88, label: "Near Mech / Poly (56-58)" }
    ];
    let r1Tick = 0;

    function startLiveFleetAnimation() {
      if (fleetIntervalId) {
        clearInterval(fleetIntervalId);
      }
      fleetIntervalId = setInterval(() => {
        r1Tick = (r1Tick + 1) % r1Coords.length;
        const pos = r1Coords[r1Tick];
        const bus1 = document.getElementById("live-bus-R1");
        const rect1 = bus1 ? bus1.querySelector("rect") : null;
        const text1 = bus1 ? bus1.querySelector("text") : null;
        if (rect1 && text1) {
          rect1.setAttribute("x", pos.x);
          rect1.setAttribute("y", pos.y);
          text1.setAttribute("x", pos.x + 11);
          text1.setAttribute("y", pos.y + 10);
        }
        const posLabel = document.getElementById("fleet-pos-R1");
        if (posLabel) {
          posLabel.textContent = pos.label;
        }
      }, 2500);
    }


    // Initialize App on DOMContentLoaded
    document.addEventListener("DOMContentLoaded", () => {
      renderRouteCards("ALL");
      renderDirectory();
      populateTripDropdowns();

      // Route Filter Buttons
      document.getElementById("map-route-buttons").addEventListener("click", (e) => {
        if (!e.target.matches("button[data-route]")) return;
        document.querySelectorAll("#map-route-buttons .btn").forEach((b) => b.classList.remove("active"));
        e.target.classList.add("active");
        const routeId = e.target.getAttribute("data-route");
        highlightSvgRoute(routeId);
        renderRouteCards(routeId);
      });

      // SVG Stop Clicks
      document.querySelectorAll(".svg-stop").forEach((node) => {
        node.addEventListener("click", () => {
          const key = node.getAttribute("data-block");
          const info = stopDetailsMap[key];
          if (info) {
            document.getElementById("stop-info-panel").innerHTML = `
              <strong>${info.title}:</strong> ${info.desc} <br>
              <span class="badge" style="margin-top:4px;">Serving Buses: ${info.routes}</span>
            `;
          }
        });
      });

      // Search & Zone Filter
      document.getElementById("block-search").addEventListener("input", renderDirectory);
      document.getElementById("zone-filter-bar").addEventListener("click", (e) => {
        if (!e.target.matches("button[data-zone]")) return;
        document.querySelectorAll("#zone-filter-bar .btn").forEach((b) => b.classList.remove("active"));
        e.target.classList.add("active");
        activeZoneFilter = e.target.getAttribute("data-zone");
        renderDirectory();
      });

      startLiveFleetAnimation();

      document.getElementById("swap-stops-btn").addEventListener("click", () => {
        const o = document.getElementById("origin-stop");
        const d = document.getElementById("dest-stop");
        const temp = o.value;
        o.value = d.value;
        d.value = temp;
      });


      // Trip Estimator Button
      document.getElementById("calc-trip-btn").addEventListener("click", calculateCampusTrip);

      // Bus Pass / Feedback Form Submit
      document.getElementById("transport-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const statusBox = document.getElementById("form-status");
        try {
          const name = document.getElementById("full-name").value.trim();
          const regId = document.getElementById("reg-id").value.trim();
          const route = document.getElementById("preferred-route").value;
          const trips = Number(document.getElementById("trips-per-day").value);
          const role = document.querySelector('input[name="riderRole"]:checked').value;

          if (!name || !regId || !route) {
            throw new Error("Please complete all required fields.");
          }

          statusBox.className = "feedback-banner success";
          statusBox.innerHTML = `<strong>Request Registered!</strong> Thank you, ${name} (${role}, ID: ${regId}). Your pass preference for <strong>${route}</strong> (${trips} trips/day) has been recorded.`;
        } catch (err) {
          statusBox.className = "feedback-banner error";
          statusBox.textContent = err.message;
        }
      });

      document.getElementById("transport-form").addEventListener("reset", () => {
        const statusBox = document.getElementById("form-status");
        statusBox.className = "feedback-banner";
        statusBox.textContent = "";
      });
    });


document.addEventListener("DOMContentLoaded", () => {
  const FARE = 10;
  const panel = document.getElementById("pay-panel");
  const payRes = document.getElementById("pay-result");
  let currentTotal = 0;

  function showMethod() {
    const m = document.querySelector('input[name="payMethod"]:checked').value;
    ["upi", "card", "wallet", "cash"].forEach((k) => {
      document.getElementById("pay-" + k).classList.toggle("show", k === m);
    });
  }

  // Runs after the estimator’s own click handler, so trip-result is already updated
  document.getElementById("calc-trip-btn").addEventListener("click", () => {
    const ok = document.getElementById("trip-result").classList.contains("success");
    payRes.className = "feedback-banner";
    payRes.textContent = "";
    if (!ok) { panel.classList.remove("show"); return; }
    const seats = Math.min(4, Math.max(1, parseInt(document.getElementById("seat-count").value, 10) || 1));
    currentTotal = FARE * seats;
    document.getElementById("pay-total").textContent = "Amount due: \u20B9" + currentTotal + " (" + seats + " seat" + (seats > 1 ? "s" : "") + " \u00D7 \u20B9" + FARE + ")";
    panel.classList.add("show");
  });

  document.getElementById("pay-methods").addEventListener("change", showMethod);

  document.getElementById("card-no").addEventListener("input", (e) => {
    const d = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = d.replace(/(.{4})/g, "$1 ").trim();
  });
  document.getElementById("card-exp").addEventListener("input", (e) => {
    let d = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (d.length > 2) d = d.slice(0, 2) + "/" + d.slice(2);
    e.target.value = d;
  });

  document.getElementById("pay-btn").addEventListener("click", () => {
    const m = document.querySelector('input[name="payMethod"]:checked').value;
    try {
      if (m === "upi") {
        if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(document.getElementById("upi-id").value.trim())) throw new Error("Enter a valid UPI ID, e.g. name@upi.");
      } else if (m === "card") {
        if (document.getElementById("card-no").value.replace(/\s/g, "").length !== 16) throw new Error("Card number must be 16 digits.");
        const exp = document.getElementById("card-exp").value;
        const mm = parseInt(exp.slice(0, 2), 10);
        if (!/^\d{2}\/\d{2}$/.test(exp) || mm < 1 || mm > 12) throw new Error("Enter expiry as MM/YY.");
        if (!/^\d{3}$/.test(document.getElementById("card-cvv").value)) throw new Error("CVV must be 3 digits.");
      } else if (m === "wallet" && currentTotal > 250) {
        throw new Error("Insufficient wallet balance.");
      }
      const ref = "LPU" + Date.now().toString().slice(-8);
      const labels = { upi: "UPI", card: "Card", wallet: "Campus Wallet", cash: "Cash on Boarding" };
      const status = m === "cash" ? "Seat reserved \u2014 pay \u20B9" + currentTotal + " on boarding." : "Payment of \u20B9" + currentTotal + " successful.";
      payRes.className = "feedback-banner success";
      payRes.innerHTML = "<strong>" + status + "</strong><br>Method: " + labels[m] + " \u2022 Ref: " + ref;
      ["upi-id", "card-no", "card-exp", "card-cvv"].forEach((id) => { document.getElementById(id).value = ""; });
    } catch (err) {
      payRes.className = "feedback-banner error";
      payRes.textContent = err.message;
    }
  });
});