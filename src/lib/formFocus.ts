export function revealConfirm(): void {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLElement>('.confirm')?.scrollIntoView({
        block: 'start',
        behavior: 'smooth',
      })
    })
  })
}

export function focusFirstInvalid(form: HTMLFormElement): void {
  window.requestAnimationFrame(() => {
    const target =
      form.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      form.querySelector<HTMLElement>('.error')
    if (!target) return
    target.scrollIntoView({ block: 'center', behavior: 'smooth' })
    if (target.matches('input, select, textarea, button')) {
      target.focus()
      return
    }
    const field =
      target.parentElement?.querySelector<HTMLElement>('input, select, textarea') ??
      target.closest('fieldset')?.querySelector<HTMLElement>('input, select, textarea') ??
      target.parentElement?.parentElement?.querySelector<HTMLElement>(
        'input, select, textarea',
      )
    field?.focus()
  })
}
