# Animation system

Motion is intentionally CSS-first: cards rise by a few pixels on hover, page content uses a short rise/fade entrance, buttons transition in 160ms, and loading lines shimmer gently. Transforms and opacity are preferred to layout-affecting properties.

The global reduced-motion media query collapses nonessential transitions and animations for users who request reduced motion. No interaction is delayed to show an animation, and server confirmation always controls booking success.
