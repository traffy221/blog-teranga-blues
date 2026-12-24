/** Envoie un formulaire à Netlify Forms (déclarés dans public/__forms.html). */
export async function sendNetlifyForm(formName: string, form: HTMLFormElement) {
  const body = new URLSearchParams({ "form-name": formName });
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") body.set(key, value.trim());
  });
  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}
