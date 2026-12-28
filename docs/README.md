# I wanted a Subaru logo. I ended up adding Android Auto to my Kenwood DMX1029BT.

*Liberty STi V5.0 · 2005 Subaru Liberty 3.0R · Kenwood DMX1029BT-M*

**NOTE — I’M NOT RESPONSIBLE FOR YOU BRICKING YOUR HEADUNITS.**

About two years ago I started trying to reverse engineer the firmware on my Kenwood DMX1029BT.

All I wanted to do was change the startup image.

It took me until April to do the obvious thing and email JVCKENWOOD Australia. This was the reply.

> Unfortunately the unit does not have the ability to officially change the startup splash screen.

Fair enough.

Anyway, I got the logo working.

The reason I’m writing this up is the empty spot in the bottom right of this photo.

![The original Kenwood Home screen with five sources and a blank lower-right corner.](images/01-home.png)
*In the car · Radio, USB, AV-IN, TEL, Bluetooth Audio and a perfectly good bit of real estate doing absolutely nothing.*

That’s where I launch Android Auto now.

I kept the same headunit, the factory amp and the steering wheel controls. My S23 plugs into the Kenwood over USB. The pillar mic works with Assistant. And if I leave the phone out of it altogether, I can pull up live engine data on the stereo.

All of this started because I couldn’t find a bloody button combination.

## 01 / I was quite happy with the stereo

I’d wired the Kenwood in place of the McIntosh unit in my Liberty. I’d already gone to the effort of getting it to play nicely with the rest of the car. What I really wanted was for it to look like Subaru had put it there.

I’d seen [this video](https://www.youtube.com/watch?v=LRZV2Y-V_CI) and figured there’d be a similar cheat code for mine. I couldn’t find it. By the time I sent that email in April I’d already had a crack at pulling the firmware apart.

When I came back to it I had a slightly different question. **Which file does the headunit actually open when I turn the key?**

My Information screen says **DMX1029BT-M**. The [Group B update](https://www.kenwood.com/cs/ce/mm/firmware/2023/2023a/eng.html) I worked from is `DMX129_04`, MPG `2510200001`. [Kenwood’s Australian spec sheet](https://www.kenwood.com/au/car/visual_navigation/dmx1029bt/) lists Mirroring OB for Android. Mine didn’t come with Android Auto.

The application runs on an Allwinner F133 under Melis. That gave me a 64-bit RISC-V application, the Orange GUI, a bunch of loadable modules and drivers, and eventually a second, completely different instruction set to deal with on the Bluetooth DSP.

I had one working stereo, and it was in the car. A copy of the update files was only going to be useful to me if the thing could still boot far enough to run the updater. I wanted to do as much as I could on the PC before taking another USB stick downstairs.

## 02 / Finding the right bloody bitmap

I used [Reverse Engineer Anything (REA)](https://github.com/morluto/rea) with Codex to keep track of what I was looking at. One of the most useful REA results in this entire project was what looked like a typo in a filename.

```text
inspect_file_strings   UTF-8   min length 5
MPG window             0x27A400 + 0x4204

0x27AC58    openscreenkenwood.bmp
0x27AD28    openscreenDMX150.bmpp    (+ a tab)
0x27B478    aoa.drv
```

That extra `p` is a good example of why I didn’t want to build a repacker around a string search. REA had found a run of printable bytes. The directory knew where the name ended.

The outer container is `IMAGEWTY`. Its `data_udisk.fex` entry starts at `0x27A400` and contains a Melis MINFS filesystem. My earlier parser had treated a file offset as a length. I’d spent time trying to work out what on earth I was looking at on the back of that assumption.

This is the bit of the corrected reader that matters, simplified to show one entry. `fs` starts at the MINFS header. `pos` is relative to it.

```python
from struct import unpack_from

def entry(fs, pos):
    off, stored, original, step, flags, chars, extra = unpack_from(
        "<3I4H", fs, pos
    )
    padded = (chars + 3) & ~3
    assert step == 20 + padded + extra
    assert pos + step <= len(fs) and off + stored <= len(fs)
    name = fs[pos + 20 : pos + 20 + chars].decode("ascii")
    return name, off, stored, pos + step
```

There are three different addresses just for the Kenwood splash. The filename is at `0x27AC58` in the image. The directory gives me `0x5BD4B0` relative to MINFS. Add the filesystem base and I get `0x8378B0`, where the actual resource starts. Its stored length is `0x171B`. That’s **5,915 bytes**.

It starts with `AZ10`. Four bytes of magic, a little-endian decoded length, five LZMA1 property bytes and a raw stream. Out comes an 800 × 480, top-down, 32-bit BMP. So much for my earlier theory about the splash being encrypted.

### Which one gets drawn?

There’s a Kenwood splash, a DMX150 splash and JVC artwork in the same update. Finding all three still left me with the original question.

Melis stores the load information with the module. For the executable entries I parsed the 32-byte section records as eight little-endian words.

```text
section offset | stored bytes | decoded bytes | bytes in memory
load address   | section type | flags         | codec
```

I rebuilt an ELF64 view for the analysis tools. I used the load addresses from the section records, took the entry point from the `ePDK.mod` metadata and accounted for the zero-initialised data. I put the first loadable bytes at file offset `0x1000` in that ELF. That last bit is my doing. It matters every time I move between a REA file offset and an address in Ghidra.

I narrowed REA’s `inspect_file_strings` to 956 bytes of `mixture.mod.elf`. Here’s how I pulled the hits out of a saved REA format 2 report. I’ve left the file paths out of the output.

```python
for record in report["records"]:
    if record["operation"] != "inspect_file_strings":
        continue
    if record["subject"]["name"] != "mixture.mod.elf":
        continue
    for hit in record["normalized_result"]["strings"]:
        pos = hit["offset"]
        if 0x5B0C <= pos < 0x5B0C + 0x3BC and "openscreen" in hit["value"]:
            print(hex(pos), hit["byte_length"])
```

Five hits. The first three ran on into other text. The last two were complete paths, 27 and 28 bytes long, at file offsets `0x5E10` and `0x5E30`. The loaded base was `0xE9B00000`.

```text
ELF file offset     0x5E30
less my header    − 0x1000
module offset       0x4E30
loaded address      0xE9B04E30

PC-relative reference in the Kenwood branch
0xE9B01218 + (4 << 12) - 0x3E8 = 0xE9B04E30
```

That’s the `AUIPC` / `ADDI` pair resolved by hand. I checked Capstone against the Ghidra decompile of the function at `0xE9B00C54`. In the file-loading branch it reads a byte at `context + 0x198B9`. The compiler built that displacement as `0x1A000 - 0x747`. A value of 1 selects DMX150. The other branch lands on the Kenwood path above.

That was enough to pick one resource and leave the others alone. I still had to get my image to fit.

My Subaru artwork started out as RGB565. After conversion to BGRA the full-colour version blew the budget. Nine colours got the solid fills and antialiased edges close enough, compressed to **5,688 bytes**. I had 227 bytes to spare.

| Where in the MPG | What I changed |
| --- | --- |
| `0x27AC48` | The two size fields in the existing directory record |
| `0x8378B0` | The new AZ10 resource and 227 bytes of padding |
| `0x100A400` | The stored 32-bit word sum for `data_udisk.fex` |

I checked every byte outside those three ranges, decoded both versions with Python’s liblzma and XZ for Java, then put the original resource back in a test copy. The result matched the original 18,265,088-byte input byte for byte.

Then I went downstairs.

![Subaru logo on the actual Kenwood display at startup.](images/02-subaru.png)
*In the car · This was the entire original scope of the project.*

I could’ve stopped here.

## 03 / What happens if I tap the empty spot?

I had a five-button Home screen. The stock hit-test routine was searching **eight** rectangles.

At `app_root.axf + 0x3A2B8`, with the application loaded at `0xE9200000`, the code walks the table at `0xE92CED18`. I was interested in index 5. It covered `(586, 278)` with a width of 174 and a height of 148. The artwork belongs at `(546, 278)`.

That 40-pixel difference turned up again much later when I was doing gestures. Raw X coordinates 40 through 839 map to LCD pixels 0 through 799.

The obvious thing to do was change five to six and see what happened. I’m glad I checked first. This model skips the DAB entry at the start of a six-entry resource table. One more pass through that loop would ask for index 6. I drew the extra tile separately.

### Running a very small part of my stereo on my PC

How much of the headunit did I have to emulate? For this particular question I needed 76 bytes of address space between the start of the lookup and the point where I wanted to stop.

I mapped the decoded sections at their original virtual addresses in [Unicorn](https://github.com/unicorn-engine/unicorn), put the packed touch coordinates in `a4` and read the result from `s2`. There was one catch. My Unicorn build didn’t implement the T-Head multiply-add in the middle of the lookup.

Here’s the interesting part of the harness, condensed. The sections are already mapped. I’ve shortened the register names and left the hook setup out.

```python
cpu.reg_write(A4, (y << 16) | x)
# A code hook stops a hit just before th.mula. A miss goes to DONE.
cpu.emu_start(LOOKUP, DONE, timeout=100_000, count=180)
if cpu.reg_read(PC) == MADD:
    check_expected_instruction(cpu, MADD)
    a1, t1, a5 = (cpu.reg_read(r) for r in (A1, T1, A5))
    cpu.reg_write(A1, (a1 + t1 * a5) & ((1 << 64) - 1))
    cpu.emu_start(MADD + 4, DONE, timeout=100_000, count=180)
assert cpu.reg_read(PC) == DONE
hit = cpu.reg_read(S2)
```

`LOOKUP` was `+0x3A2B8`, `MADD` was `+0x3A2FC` and `DONE` was `+0x3A304`. I checked the vendor instruction against a separately assembled `th.mula a1,t1,a5`. I supplied the effect of that one instruction and let the original load fetch the result. If I’d returned 5 from Python I’d have proved absolutely bugger all.

The early bench passed 25 touch checks and 66 routing checks. The CPU was running real RV64 code. I supplied the phone state, module services and bits of the OS that this test needed. I couldn’t tell from that whether the physical LCD was going to light up.

### My debug console was a button

The first version of the extension was 848 bytes. It changed one of the 105 files in the filesystem. I borrowed a phone icon, put a label under it and started making the label ridiculously specific.

![Home with the sixth tile reporting Touch OK.](images/03-touch.png)
*In the car · Touch OK. I pressed and released inside the same target. The original radio screen still opened.*

![The sixth tile now reports Worker OK.](images/04-worker.png)
*In the car · Worker OK. First tap queued the request. On the next tap I collected the reply, checked the task had exited and deleted its mailbox.*

![The same spot reports Module OK.](images/05-module.png)
*In the car · Module OK. Install, open, run the local version codec, close, exit and clean up. No phone involved yet.*

This is pretty much how I worked with Codex. I’d have one agent tracing a driver, another building a replay against the same firmware and another checking the assumptions behind it. I’d go down to the car, try the build and come back with a photo and something along the lines of “yep, that works” or “still grey”.

The bit that made working like that useful was deciding **before I left the PC what the photo would actually tell me**. I could pick the work back up hours later with a different agent and point at the exact condition that had been met.

## 04 / Getting Android Auto off the PC and into the car

I started with the head unit server in Android Auto on my Galaxy S23, an ADB tunnel and Google’s [Desktop Head Unit emulator](https://developer.android.com/training/cars/testing/dhu). I gave it an 800 × 480 touchscreen profile and asked for 30 fps. I checked that the phone negotiated protocol 1.7 and returned different frames when I went Home. I didn’t measure 30 fps.

That gave me a working example of what the phone should do. I could now substitute my receiver for Google’s in the PC tests and keep the phone the same.

I also looked at other Allwinner/Melis units that shipped with Android Auto. At one point I had a B5300 module loading in isolation. The donor application and mine wanted some of the same virtual addresses. I could run them in separate emulated machines and compare what the host asked the module to do. Getting a handle back from `open` was a long way off having a receiver.

I ended up with my own RV64 receiver module, `wire.mod`, running alongside Kenwood’s application. The bench and the car looked like this.

```text
PC    S23 head unit server → ADB → Google DHU or my test receiver

Car   S23 ⇄ USB ⇄ F133 / Melis
                   ├─ wire.mod   → Cedar H.264 → LCD
                   ├─ touch      → phone
                   ├─ audio_play2 → local playback → BP1064 → amp
                   └─ UART4      ← BP1064 ← pillar mic
```

The PC, ADB and the head unit server can all stay out of the car.

### Why a connected phone was a surprisingly hard question

Home already knew how to put up a Mirroring icon. I figured I could reuse whatever test it was doing.

REA turned up `/dev/aoa` in the application and `b:\AOA\PHONE` in the driver. I followed the first reference through `app_root + 0x398F6`. It opens the device, sends command 10 and closes it. The driver’s control callback starts at `aoa.drv + 0x49A`. Command 10 ends up at `+0x24EC`, which checks whether a saved handle is nonzero.

I replayed the poller with the path unavailable, available, still available, then gone. Five open attempts, three closes, and the flag went `0 → 1 → 1 → 0`. I could even make the Home flag come on by returning `-1` from the query after a successful open. Home cared about *nonzero*. I cared about whether I could start an Android Auto session.

In the tap-to-start build I reserved a matching high-speed USB interface on attachment. The first interface I was looking for was MTP, `06/01/01`, three endpoints. That made the tile available. On tap I started the accessory negotiation. The phone disappeared from the bus and came back as an accessory. At that point I had to discover the bulk endpoints again and make sure a late completion from the old connection couldn’t affect the new one.

I used a connection generation to keep the two apart. A press that started on one phone couldn’t launch the next phone I plugged in. Getting out of the way of the stock Mirroring handler also meant giving up automatic Mirroring on that connection.

### What happens when the camera wants the display?

Here’s a case where the decompiler lost the plot a bit. In the synthetic app ELF I had REA hits for `backcar_scene_win` and `app_phonebt` in two 96-byte windows at `0xC08B8` and `0xC1418`. Ghidra missed an indirect jump at loaded app offset `+0xE44C`. I let Unicorn follow the table at `+0xBC9D4`.

| Replayed path | Call into `+0xE304` | What I watched for next |
| --- | --- | --- |
| Camera | Mode 9 from `+0xED70` | Scene ID `0xD001` stored at `+0x5A6E6` |
| Bluetooth phone | Mode 8 from `+0x11774` | Scene ID `0xF001` stored at `+0x6D2EC` |

That gave me somewhere to tell my worker to yield before the factory scene took over. I also had to cancel a tap if the call came and went *between finger down and finger up*. Checking a “call active” flag on release would miss that completely. I counted priority changes and compared the count at both ends of the gesture.

I exercised those paths with simulated inputs. That test tells me which code ran. I can’t use it to vouch for the timing of a real reversing camera.

## 05 / I could see Android Auto when I unplugged it

I had several completely different ways of getting no picture.

**The phone was waiting for me.** In one PC run I got 76 audio acknowledgements and zero video. The useful bit of the S23 log was `LET_HU_DECIDE`. My receiver could answer a video focus request. The phone had decided I should go first.

I granted video focus when I launched AA. Two live PC runs each produced 2,956 bytes of H.264 and three decoded 800 × 480 frames in the streaming parser. In the board replay the 29-byte config packet on its own left Home visible. I waited for a picture.

**I’d confused a space request with the size of a buffer.** The stock decoder constructor allocated a 6 MiB circular buffer and 2,048 packet descriptors. The 768 KiB I kept seeing was how much room it asked for at a time.

In `vdecoder.drv` the RV64 guest took raw format 14 through `+0x48C2` to codec `0x115`. The query/publish pair installed on that path was `+0xA448 / +0xA4BC`. I’d catered for a different query at `+0x7F9E`.

This is the whole failure reduced to a 179-byte packet.

```python
capacity = 6 * 1024 * 1024
head = capacity - 80          # empty ring, write pointer near the end
packet = 179
first = min(packet, capacity - head)
second = packet - first
assert (first, second) == (80, 99)
assert (head + packet) % capacity == 99
```

V4.7 saw 80 bytes and refused the packet. V4.8 saw the other 786,352 bytes of the request on the far side of the wrap. One descriptor covered both pieces. I ran 4,097 packets through seven wraps on the PC.

And after all that, this is what I got to look at in the car on V4.9.

![The entire LCD is grey in the parked car.](images/06-grey.png)
*In the car · 800 × 480 pixels of glorious grey.*

![The diagnostic tile reads AA RGB, Y detail, Swaps 255 and Local stop.](images/07-swaps.png)
*In the car · Swaps 255. I’d saturated my counter for changes of buffer address.*

I pulled the USB cable out and for a split second there was Android Auto.

My question at the time was pretty much “is my grey panel one layer in front of the bloody thing?”

I traced what Kenwood did when it opened its own Mirroring window. Then I replayed the Home background service, the display layer allocations and the mixer setup. My wallpaper was using a **video layer**.

| In the display replay | Slot | Stride |
| --- | --- | --- |
| Opaque Home wallpaper | 100 | 3,200 bytes |
| AA YV12 with wallpaper retained | 101 | 800 bytes |
| AA YV12 after wallpaper release | 100 | 800 bytes |

I’d been thinking of the wallpaper as a background underneath everything else. Both pictures occupied the same 800 × 480 area on the same video channel. The mixer sorted priority per channel. I couldn’t put those two pictures in whatever order I liked by fiddling with their individual Z values.

For V4.10 I let Home give up the wallpaper, put the decoder on slot 100 and kept a transparent window for input. I got Maps, Spotify and working touch on the Kenwood. I later moved the handover to video START so I could keep the wallpaper up during connection.

![Car Scanner projected through Android Auto on the physical Kenwood.](images/08-projection.png)
*In the car · A later shot of Car Scanner running through Android Auto. Keep this one in mind when I get to the gauges.*

## 06 / Spotify was playing. I couldn’t hear a thing.

I’d got far enough that the S23 moved Spotify off Bluetooth and into Android Auto’s 48 kHz stereo stream. The early receiver happily acknowledged the audio and threw it away.

I moved playback onto its own Melis task. The USB worker could queue packets and keep servicing video while the playback task blocked on `/dev/audio_play2`. Channel 3 carried signed 16-bit stereo music at 48 kHz. The mono prompts on 4 and 5 arrived at 16 kHz. For the first working mix I repeated each sample three times, duplicated it left and right, and pulled the music down to a quarter while a prompt played.

My first proper sound test was Radio → USB → Android Auto. I could hear music and change tracks. Job done, surely.

Then I started flicking between the dashboard and app drawer. Every time I did it I could get this little *b-b-b* out of the stereo.

```text
48,000 frames/s × 2 channels × 2 bytes = 192,000 bytes/s
480 frames per write                    = 10 ms
4 writes in the driver                  = 40 ms
9 writes in the driver                  = 90 ms
```

A 128 KiB queue in RAM does me very little good if the task feeding the driver doesn’t get a turn. I put playback at Melis priority 20, ahead of projection at 24, and increased the target lead from 40 to 90 ms. For an early start I wanted 170 ms ready so I still had 80 ms left in software after filling the driver.

That killed the pronounced stutter. I could still hear a little glitch changing screens on that build. There was a much bigger problem waiting for me the next time I started from Bluetooth Audio.

## 07 / I sent my phone 19.62 seconds of bugger all

The pillar mic already worked perfectly on a Bluetooth call. I’d had the mic button in Android Auto for ages by this point. I just couldn’t get it to hear me.

![The line inputs each show 4, with 492 blocks sent and acknowledged.](images/09-quiet.png)
*In the car · Me talking normally. 492 sent, 492 acknowledged.*

![Both input readings reach 5 after louder speech. All 489 blocks are acknowledged.](images/10-louder.png)
*In the car · Me talking louder. 489 sent, 489 acknowledged.*

```python
seconds = (492 + 489) * 0.020   # 19.62
samples_per_block = 16_000 // 50
bytes_per_block = samples_per_block * 2   # 640, signed mono PCM
```

The numbers I should’ve been looking at were **4 and 5**. Those were the largest spans between the minimum and maximum samples in a block after warm-up. Five counts out of a possible 65,535. Assistant had nothing useful to transcribe.

So where was the audio for a normal hands-free call coming from?

### Wrong processor

I’d been chasing recording devices on the F133. The working call path went through the **BP1064 Bluetooth DSP**. I was now looking at mixed 16- and 32-bit Andes NDS32 instructions. All the offsets in the next paragraph are file offsets in the Bluetooth MVA. For this image I subtracted `0x60F` to get program addresses.

I used the BP1048 family SDK to put names to things. The closest aligned matches for input selection, gain and volume were 95%, 93% and 98%. Close enough to give me a lead. I still checked what the Kenwood code actually passed to each function.

- At `+0x38921` the ADC1 setup starts DMA channel 19. The read at `+0x389E7` returns to `+0x389EB` with the stereo data still intact.
- The ordinary mixer at `+0x27E2D` takes that source in mode 7. Outside that mode it substitutes zero at `+0x27E51`.
- The hands-free mixer takes the same source and sums left and right with saturation at `+0x2826B`. That finally joined the dots between the samples and the working call mic.

I took a copy after the DMA read, while an AA mic request was active, and left the call path alone. The DSP sent 128 µ-law samples per report over the existing UART4 link. The receiver checked the session, rate and sequence, then supplied 16 kHz mono PCM to the phone in 20 ms blocks. I kept the user mute in the path and made the request expire if the receiver stopped renewing it.

![Pillar mic diagnostic showing peak 20128 and 505 of 505 acknowledgements.](images/11-pillar.png)
*In the car · Peak 20,128. I asked it to skip a track and it heard me.*

At this point I’d managed to make the stereo hear me and I could no longer hear the stereo.

### The test that finally explained the silence

Music played over Bluetooth. Plugging the USB cable in was fine. The instant I tapped Android Auto the music went silent, with the song timer still advancing. I hadn’t touched the mic yet.

I went back to the first successful sound test. I’d started that one from **Radio**.

The MCU switch settings for Bluetooth Audio and local playback looked the same. The factory path also sent mode command `0x0002` to the BP1064. I could write perfect PCM to the local playback device while the DSP was still listening to an empty Bluetooth decoder.

I put the same 32,768-byte stereo test signal through both builds on the PC. I fed the actual source commands into the DSP handlers and modelled the analogue link as an ideal input.

| Replay | F133 driver | DSP input | Mixer output |
| --- | --- | --- | --- |
| First Pillar build | 18 writes | Bluetooth decoder | 32,768 bytes of silence |
| Pillar Audio | 18 writes | Local LinePlay | All 32,768 bytes matched |

Same number of successful writes. Completely different result at the mixer.

I went downstairs, started Bluetooth music, plugged the S23 in and tapped Android Auto. The music carried on. I spoke into the pillar mic. **Assistant answered me through the car speakers.** Peak 28,100, 166 sent, 166 acknowledged at 4×. I called that build V4.18.

## 08 / Making it look like it belonged in the Liberty

I started mocking up the whole thing in HTML. I could send through a photo of the actual stereo, try a different layout, play with it in the browser and decide I hated it without having to go anywhere near the car.

![Early interactive Liberty STi Home mockup with a simulated Kenwood bezel.](images/12-mockup.png)
*Browser mockup · I could try the buttons, swipe between pages and see how the layout looked inside the bezel.*

One thing I was quite particular about was the little **LIBERTY 3.0R** badge. One line. Red R. I wanted it to look at home next to the instruments in the car.

I’d found 1,310 entries in `apps/theme.bin`. 1,303 bitmaps and seven 1,024-byte tables. Fifty-one of the entries had JVC in the name. There was even a separate JVC opening screen. At one stage I had a JVC theme option in my own build and figured I’d turf the JVC graphics and use the space for Liberty.

The problem with that plan was I was running out of more than one kind of space.

| Budget on the first V5 build | Used | Available |
| --- | ---: | ---: |
| Compressed application on disk | 503,240 B | 553,464 B |
| Linked UI code, constants and artwork | 167,768 B | 192,512 B |
| Persistent UI state in RAM | 528 B | 1,536 B |

Deleting 192,688 bytes of indexed JVC artwork wouldn’t buy me another mapped page for executable code. I retired the JVC selector, kept Kenwood as a fallback and left the shared archive and demo files in place. I extended the application inside its existing Orange GUI task and kept an unmapped page above the UI limit.

The native painters generate strips into scratch space. A second full 800 × 480 × 4 surface would’ve cost me another 1,536,000 bytes. I wanted a nicer clock. I didn’t need to keep a second copy of the entire screen around to draw it.

![The Liberty STi launcher photographed in the car with the red R and the sixth tile.](images/13-liberty.png)
*In the car · First native Liberty Home. Same physical screen as the first photo.*

![The native Liberty Night Clock on the physical display.](images/14-clock.png)
*In the car · Night Clock. I also had a working stopwatch and fuel calculator at this point.*

I turned the car off, came back, and had to select the theme again.

### Apparently I’d saved it to RAM

I could write my 24-byte settings record, close it, reopen it and read back exactly what I’d written. It passed every time.

The internal `E:` filesystem was backed by a working image in RAM. Closing the FAT file drained the file buffers into that image. I’d been reading my own changes straight back out of it.

I compared my writer with the one in `mcu.drv`. At `+0xB0D2` the factory writer closes its file. I’d stopped there. Between `+0xB0D8` and `+0xB0FE` it opens the storage service, requests a comparison and closes the service. The kernel maintains two 128 KiB copies, each with 248 × 512-byte sectors and a 4,096-byte check block.

I added the same save request after verifying the file. Then I actually restarted the unit. The theme stuck.

![An offline rendering of the original V5 native Home screen, showing Android Auto at bottom right.](images/15-v5.png)
*Native code, offline capture · V5 Home at 800 × 480. I used controlled inputs for this capture. The phone supplies the projected UI once I open AA.*

V5 carried the design through the tuner, Bluetooth and USB players, menus, audio controls, right-hand-drive seating diagram, 13-band EQ and clock. I also added a short path back to the retained player. If there’s a player to return to, I get a little waveform button. That tiny thing probably saves me more taps than anything else I added.

For gestures I took the transformed contacts before the stock touch classifier. Eight snapshots fit in 72 bytes on the last existing driver page. The receiver tracks finger identity even if the controller changes the order of the contacts. Lifting one finger during a pinch should leave the other finger where it was. I tested the individual sequences in replay and tried the gesture build in the car.

## 09 / Hang on, the Kenwood’s got Bluetooth

Remember the Car Scanner photo? The phone was talking to the ELM327 and projecting the app onto the stereo.

I was looking at the **Connect** button beside my phone in Kenwood’s Bluetooth settings. The stereo could initiate a connection. Could I get it to talk to the OBD adapter itself?

I got a Bluetooth Classic link, queried the Serial Port service (`0x1101`), read the RFCOMM channel from the service record and sent `ATI`. My adapter answered `ELM327 v2.1` on channel 1. The first connection dropped. The second one stayed up.

For the native dashboard I started at `0100` and followed the support bits through the advertised PID ranges. I only show a sensor after a matching positive reply. Zero is a perfectly good reading. It’s a pretty awful substitute for “haven’t heard back”.

```python
# Illustrative Service 01 response, made up to match the photo below.
reply = bytes.fromhex("41 0C 0B C8")
assert reply[:2] == b"\x41\x0c" and len(reply) == 4
rpm = int.from_bytes(reply[2:], "big") / 4
assert rpm == 754
```

![Parked Liberty showing 754 rpm and coolant at 86 degrees on the native dashboard.](images/16-idle.png)
*In the car · 754 rpm, coolant 86 °C, intake air 53 °C. That’s the Kenwood talking directly to the adapter.*

![Second native dashboard page on the Kenwood showing 751 rpm and 5.5 grams per second of airflow.](images/17-airflow.png)
*In the car · Next page, 751 rpm and 5.5 g/s of airflow. The ECU determined which fields I had to play with.*

I got six pages in the Liberty. I also read the stored and pending fault codes. Both requests completed and neither returned a code. I only tested clearing codes in emulation.

## 10 / And then I broke the pause button

Previous worked. Next worked. I could still pause from the phone. Pressing the middle button on my lovely new Bluetooth player did absolutely nothing.

It would’ve been very easy to spend the afternoon moving a touch rectangle.

I replayed the press and release through the actual Bluetooth Audio handler at `app_root + 0x5FBD8`. It registered key 8. On release it picked argument 4 for Pause or 3 for Play. Both paths got as far as the same place and neither emitted a command.

```text
Offsets relative to the decoded app, before the fix

+0x5FFFA   compressed jump ─┐
                            ├─→ +0x5FF62   shared call in the original app
+0x60002   compressed jump ─┘

+0x5FF60   [  ... four bytes used by my AA voice change ...  ]
+0x5FF62                         ↑ both jumps landed halfway in
```

RISC-V compressed instructions can be two bytes long. I’d accounted for the four bytes I changed for the voice path. I’d missed two existing branches into the second half of that span.

Previous and Next already used an equivalent call at `+0x5FFC8` with the same return path. I redirected the two compressed jumps there and left the arguments alone. I ran the factory, broken and corrected handlers against the same press/release sequence and compared what came out of the Bluetooth driver.

| On release | Before the fix | After the fix |
| --- | --- | --- |
| Previous | `0209` | `0209` |
| Pause | Nothing | `0206 04` |
| Play | Nothing | `0206 03` |
| Next | `0208` | `0208` |

I also tried releasing over another button, releasing outside the controls and sending a duplicate release. No stray commands. Then I went down to the car and pressed Play and Pause.

Both worked.

**Liberty STi V5.0, Interface `9FB777C7`, is the build I’m running and developing from now.** The earlier versions in this post are the steps I took to get here. I tested this on my DMX1029BT-M with my S23 in my Liberty. The individual car tests happened as I went. I haven’t repeated every combination of calls, camera, navigation and reconnects on the last build.

## What I’m happy to share

There are three questions I want an agent to be able to answer when I start a fresh session. Which bits of the stereo am I actually running? What have I faked on the PC? What do I need to photograph when I get downstairs?

I’ve put that process into [eight Codex skills](../embedded-development-skills/README.md). I’ve included the [bench examples](../README.md#run-the-examples), tests and a [little exercise](../embedded-development-skills/evaluation/EXERCISE.md) you can try without my firmware. It starts with a headunit, five tiles and an empty spot in the bottom right. Funny that.

I’m happy to talk through the REA work, the parts of Melis I ran on the PC and how I turned a photo of a button into a regression test.

If you’ve worked on one of these F133 units, I’m particularly interested in what your board does with the hands-free mic. Does it turn up on the application processor, or did you end up chasing it into a second chip as well?

## Thanks and references

- [morluto/rea](https://github.com/morluto/rea), [Ghidra](https://github.com/NationalSecurityAgency/ghidra), [Capstone](https://github.com/capstone-engine/capstone) and [Unicorn](https://github.com/unicorn-engine/unicorn) for the binary analysis, cross-checks and RV64 execution. I used Codex throughout to trace code, build tooling and turn car tests into repeatable cases.
- [DavidClawson/headunit-toolkit](https://github.com/DavidClawson/headunit-toolkit) and [dan-os/B5300-reverse-engineering](https://github.com/dan-os/B5300-reverse-engineering) for other Allwinner headunits to compare against.
- [AASDK](https://github.com/f1xpl/aasdk), [OpenAuto](https://github.com/f1xpl/openauto), [open-android-auto](https://github.com/mrmees/open-android-auto) and [Google’s Desktop Head Unit](https://developer.android.com/training/cars/testing/dhu) for protocol definitions, examples and phone-side testing.
- [BP1048 family SDK](https://github.com/leadercxn/bp1048_sdk_v0.1.12), [GNU NDS32 disassembler](https://gnu.googlesource.com/binutils-gdb/+/refs/tags/gdb-7.8-branchpoint/opcodes/nds32-dis.c) and [Kenwood’s wiring diagram](https://manuals.jvckenwood.com/download/files/B5K-1096_ref_M_En_12.pdf#page=20) for making sense of the other processor and the mic connection.
- [ELM327 data sheet](https://cdn.sparkfun.com/assets/learn_tutorials/8/3/ELM327DS.pdf) and [Service 01 PID reference](https://www.csselectronics.com/pages/obd2-pid-table-on-board-diagnostics-j1979) for the native gauges.

## One last thing about that email

Remember that bloody button combination I couldn’t find?

I found three.

I traced the touch rectangles and tap counters in Kenwood’s stock `2510200001` app. **All three hidden menu sequences worked on my DMX1029BT-M.**

| Start on | Tap in this order | Opens |
| --- | --- | --- |
| **Settings** (the four-item menu) | Top right ×3 → bottom left ×2 → top right ×1 | Security |
| **System** | Top left ×3 → bottom left ×3 → top left ×2 | Alternate version information |
| **Information** | Top left ×5 → bottom right ×6 | AppUP+ software update screen |

Six taps on the Settings screen. That’s all it took to get into the menu I’d been looking for.

**The USB logo import is a hidden factory Kenwood feature.** It works on my unit. I gave it a shortcut in Liberty. Have a look at the first row.

![The Liberty Other settings preview showing the Startup logo shortcut.](images/18-startup.png)
*Browser mockup · Settings → Other, scrolled down one page.*

My shortcut sends action 13 to Kenwood’s **Security** panel. The row callback at `+0x8F272` in the packed app gave me two choices, **User Update Logo** and **BT Friendly Name**.

How do I type in a Bluetooth name? Apparently, with a text file. **Change BT Name** went looking for `Y23ENTRY_BTNAME.txt` in the root of the USB drive. A dummy file got me to confirmation 12271 in the emulator.

I followed **User Update Logo → Opening Logo**. With six dummy entries in the test, the native picker built a three-by-three grid and reached confirmation 12108.

> Select this logo from USB memory?

That’s where the replay stopped. The Subaru logo in the boot photo went in the long way, by replacing the bitmap in the firmware.

So yeah. There was a menu.

By the time I put a shortcut to it on the stereo, I’d added Android Auto.
