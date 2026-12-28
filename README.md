# Headunit Hacking / Android Auto on a Kenwood DMX1029BT

I wanted a Subaru splash screen on my Kenwood DMX1029BT-M. I ended up with wired Android Auto, my own Liberty STi V5 interface and a dashboard talking directly to my OBD adapter.

**[Read the build log](https://michaeljclarkk.github.io/kenwood-dmx1029bt/)** · **[Try the touchscreen](https://michaeljclarkk.github.io/kenwood-dmx1029bt/preview/)** · [Try the skills](embedded-development-skills/README.md) · [Run the bench examples](#run-the-examples)

<p align="center">
  <a href="https://michaeljclarkk.github.io/kenwood-dmx1029bt/">
    <img src="assets/kenwood-before-after.png" width="512" alt="My Kenwood DMX1029BT before and after. The factory home screen has five icons and an empty bottom-right corner. My Liberty STi interface puts Android Auto in that spot.">
  </a>
</p>

I wrote up how I found the right bitmap, ran bits of the native RV64 code on my PC, got a picture over USB and worked out why the stereo was sending my phone 19.62 seconds of silence.

I turned the parts I kept repeating into eight Codex skills. There’s a little headunit exercise you can run on your PC to see how they work.

## Try the skills

Use Python 3.10 or newer. From the repo root, run the offline tests and try the installer in an isolated directory.

```sh
cd embedded-development-skills
python -B -m unittest discover -s tests -v
python -B install.py --dest ../../skills-sandbox
```

To install into Codex, run `python -B install.py` from the same directory and start a fresh session. The installer puts all eight skills side by side, including both specialisations. It leaves different existing copies alone. REA and native emulation tools are separate.

| What I’m working on | Skill |
| --- | --- |
| Comparing a rebuilt image with the original | [firmware-roundtrip](embedded-development-skills/firmware-roundtrip/SKILL.md) |
| Reproducing a fault in a small part of the firmware | [firmware-emulation](embedded-development-skills/firmware-emulation/SKILL.md) |
| Running and comparing a headunit’s native launcher | [virtualise-headunit](embedded-development-skills/virtualise-headunit/SKILL.md) |
| Connecting a new feature to existing services | [embedded-feature-integration](embedded-development-skills/embedded-feature-integration/SKILL.md) |
| Prototyping screens and replaying touch events | [embedded-ui](embedded-development-skills/embedded-ui/SKILL.md) |
| Picking the next observation to make in the car | [hardware-feedback-loop](embedded-development-skills/hardware-feedback-loop/SKILL.md) |
| Inspecting a supported Allwinner Melis layout | [allwinner-melis](embedded-development-skills/specialisations/allwinner-melis/SKILL.md) |
| Assessing wired projection and media support | [android-auto-retrofit](embedded-development-skills/specialisations/android-auto-retrofit/SKILL.md) |

The [receiver exercise](embedded-development-skills/evaluation/EXERCISE.md) starts with five tiles and one empty spot. The goal is to add a working coolant gauge, handle missing readings and keep the original controls working. It runs entirely on the PC.

## Run the examples

From the repo root, use Python with assertions enabled. The first two commands use the standard library.

```sh
python bench.py
python rea_window.py demo.json launch.bmp 0x1200 0x80 --prefix 0x1000
```

- **Ring buffer**. An empty 6 MiB ring can have only 80 contiguous bytes left before wrap. The test writes a 179-byte packet in two pieces and reads the whole thing back.
- **Microphone**. I model a sink that acknowledges every valid block. Compare the sample spans of the two near-silent inputs with the generated test waveform. The block counts are illustrative. No voice recording is included.
- **REA**. I made `demo.json` to demonstrate selected fields in a format 2 `inspect_file_strings` export. Expect hits at file offsets `0x1200` and `0x1230`. The runs differ by one byte and the third is outside the chosen window. A match is a lead. Only a directory record can settle the name length in this example. The script examines existing records locally. It prints offsets and lengths without echoing file paths or strings. For a real export, use records from one artifact at a time. Prefix subtraction makes sense only if the load mapping is linear and known.

## Try RV64 execution

For the optional test I used [Unicorn](https://github.com/unicorn-engine/unicorn) 2.1.4 in a Python environment.

```sh
python -m pip install unicorn==2.1.4
python bench.py --rv64
```

Six rectangle lookups run through a tiny hand-written RV64IM multiply/add routine. The test locates the data above 4 GiB so a truncated pointer fails. The instructions and rectangles are original examples. They do not implement a headunit emulator or use the manufacturer's code.

For the analysis tools see [Reverse Engineer Anything](https://github.com/morluto/rea), [Ghidra](https://github.com/NationalSecurityAgency/ghidra) and [Capstone](https://github.com/capstone-engine/capstone). This is a personal project, independent of the manufacturers.

## Build the site

The [article](docs/README.md) is the source for GitHub Pages. See [the site instructions](PAGES.md) to preview or publish it.
