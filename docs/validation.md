# Setup validation — 2026-11-03

Installed in Touch Portal 4.7 as `pages/Blender/Viewpad.tml`, reached through the shared Tools Hub. Build produces 47 controls on an 8 × 6 grid, using the standard Blender keymap and native Touch Portal keyboard actions. All populated cells have icon assets. Layout and asset references were checked. Exact deployed hashes and prior copies are recorded in deployment-*.json files; local_archives/ holds rollback copies.

Shortcut definitions were read from the installed Blender 5.1 `scripts/presets/keyconfig/keymap_data/blender_default.py`: axis views 1/3/7 and Ctrl opposites, orbit 2/4/6/8, Ctrl-pan, numpad 5/9/0, decimal and divide. No Emulate Numpad preference was enabled. Windows numpad keycodes use location 4; the Touch Portal editor displayed the FRONT action as NumPad-1. A clean unsaved default Blender scene was opened and its splash dismissed for a test; existing .blend files were not edited.

Native Touch Portal preview found and corrected mid-word wrapping on several labels and compressed icons on merged buttons. The final preview showed complete labels with space between icon and text. Actual iPad-to-Blender keyboard injection remains pending reconnection; desktop configuration checks are not a substitute for that round trip.

Test with Blender foreground and the pointer over the 3D viewport: FRONT → TOP → RIGHT → BACK, FRAME SELECTED, two LOCAL VIEW presses, two EDIT/OBJECT presses, and ZOOM IN/OUT. Confirm the expected viewport name and changes. Check Ctrl-based BACK/PAN and Shift-based shortcuts separately. Do not test interactive transform commands on a valuable scene before confirming focus. If customized keymaps are used, update the corresponding native keyboard action.

Blender source location: `C:/Users/range/Desktop/blender_touchportal`. DCS pages and shared launcher integration: `C:/Users/range/Desktop/dcs`. No Blender add-on is installed.

## Live iPad check passed

On 2026-11-03, after reconnecting the iPad and requesting FRONT, TOP and Ctrl-based BACK with Blender foreground and the pointer over the viewport, the user reported: 'wow all the buttons work!' The mobile-to-Blender round trip is confirmed by the user. Treat this as a successful practical check, rather than an individually logged test of every one of the 47 controls. Earlier pending-test paragraphs describe the installation checkpoint before this confirmation.
