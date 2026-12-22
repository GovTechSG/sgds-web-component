# Styling with component-specific tokens

Some SGDS components expose **CSS custom properties** that let you fine-tune their appearance beyond what attributes offer. These tokens follow the naming pattern `--sgds-<component>-*` and are listed in each component's **CSS Custom Properties** table in its API docs.

## How it works

Component-specific tokens are defined on the component's `:host` with sensible defaults. Override them by targeting the component's tag selector in your stylesheet.

```css
sgds-system-banner {
  --sgds-system-banner-max-width: none;
}
```

The override cascades to all instances of that component. To scope it to a single instance, use a class or attribute selector.

```html
<sgds-system-banner class="wide">
  ...
</sgds-system-banner>
```

```css
sgds-system-banner.wide {
  --sgds-system-banner-max-width: none;
}
```

## Finding available tokens

Open any component's page in Storybook and scroll to the **CSS Custom Properties** table. It lists every token the component exposes, its default value, and a description.

> Component-specific tokens are still in development and not yet available across all components. If a component's page does not have a CSS Custom Properties table, it does not have any overridable tokens yet.
