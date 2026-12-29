export interface HetiPluginOptions {
  /** Root class name. Defaults to `heti`. */
  className?: string
  /** Emit Heti's local `@font-face` declarations. Defaults to `true`. */
  fonts?: boolean
}

interface HetiPlugin {
  (options?: HetiPluginOptions): { handler: () => void }
  __isOptionsFunction: true
}

declare const plugin: HetiPlugin
export default plugin
