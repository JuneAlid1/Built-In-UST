
// UST HARVEST SUPPLY - STOREFRONT DATA LOADER

(async function () {
  const $ = id => document.getElementById(id);

  const baseURL = new URL("./", document.currentScript.src);

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  async function loadJSON(file) {
    const response = await fetch(
      new URL(file, baseURL).href + "?v=4",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error(`Unable to load ${file}: ${response.status}`);
    }

    return response.json();
  }

  function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value ?? "";
  }

  try {
    const [team, catalog] = await Promise.all([
      loadJSON("team.json"),
      loadJSON("catalog.json")
    ]);

    // COMPANY INFORMATION
    document.title = team.name || "UST Harvest Supply";

    setText("name", team.name || "UST Harvest Supply");
    setText("tagline", team.tagline);
    setText("about", team.about);
    setText("how", team.how_to_order);

    setText(
      "eyebrow",
      [
        "OPMT 375 SUPPLY LAB",
        team.link ? team.link.toUpperCase() : "",
        team.chain ? "CHAIN " + team.chain : ""
      ].filter(Boolean).join(" · ")
    );

    // PRODUCTS
    const catalogElement = $("catalog");
    const items = catalog.items || [];

    if (catalogElement) {
      catalogElement.innerHTML = items.map(item => `
        <article class="card">
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <dl>
            <dt>Source</dt>
            <dd>Minnesota family farms</dd>
            <dt>Traceability</dt>
            <dd>Farm of origin and harvest date</dd>
          </dl>
        </article>
      `).join("");
    }

    // TEAM MEMBERS
    const membersElement = $("members");

    if (membersElement) {
      membersElement.innerHTML = (team.members || []).map(member => `
        <li>
          <b>${escapeHTML(member.name)}</b>
          ${member.role ? " · " + escapeHTML(member.role) : ""}
          ${member.github ? `
            · <a href="https://github.com/${encodeURIComponent(member.github)}">
              @${escapeHTML(member.github)}
            </a>
          ` : ""}
          ${member.github === "matthewlizak" ? `
            <div>
              <a href="students/matthewlizak/mn-crop-picker.html">Which crop should we add next?</a>
            </div>
          ` : ""}
        </li>
      `).join("");
    }

    // ORDER LINK
    const contact = $("contact");

    if (contact) {
      const match = location.hostname.match(/^([^.]+)\.github\.io$/);
      const repository = location.pathname.split("/").filter(Boolean)[0];

      if (match && repository) {
        contact.href =
          `https://github.com/${match[1]}/${repository}/issues/new/choose`;
      }
    }

    // HIDE ANY OLD ERROR MESSAGE
    const errorElement = $("err");
    if (errorElement) errorElement.textContent = "";

    console.log("UST Harvest Supply loaded successfully.");

  } catch (error) {
    console.error("Storefront loading error:", error);

    // Keep the original company name visible.
    if ($("name")) {
      $("name").textContent = "UST Harvest Supply";
    }

    const errorElement = $("err");

    if (errorElement) {
      errorElement.textContent =
        "Some website information could not load. Please refresh the page.";
    }
  }
})();
