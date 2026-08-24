## 2025-08-24 - Accessible Custom File Upload Triggers in Tailwind/Svelte

**Learning:** Hiding file input elements with `hidden` (`display: none`) removes them from keyboard tab navigation and screen reader trees. Replacing `hidden` with `sr-only` on the `<input>` element and styling the container `<label>` with `focus-within:ring-2` allows keyboard users and screen readers to focus and trigger custom file attachment inputs naturally.
**Action:** Always use `sr-only` and `focus-within:ring-2` on `<label>` wrapper for custom file input controls instead of `class="hidden"`.
