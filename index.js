/**
 * NewHot DSH plugin — host half.
 *
 * The browser bundle is declared through `dsh.client` in package.json and served
 * by client-modules. The host half only needs to exist so the package has an
 * entry in the Loader; it registers no routes and touches no files.
 */

export const name = 'dsh-plugin-newhot'

/**
 * DSH plugin entry point.
 *
 * All slots live in the browser bundle, but the module still exports `apply(ctx)`
 * so the Loader can mount the package according to the DSH plugin contract.
 */
export function apply(ctx) {
  void ctx
}
