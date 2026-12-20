const root = document.documentElement;

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

function getSavedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch {
        return null;
    }
}

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    const button = document.getElementById("theme-toggle");

    if (button) {
        const label = theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode";

        button.setAttribute("aria-label", label);
        button.title = label;
    }
}

// Load saved preference or system preference
const savedTheme = getSavedTheme();

applyTheme(
    savedTheme || (systemTheme.matches ? "dark" : "light")
);

// Handle button clicks
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");

    if (!button) return;

    applyTheme(root.getAttribute("data-theme"));

    button.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-theme");

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("theme", newTheme);
        } catch {
            // Theme still works when storage is unavailable.
        }
    });
});

// Follow system changes until the visitor chooses a theme
systemTheme.addEventListener("change", (event) => {
    if (!getSavedTheme()) {
        applyTheme(event.matches ? "dark" : "light");
    }
});