## 2025-05-18 - Keyboard Accessible File Input Triggers

**Learning:** Hiding file inputs with `class="hidden"` completely removes them from the document flow and tab order, preventing keyboard-only users from focusing or triggering file uploads.
**Action:** Replace `class="hidden"` with `class="sr-only"` on custom file inputs, and style the parent container or label with `focus-within:ring-2` to provide clear focus indicators during keyboard navigation.
