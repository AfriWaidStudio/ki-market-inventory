<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the P2P Scanner under the authenticated route tree; its authenticated server function fetches public exchange feeds, persists user-scoped snapshots, meters scans, and computes results through the shared fee/slippage engine so public feed I/O and private records stay server-scoped.
