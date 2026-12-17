# Shared Reading Analysis pilot

The HTML is a **byte-identical**, independently bundled asset from
`edu-matthew-pham/waypoints-tools`, commit `c492af329f4ca84b82bb4507c717c996f0c4e0f2`,
`app-builder/templates/reading-analysis.html` (HAX Reading Analysis 26.12.0).
It contains the same component adapter, fonts, icons and licence notices as App Builder.
Do not edit the generated HTML here. Update the canonical App Builder
source/build, then copy the generated asset and record its new commit.

Tutorials' `widgets/reading.js` supplies the passage/question/answer in
the JSON configuration marker and receives only primitive answer results
via the existing adapter. It translates those to the board check format.
The sandbox has no same-origin permission, and the bundled CSP blocks
external connections. No student answer text, learning record or
identity is forwarded. The asset loads only when the reading board is used.

This is a pilot, not a general HAX integration or a migration of the
existing cohesion board. It supports select-one sentence evidence
tasks with author-planted answers only.
