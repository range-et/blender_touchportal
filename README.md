# Blender Touch Portal

Monad-themed Blender Viewpad for a keyboard without a numeric keypad. The page uses Touch Portal's native Windows keyboard actions and Blender's standard keymap; no Blender add-on or Emulate Numpad setting is required.

Open **Blender Viewpad** from the shared Touch Portal Home page. Keep Blender in front and the mouse over its 3D viewport when tapping shortcuts. Blender shortcuts follow the editor under the pointer. Move, rotate, scale and duplicate start interactive tools: finish with the mouse/Enter or use CANCEL. Buttons send shortcuts to the foreground application, so return to Blender before pressing them.

The panel includes all six axis views, perspective/orthographic toggle, opposite view, camera, local view, frame selected/all, orbit/pan/zoom, editing and modeling shortcuts, and timeline controls. Exact commands are recorded in `docs/shortcuts.json`. Selection modes and other existing number-row shortcuts remain available on the physical keyboard.

Build: `node tools/build-blender.cjs`, then run `python tools/render-material-icons.py` with Pillow installed. `tools/deploy-blender.ps1 -Apply` backs up and installs only this page and its icons while Touch Portal is closed. The shared launcher is maintained outside the repositories in `C:/Users/range/Desktop/touchportal_shared/pages/(main).tml`; DCS pages remain in the DCS repo.

Icons are Google's Material Icons, coloured and padded for this layout; upstream font/codepoints and Apache 2.0 licence are in `assets/material-icons/`. Monad palette attribution is in `theme/`.

Validation status: installation and native desktop/mobile testing are recorded under `docs/`. Shortcut mappings were checked against the installed Blender 5.1 default keymap. No existing .blend files are edited during setup.

Latest mobile check: the user confirmed the corrected amber group borders sit in the gaps on the iPad after refresh. See docs/ui-hierarchy-20261103.md for calibration, backups and validation.

