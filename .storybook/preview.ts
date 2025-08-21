import "../src/styles.css"; // Tailwind for stories
export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: { expanded: true, matchers: { color: /(background|color)$/i, date: /Date$/i } }
};