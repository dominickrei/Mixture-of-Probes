# Mixture of Probes project page

Standalone static site for the NeurIPS 2026 paper. Open `index.html` locally, or run `python3 -m http.server` from this directory.

The gallery contains fresh, selected predictions from the ADL and music paper checkpoints using the MoP release inference code at commit `68016de`. Video inference samples at one frame per second with a maximum of 40 frames. Audio inference uses the release spectrogram preprocessing on 16 kHz mono PCM. Decoding is greedy with a limit of 80 new tokens. Each example has a playable input, a transcript, and a downloadable MP4 with the question and answer rendered below the input. The spectrograms in the audio players are visualizations for the viewer.

The layout uses the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template/tree/d38af1ccae1ce82c3404d2820c4c646afd409f81). Its styles and carousel library are in `static/`. Edit the paper details and sections in `index.html`. Full prompts, outputs and input sources are in [examples.json](examples.json). [Media credits](credits.html) lists performance licenses and adaptations. The gallery contains public VisCoP demonstration clips and openly available performance excerpts.

## GitHub Pages

Publish the root of the `gh-pages` branch in the standalone `Mixture-of-Probes` repository. All site assets use relative URLs. To move the page, push this branch to the destination project repository and select the same Pages source. It has no build step or dependency on a profile website.
