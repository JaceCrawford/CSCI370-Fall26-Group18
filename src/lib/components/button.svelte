<script>
  let {
    variant = 'primary',
    size = 'md',
    children,
    ...restProps
  } = $props();
</script>

<button class="btn {variant} {size}" {...restProps}>
  {@render children?.()}
</button>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
  }

  .btn:hover:not(:disabled) {
    opacity: 0.9;
  }

  .btn:active:not(:disabled) {
    transform: scale(0.98);
  }

  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Variants */
  .primary {
    background-color: #ff3e00;
    color: white;
  }

  .secondary {
    background-color: #e2e8f0;
    color: #1e293b;
  }

  .danger {
    background-color: #ef4444;
    color: white;
  }

  /* Sizes */
  .sm {
    padding: 0.4rem 0.8rem;
    font-size: 0.875rem;
  }

  .md {
    padding: 0.6rem 1.2rem;
    font-size: 1rem;
  }

  .lg {
    padding: 0.8rem 1.6rem;
    font-size: 1.125rem;
  }
</style>
