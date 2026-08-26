# Palette's Journal

## 2025-05-15 - Accessible File Inputs and Focus Ring Indicators

**Learning:** Custom file input triggers hidden with `hidden` or `display: none` completely remove the file input from the screen reader focus order and keyboard tabbing. Using `sr-only` on the `<input type="file">` alongside `focus-within:ring-2` on the outer `<label>` container ensures screen readers and keyboard users can easily trigger file attachments.
**Action:** Replace `hidden` with `sr-only` on file inputs and style wrapper labels with `focus-within:ring-2`.
