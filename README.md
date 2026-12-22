# Tiny Turbo

**Play:** https://thikander.github.io/tiny-turbo/

A low-res instrument cluster for a small turbo car with a CVT, running in one HTML file. It comes in two looks: a glowing digital cluster (the default) and a 90s-style analog one with a red brushed plate, white dials, red needles and a drum odometer; switch with **ANALOG/DIGI** in settings. The car is simulated, the engine sound is synthesized live in the browser, and there is a 3D road view and a small mochi travel buddy that reacts to how you drive and to the trip.

![Cluster and road view](screenshot.png)

### v4: cockpit view (preview)

**Play v4:** https://thikander.github.io/tiny-turbo/v4/

The same car and cluster, seen from the driver's seat of a right-hand-drive car. The road's vanishing point sits straight ahead of the driver, and the hood, wipers, mirror, binnacle and steering wheel all line up on that axis. The cabin works:

| Control | Key | Click / tap |
| --- | --- | --- |
| Horn | `H` (hold) | Steering wheel rim. The car ahead moves over if the other lane is clear |
| Hazard lights | `Z` | Red button on the console |
| Headlights: AUTO / OFF / LOW / HIGH | `V` | Right stalk. High beam reaches about twice as far |
| Wipers: OFF / INT / LO / HI | `X` | Left stalk. Rain beads build up on the glass and the blades clear them |
| A/C on/off | `C` | A/C button. The compressor loads the engine and cools the cabin; FAN and the temperature knob are clickable too |
| Radio: LO-FI / CITY / NIGHT / OFF | `M` | Radio display or TUNE knob; VOL knob sets the radio volume |
| Gear | `P R N D S L` | Letters on the shifter gate |
| Start / stop | `I` | Ignition key |
| Charm | | Click the charm under the mirror to change it; it swings with the car |

On a phone held upright, v4 zooms into the driver's side so the cluster stays readable; turn the phone sideways to see the whole cabin.

### v5: pixel-art cockpit (preview)

**Play v5:** https://thikander.github.io/tiny-turbo/v5/

- **Steering:** hold `←` / `→` (`◀` / `▶` on the pad) to steer freely. The car stops at the edge of the road. `Q` / `E` are the turn signals.
- **Radio:** it comes on with the ignition. `M` or the radio display tunes real Thai stations live, plus the three built-in ones that work offline. Click the left or right half of the display for the previous or next station; the six buttons under it are presets. Streams come from the stations themselves and are listed by [Radio Browser](https://www.radio-browser.info/), so one can go off air.

- **Ignition key:** click for ON (click again for OFF), hold to turn it to START until you let go, or double-click to switch on and start. `I` still works.
- **Gear lever:** drag it, click a letter, or use the keys. It will not leave P without the brake. The mouse wheel over it does manual steps in D and S.
- **Garage:** parts change in the picture as you pick them. Open the hood (settings, or stop and tap a part). Engine, turbo, intake, exhaust, ECU, final drive, tyres, brakes, suspension and weight each have their own levels, plus the 180 km/h limiter and 13 paints or your own colour. Power, 0-100 and top speed come from a test run of the same simulation.
- **Road:** 3D houses, shops, hills, tunnels, temples and bridges with real depth, sunlight, cast shadows and lit windows at night. New places: village, mountain and river bridge.

The v4 cabin redrawn as pixel art, with a curved tachometer, textured roads and tree sprites. The keys are the same as v4. Every control moves when you use it: the key turns through OFF, ON and START, the lever slides along the P R N D S L gate, the stalks tilt and twist, and the knobs and sliders follow their settings.

**HOOD** in settings opens the engine bay (the car must be stopped). The engine rocks on its mounts, the belt, throttle and turbo follow the revs, and the bay takes the car's paint colour and the time of day. `Z` or a tap zooms in.

## Controls

| Key | Action |
| --- | --- |
| `I` | Start / stop the engine (gear must be in P or N) |
| `↑` | Throttle. Hold `Shift` for part throttle |
| `↓` | Brake |
| `Space` | Handbrake |
| `P` `R` `N` `D` `S` `L` | Gear selector. Leaving P needs the brake held |
| `+` / `-` | Manual steps (M1 to M7) in D or S |
| `←` / `→` | Turn signal. Above 25 km/h it also changes lane |
| `T` | Trip computer page: trip, average km/L, range, instant km/L, outside temperature |
| `Esc` | Pause |

On phones and tablets a handheld-style touch pad appears instead (toggle it with **PAD** in settings):

| Button | Action |
| --- | --- |
| `START` | Start / stop the engine |
| `A` / `B` | Gas / brake (hold) |
| `P` `R` `N` `D` `S` `L` | Gear selector. Hold `B` to leave P |
| `▲` / `▼` | Manual steps |
| `◀` / `▶` | Turn signal / lane change |
| `HAND BRAKE` | Toggle handbrake |
| `PAUSE` | Pause |

Tap the cluster to change the trip computer page. Everything else lives behind the gear button in the top-right corner. A short how-to dialog shows on the first visit; **HELP** brings it back. Thai is the default for every menu, the pad, the dialog and mochi; **TH/EN** switches language and the choice is remembered. The cluster itself always stays in English, like a real car.

**The game:** traffic shows up ahead as dark shapes with tail lights you can spot from far away. Change lane with `←` / `→` (or `◀` / `▶` on the pad) to get past. Hit a car and the run ends on a screen showing how far you drove; press any key or tap to go again. Traffic is light, a few cars at a time; switch it off with **TRAFFIC** in settings for a plain night drive.

Sound starts on the first key press or click. Use headphones or decent speakers; most of the engine note is low frequency.

To drive off: press `I`, wait for idle, hold `↓` and press `D`, then hold `↑`.

## The road

- The view is from the driver's seat, looking over the hood, with spring-damped body pitch, cornering roll, and environment reflections sweeping across the hood (**PAINT** in settings cycles JDM hood colours, including carbon weave).
- A segment-based 3D road with real curves and hills: crests hide what is behind them, and uphill or downhill grades slow or push the car.
- Scenery changes at random every 1 to 3 km between fields, mountain forest with tunnels, city, coast, Thai rice paddies and highway, crossfading between them.
- A day clock starts at your local time and runs one game minute per second, with sunrise, sunset, stars, moon and clouds. Rain and thunderstorms come and go and leave the road wet.
- Light and textures: mipmapped procedural asphalt, shoulders, biome terrain and wet puddles rendered per pixel, with 2D dual headlight cones, radial streetlamp and tunnel pools, directional sun/moon sheen, cast shadows, traffic brake-light ground glow, tunnel portal daylight bleed, and branching lightning in storms. Cars, buildings and tunnels are drawn as 3D boxes with ground contact shadows.
- Speed blur: above about 50 km/h the edges of the view smear toward the vanishing point, with streaks and a slight vignette that grow with speed.

## Tuning

**TUNE** in settings steps through realistic upgrade stages for the 1.3 turbo. The button shows the peak power from a quick dyno pull of the simulated engine. The choice is remembered.

| Stage | What it is | Peak | 0–100 km/h | Top speed |
| --- | --- | --- | --- | --- |
| Stock | factory | 106 PS | 10.0 s | 193 km/h |
| Stage 1 | ECU remap: more boost, 6,700 rpm limit | 117 PS | 9.2 s | 201 km/h |
| Stage 2 | + intake, intercooler, sport cam & flywheel, firmer suspension, 7,000 rpm | 148 PS | 7.6 s | 222 km/h |
| Stage 3 | + big turbo, racing flywheel, high-lift cam & coilovers, 7,400 rpm | 179 PS | 6.5 s | 242 km/h |

**180 LIMIT** switches on a Japanese-market style speed limiter that cuts fuel at 180 km/h. **TCS** toggles traction control for front-wheel spin in rain or tuned launches.

## What is simulated

- **Engine:** 1.3 L turbo four-cylinder with a torque curve, friction and pumping losses, idle control with cold fast idle, a rev limiter at 6,500 rpm, and fuel cut on overrun.
- **Turbo:** spool depends on exhaust flow, so boost comes in with lag. A sharp lift with boost in the manifold opens the blow-off valve.
- **Transmission:** torque converter that slips at low speed and locks up above about 18 km/h, feeding a belt CVT.
  - `D`: continuous ratio, changing to stepped "D-step" shifts under heavy throttle.
  - `S`: 7-step sport mode.
  - `+` / `-`: manual mode.
  - `L`: holds a low ratio for engine braking.
- **Vehicle:** mass, longitudinal load transfer, front tyre slip (wet and cornering grip loss), ABS, TCS, rolling resistance, aero drag, brakes, and creep in gear.
- **Cluster:** spring-damped needles, a speedo that over-reads by about 2% like a real one, a bulb check at key-on, a buffered temperature gauge, a damped fuel gauge with a low-fuel lamp, a blue cold-engine lamp, a trip computer and a rolling drum odometer. The odometer, trip, fuel and oil level are saved between visits.
- **Gauges:** coolant and oil temperatures warm up over time. Oil pressure follows rpm and oil temperature. Fuel use is based on engine power. Battery voltage drops while cranking.

## Sound

There are no audio samples; everything is generated in an AudioWorklet:

- **Engine:** a sporty turbo four with a straight-through sport exhaust. Firing pulses come through unequal header runners, then header, mid-pipe and tail-pipe resonances, a bright muffler and a cabin drone. Pulse turbulence adds the rasp, the intake hardens past about 5,200 rpm, and idle has a slight lope that is rougher when cold.
- **Start sequence:** key-on relay click and fuel pump prime, the starter solenoid, ring-gear whine loaded by each compression stroke, coughs as it catches, the starter pinion spinning out, then the flare.
- **Turbo:** whistle, compressor whoosh, wastegate chatter at full boost, and a blow-off valve with a short flutter. Lifting off hard from high rpm gives JDM-style overrun pops: a very short pressure spike that rings briefly in the exhaust (like a balloon pop), sometimes doubled or tripled, then a short crackle (more in S and manual and on the limiter).
- **Car:** slip-driven tyre squeal and wet scrub, brake pad hiss and an occasional squeal at low speed, a body settle when you stop, the handbrake ratchet, gear lever detents through the gate, the turn-signal relay tick and tock, a reverse buzzer, CVT whine, and tyre, wind and road-joint thumps.
- **World:** rain on the roof, thunder, echo in tunnels and a short cabin reverb.

## Run locally

Open `index.html` in a browser. No build step, no dependencies.
