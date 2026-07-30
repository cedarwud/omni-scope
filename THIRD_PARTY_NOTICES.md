# Third-Party Asset Notices

This file covers demo assets only. They are not required by the reusable
`SceneViewport` foundation.

The package is currently marked `UNLICENSED`. This notice documents asset
provenance; it does not grant rights to the original source code or either
asset.

## Flying Drone (`src/demo/assets/uav.glb`)

- Title: **Flying Drone**
- Creator: **DogexorRexUwU**
- Source:
  <https://sketchfab.com/3d-models/flying-drone-2ecfb55304a043a2a86353f70cc1cf92>
- License: [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)

Modifications in this repository:

- converted the archived specular-glossiness materials to current
  metallic-roughness PBR materials;
- removed three animations that the demo did not play;
- deduplicated repeated materials and textures, quantized mesh data, and
  recompressed base-color textures.

The file has no animation clips, but it retains a skinned hierarchy. It has not
been converted into a fully baked static mesh.

The creator attribution and source link must remain with redistributed copies.

## NTPU scene (`src/demo/assets/NTPU.glb`)

The original source and redistribution license were not recorded in this
repository. The GLB includes an embedded image named
`EXPORT_GOOGLE_SAT_WM`, which appears to be a satellite basemap export.
That filename is provenance evidence, not proof that redistribution rights
have been granted.

The same GLB contains identifiers including `map_13.osm_buildings`,
`map_13.osm_roads_*`, and `map_13.osm_paths_*`, suggesting that some geometry
may be derived from OpenStreetMap data. Those identifiers are also provenance
clues, not a complete attribution record. Confirm the actual source, applicable
license, and attribution requirements (see
<https://www.openstreetmap.org/copyright>) before redistribution.

Modification in this repository:

- re-encoded the dominant embedded PNG texture as a high-quality JPEG to
  reduce the demo download size.

Treat this asset as local demonstration material. Confirm its source and usage
rights, or replace it with an asset you control, before external distribution.
