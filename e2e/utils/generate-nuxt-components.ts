/**
 * Auto-generates Nuxt pages and layout matching the Next.js e2e sidebar pattern.
 * Each component gets its own page under pages/[slug].vue with a persistent sidebar layout.
 * Components use native web component tags (handled by nuxt-ssr-lit).
 *
 * Run from root: tsx e2e/utils/generate-nuxt-components.ts
 */
import { mkdirSync } from "node:fs";
import { writeIfChanged, removeStaleFiles } from "./write-if-changed.js";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  reactComponentNames, childOnlyComponents, generateHtmlTemplate, getComponentImportPaths,
} from "./component-templates.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const appDir = resolve(__dirname, "../apps/nuxt-app");

function main() {
  const pagesDir = resolve(appDir, "pages");
  const layoutsDir = resolve(appDir, "layouts");
  mkdirSync(pagesDir, { recursive: true });
  mkdirSync(layoutsDir, { recursive: true });

  const expectedPageFiles = new Set<string>();

  const generated: string[] = [];

  for (const name of reactComponentNames) {
    if (childOnlyComponents.has(name)) continue;

    const dirName = name.replace(/^Sgds/, "");
    const slug = dirName.toLowerCase();
    const tag = "sgds-" + dirName.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "");
    const html = generateHtmlTemplate(tag);
    const imports = getComponentImportPaths(tag);
    // Also add Button import if template has a trigger button
    if (html.includes("<sgds-button")) {
      const btnPath = "@govtechsg/sgds-web-component/components/Button/index.js";
      if (!imports.includes(btnPath)) imports.push(btnPath);
    }
    const importLines = imports.map(p => `import "${p}";`).join("\n");

    const pageContent = `<script setup lang="ts">
${importLines}
</script>

<template>
  <div class="sgds-container-sidebar sgds:py-layout-md">
    <h1 class="sgds:text-display-sm sgds:font-bold sgds:leading-xl sgds:tracking-tighter sgds:mb-gap-text-2-xl">
      ${dirName}
    </h1>
    <div class="sgds:mt-gap-text-md">
      ${html}
    </div>
  </div>
</template>
`;
    expectedPageFiles.add(`${slug}.vue`);
    writeIfChanged(resolve(pagesDir, `${slug}.vue`), pageContent);
    generated.push(dirName);
  }

  const sidebarItems = generated
    .map(name => `          <sgds-sidebar-item name="${name.toLowerCase()}" title="${name}">
              <NuxtLink to="/${name.toLowerCase()}"></NuxtLink>
            </sgds-sidebar-item>`)
    .join("\n");

  const layoutContent = `<script setup lang="ts">
import "@govtechsg/sgds-web-component/components/Sidebar/index.js";
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();
const active = computed(() => {
  const path = route.path.replace("/", "");
  return path || "accordion";
});
</script>

<template>
  <div class="sgds:flex sgds:min-h-screen">
    <sgds-sidebar :active="active" variant="persistent" class="sgds:h-screen sgds:sticky sgds:top-0">
      <div slot="upper" class="sgds:text-subtitle-sm sgds:font-semibold">SGDS E2E Nuxt</div>
      <sgds-sidebar-section name="components" title="Components">
${sidebarItems}
      </sgds-sidebar-section>
    </sgds-sidebar>
    <div class="sgds:flex sgds:flex-col sgds:w-full">
      <slot />
    </div>
  </div>
</template>
`;
  writeIfChanged(resolve(layoutsDir, "default.vue"), layoutContent);

  const appContent = `<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
`;
  writeIfChanged(resolve(appDir, "app.vue"), appContent);

  const indexContent = `<script setup lang="ts">
navigateTo("/${generated[0].toLowerCase()}", { redirectCode: 302 });
</script>

<template>
  <div></div>
</template>
`;
  expectedPageFiles.add("index.vue");
  writeIfChanged(resolve(pagesDir, "index.vue"), indexContent);

  // Clean stale files from previous runs
  removeStaleFiles(pagesDir, expectedPageFiles);

  console.log(`Generated ${generated.length} component pages, sidebar layout, app.vue, and index.vue for Nuxt`);
}

try {
  main();
} catch (err) {
  console.error("Fatal error:", err);
  process.exit(1);
}
