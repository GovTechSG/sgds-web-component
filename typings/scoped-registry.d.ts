/**
 * Type augmentations for the native Scoped Custom Element Registry API.
 * @see https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry/CustomElementRegistry
 */

interface ShadowRootInit {
  customElementRegistry?: CustomElementRegistry;
}

interface CustomElementRegistry {
  initialize(target: ShadowRoot | Document): void;
}


interface ShadowRoot {
  customElementRegistry?: CustomElementRegistry;
}
