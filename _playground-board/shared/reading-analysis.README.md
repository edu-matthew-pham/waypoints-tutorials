# Shared Reading Analysis pilot

The HTML is a **byte-identical**, independently bundled asset from
[waypoints-components](https://github.com/edu-matthew-pham/waypoints-components),
version 0.1.0 (HAX Reading Analysis 26.12.0). The root
`shared-components.json` pins its source commit and SHA-256, as well as the
linear graph. The shared component source and build are maintained there.
Do not edit the generated HTML here. To upgrade, build the selected version
in that repository, copy the assets locally and update the pin, then run the
Tutorials validation, build and browser smoke tests.

Tutorials' `widgets/reading.js` supplies the passage/question/answer in
the JSON configuration marker and receives only primitive answer results
via the existing adapter. It translates those to the board check format.
The sandbox has no same-origin permission, and the bundled CSP blocks
external connections. No student answer text, learning record or
identity is forwarded. The asset loads only when the reading board is used.

This is a pilot, not a general HAX integration or a migration of the
existing cohesion board. It supports select-one sentence evidence
tasks with author-planted answers only.
