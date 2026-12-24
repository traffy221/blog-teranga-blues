/* Aperçu en direct : l'article tel qu'il sera sur le site, pendant l'écriture. */
(function () {
  const CMS = window.CMS;
  const h = window.h;
  const COUVERTURE = "/images/dakar-blues-piano.jpg"; // même image de secours que le site
  const nombre = new Intl.NumberFormat("fr-FR");

  function dateFr(valeur) {
    if (!valeur) return "";
    const d = new Date(valeur);
    return Number.isNaN(d.getTime())
      ? ""
      : d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  const Apercu = window.createClass({
    render() {
      const { entry, getAsset, widgetFor } = this.props;
      const lire = (champ) => String(entry.getIn(["data", champ]) || "").trim();

      const image = lire("coverImage");
      const src = image ? String(getAsset(image) || image) : COUVERTURE;
      const mots = lire("body").split(/\s+/).filter(Boolean).length;
      const minutes = Math.max(1, Math.round(mots / 200));
      const resume = lire("excerpt");
      const resumeValide = resume.length >= 50 && resume.length <= 300;
      const tags = (entry.getIn(["data", "tags"]) || []).filter(Boolean);
      const credit = lire("creditImage");
      const citation = lire("citation").replace(/[.\s]+$/, "");
      const ligne = [dateFr(lire("date")), `${minutes} min de lecture`].filter(Boolean).join(", ");

      return h(
        "div",
        { lang: "fr" },
        h(
          "div",
          { className: "wrap infos" },
          entry.getIn(["data", "draft"]) === true &&
            h("span", { className: "brouillon" }, "Brouillon, invisible sur le site"),
          h("span", null, h("strong", null, nombre.format(mots)), mots > 1 ? " mots" : " mot"),
          h(
            "span",
            { className: resume && !resumeValide ? "alerte" : "" },
            `Résumé : ${resume.length} caractères (entre 50 et 300)`,
          ),
        ),
        h(
          "header",
          { className: "bandeau" },
          h(
            "div",
            { className: "wrap" },
            h(
              "p",
              null,
              h("span", { className: "rubrique" }, lire("category") || "Réflexions"),
              `, ${ligne}`,
            ),
            h("h1", { className: lire("title") ? "" : "vide" }, lire("title") || "Votre titre"),
            h(
              "p",
              { className: resume ? "resume" : "resume vide" },
              resume || "Votre résumé, en deux ou trois phrases.",
            ),
          ),
        ),
        h(
          "figure",
          { className: "wrap couverture" },
          h("img", { src, alt: lire("altImage") }),
          credit &&
            h(
              "figcaption",
              null,
              "Photo : ",
              lire("creditImageUrl") ? h("a", null, credit) : credit,
            ),
        ),
        h(
          "div",
          { className: "wrap texte" },
          h("p", { className: "auteur" }, "Par ", h("strong", null, lire("author") || "Traffy")),
          h("div", { className: "prose lettrine" }, widgetFor("body")),
          tags.length || tags.size
            ? h(
                "ul",
                { className: "tags" },
                tags.map((tag, i) => h("li", { key: i }, `#${tag}`)),
              )
            : null,
        ),
        citation &&
          h(
            "section",
            null,
            h("p", { className: "wrap legende" }, "La phrase forte, sur l'accueil"),
            h(
              "div",
              { className: "accueil" },
              image && h("img", { src, alt: "" }),
              h("div", { className: "wrap" }, h("blockquote", null, `« ${citation} »`)),
            ),
          ),
      );
    },
  });

  CMS.registerPreviewStyle("/admin/polices.css");
  CMS.registerPreviewStyle("/admin/apercu.css");
  CMS.registerPreviewTemplate("blog", Apercu);
})();
