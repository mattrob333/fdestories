function renderTemplate(el: HTMLElement, template: string, placeholder: string, value: string) {
  el.textContent = '';
  if (!placeholder || !template.includes(placeholder)) {
    el.append(document.createTextNode(template));
    return;
  }
  const parts = template.split(placeholder);
  parts.forEach((part, idx) => {
    if (part) el.append(document.createTextNode(part));
    if (idx < parts.length - 1) {
      const slot = document.createElement('span');
      slot.className = value ? 'prompt-slot prompt-slot-filled' : 'prompt-slot';
      slot.textContent = value || placeholder;
      el.append(slot);
    }
  });
}

function initPromptBuilders() {
  const roots = document.querySelectorAll<HTMLElement>('[data-prompt-builder]');
  for (const root of roots) {
    const input = root.querySelector<HTMLInputElement | HTMLTextAreaElement>('[data-prompt-input]');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-prompt-card]'));
    if (!input || !cards.length) continue;

    const update = () => {
      const val = input.value.trim();
      for (const card of cards) {
        const template = card.dataset.template ?? '';
        const placeholder = card.dataset.placeholder ?? '';
        const preview = card.querySelector<HTMLElement>('[data-prompt-preview]');
        const copyBtn = card.querySelector<HTMLButtonElement>('button[data-copy]');
        const finalText = placeholder && val ? template.replaceAll(placeholder, val) : template;
        if (preview) renderTemplate(preview, template, placeholder, val);
        if (copyBtn) copyBtn.dataset.copy = finalText;
      }
    };

    input.addEventListener('input', update);
    update();
  }
}

initPromptBuilders();
