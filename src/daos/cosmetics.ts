// Public entry for cosmetics. Loading the linker first guarantees `linked` is populated
// even when this module is imported directly instead of through the package root.
import './internal/links';
export * from './internal/cosmetics';
