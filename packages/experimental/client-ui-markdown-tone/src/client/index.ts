/**
 * Browser-only plugin: installs the assistant-Markdown semantic palette.
 * The stylesheet is a module resource, so unloading the plugin removes it.
 */
import './markdown-tone.css'

/** Registers no slots, services, or listeners; the stylesheet is the contribution. */
export function apply(): void {}
