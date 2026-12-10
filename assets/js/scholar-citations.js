document.addEventListener("DOMContentLoaded", async function () {

  const scholarLink = document.querySelector(
    '.author__urls a[href*="749-uPYAAAAJ"]'
  );

  if (!scholarLink) return;

  const dataUrl =
    "https://raw.githubusercontent.com/andrewdburk/andrewdburk.github.io/scholar-stats/citations.json";

  try {

    const response = await fetch(dataUrl, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Citation data unavailable");
    }

    const data = await response.json();

    if (Number.isInteger(data.citations)) {

      const count = data.citations.toLocaleString("en-US");
      const label = scholarLink.querySelector(".label");

      if (label) {
        label.textContent =
          `Google Scholar (${count} citations)`;
      }

    }

  } catch (error) {

    console.warn("Unable to load Google Scholar citations.");

  }

});
