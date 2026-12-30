(function () {
  const S = window.SITE, $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = (label, url) => `<a href="${esc(url)}">${esc(label)}</a>`;
  const fileLinks = (files) => (files || []).map((f) => link(`${f.label} (pdf)`, f.url)).join(" · ");
  const paras = (a) => (a || []).map((p) => `<p>${esc(p)}</p>`).join("");
  // project.html?id=<project id>
  if ($("project")) {
    $("home").textContent = S.name;
    const p = S.projects.find((x) => x.id === new URLSearchParams(location.search).get("id"));
    if (!p) { $("project").innerHTML = `<p>Project not found.</p>`; return; }
    document.title = `${p.title} · ${S.name}`;
    const extras = [fileLinks(p.files), p.repo && link("GitHub repository", p.repo), p.demo && link("demo", p.demo)].filter(Boolean).join(" · ");
    const slides = (p.files || []).find((f) => f.label === "slides" || f.label === "poster") || (p.files || [])[0];
    $("project").innerHTML = `
      <h1>${esc(p.title)}</h1>
      <p class="meta">${esc(p.org)}</p>
      ${extras ? `<p>${extras}</p>` : ""}
      <figure id="cover" ${p.figures || p.movies ? "hidden" : ""}><img src="${esc(p.image)}" alt="" onerror="this.parentNode.remove()"></figure>
      ${paras([p.desc, ...(p.details || [])])}
      ${(p.figures || []).map((f) => `<figure><img src="${esc(f.src)}" alt="${esc(f.caption)}"><figcaption class="meta">${esc(f.caption)}</figcaption></figure>`).join("")}
      ${(p.movies || []).map((m) => `<figure><video src="${esc(m.src)}" controls autoplay muted loop playsinline></video><figcaption class="meta">${esc(m.caption)}</figcaption></figure>`).join("")}
      ${p.video ? `<iframe class="video" title="${esc(p.title)}" src="https://www.youtube-nocookie.com/embed/${esc(p.video)}" allowfullscreen></iframe>
        <p>${link("Watch on YouTube", "https://youtu.be/" + p.video)}</p>` : ""}
      ${slides ? `<iframe class="doc" loading="lazy" title="${esc(slides.label)}" src="${esc(slides.url)}"></iframe>` : ""}`;
    return;
  }

  $("name").textContent = S.name;
  $("photo").src = S.photo;
  $("about").innerHTML = paras(S.intro);
  $("projectList").innerHTML = S.projects.map((p) => `
    <li><a href="project.html?id=${esc(p.id)}"><img src="${esc(p.image)}" alt=""><b>${esc(p.title)}</b></a>
    <div class="meta">${esc(p.summary)}</div></li>`).join("");
  // Projects without a thumbnail are listed under "Also" until one is added.
  $("projectList").querySelectorAll("img").forEach((img) => {
    img.onerror = () => { const li = img.closest("li"); img.remove(); $("moreList").append(li); $("more").hidden = false; };
    img.src = img.getAttribute("src");
  });
  const c = S.contact;
  $("links").innerHTML = [c.email && link("Email", "mailto:" + c.email), c.github && link("GitHub", c.github), c.linkedin && link("LinkedIn", c.linkedin),
    c.scholar && link("Google Scholar", c.scholar), S.resume && link("CV", S.resume)].filter(Boolean).join(" · ");
})();
