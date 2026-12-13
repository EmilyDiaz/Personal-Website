export const stripUswdsAssets = {
  postcssPlugin: 'strip-uswds-font-and-image-assets',
  Once(root) {
    root.walkAtRules('font-face', (rule) => rule.remove())
    root.walkDecls((declaration) => {
      if (declaration.value.includes('.jpg')) {
        declaration.remove()
      }
    })
  },
}
