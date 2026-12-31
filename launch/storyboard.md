# 45-second video storyboard

Captions and timings below are generated from `data/case.json`, so they match the app exactly. The header stays on screen throughout: case name, “Allegations per DOJ indictment — defendants presumed innocent”, and “Update: Saab pleaded guilty Sept. 15, 2026. El Hage’s charge is pending.”

| Seconds | Date shown | On-screen caption | What moves |
|---|---|---|---|
| 0.0–4.5 | (none) | **Hook:** “I turned a federal money-laundering indictment into a living map in a weekend.” <br>Caption bar: “Built from public DOJ court documents. Allegations are not findings.” | A light beam sweeps left to right and briefly exposes the whole network. |
| 4.5–8.1 | Oct 2015 | “Prosecutors allege a scheme begins around Venezuela’s food-aid program.” | Alleged conspirators, three defendant nodes, Venezuelan government and CLAP ignite; grey structure lines draw. |
| 8.1–11.9 | Oct 2015 onward | “Alleged bribes to public officials secure lucrative food contracts.” | Public officials ignite; red bribe line draws, then the blue contract line. Particles travel along both. |
| 11.9–15.7 | Oct 2015 onward | “Alleged cover: shell companies, false invoices, falsified shipping records.” | Shell companies, Colombia and Mexico ignite; dotted lines show allegedly false import records. |
| 15.7–19.4 | Oct 2015 onward | “Hundreds of millions of dollars meant for food are allegedly skimmed.” | Thick green line draws from CLAP to the shell companies, labeled “Hundreds of millions.” |
| 19.4–23.1 | Oct 2015 onward | “Some proceeds allegedly move to and through U.S. bank accounts.” | U.S. bank accounts ignite; green line arrives from the shell companies. |
| 23.1–26.9 | Around 2019 | “As sanctions bite, billions in state-owned oil are allegedly sold under false pretenses.” | PDVSA, the largest node, ignites; line labeled “Billions in oil” draws to the conspirators. |
| 26.9–30.5 | 2019 to Jan 2026 | “Oil proceeds allegedly pass through U.S. accounts to promote the scheme.” | Second green line draws from the conspirators to the U.S. accounts. |
| 30.5–34.0 | Jan to May 2026 | “The indictment is filed Jan. 14; Saab appears in a Miami court May 18.” | The network dims; Saab’s node is lit. |
| 34.0–37.4 | Sept 15, 2026 | “Saab pleads guilty to conspiracy to launder monetary instruments.” | “Pleaded guilty” appears above Saab. |
| 37.4–41.0 | Dec 29, 2026 | “DOJ announces El Hage’s first court appearance. He is presumed innocent.” | El Hage’s node is lit; “Presumed innocent” appears above it. |
| 41.0–45.0 | (none) | **End card:** “Every link traces to a public DOJ document.” <br>“El Hage is presumed innocent. Saab pleaded guilty Sept. 15, 2026.” <br>Caption bar: “United States v. Alex Nain Saab Moran et al., No. 26-CR-20020 (S.D. Fla.)” | Network fades behind the end card. |

## Recording it

A finished video is in `fraud-ring-xray-45s.mp4`. Use these steps only to record your own version.

1. Open `index.html` in Chrome on a 1920×1080 display (or set the OBS canvas to 1920×1080, 60 fps).
2. Start the screen recorder, then press **R** or click **Record mode**. Controls hide, the page goes full screen, and the opening frame holds for 6 seconds.
3. Trim that hold and Chrome’s “press Esc” notice from the start. The story then runs exactly 45 seconds.
4. Press **Esc** to leave record mode.

The video works without sound; all narration is on screen. For the LinkedIn cover image, use a frame from about 2.5 seconds in, when the full network is visible behind the hook.
