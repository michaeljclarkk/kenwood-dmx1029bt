"""Three synthetic bench tests for Python 3.10+. Only --rv64 needs Unicorn 2."""

import argparse
import struct
from itertools import repeat


def check_ring() -> None:
    """Split one packet across the end of a circular video buffer."""
    ring = memoryview(bytearray(6 * 1024 * 1024))
    head = len(ring) - 80
    packet = bytes(range(1, 180))
    first = min(len(packet), len(ring) - head)
    rest = len(packet) - first
    ring[head : head + first] = packet[:first]
    ring[:rest] = packet[first:]
    next_head = (head + len(packet)) % len(ring)

    assert (first, rest, next_head) == (80, 99, 99)
    assert bytes(ring[head:]) + bytes(ring[:next_head]) == packet
    assert ring[head - 1] == ring[next_head] == 0
    print(f"6 MiB ring    {len(packet)} bytes = {first} + {rest}, next write at {next_head}")


def check_mic() -> None:
    """Compare a simulated receipt with the signal inside each PCM block."""
    samples = 16_000 * 20 // 1000
    assert samples == 320
    pcm = struct.Struct(f"<{samples}h")

    def voiced_block(i: int) -> list[int]:
        # 125 Hz triangular wave with a varying envelope. No recorded speech.
        level = 14_050 * (10 - abs(i % 20 - 10)) // 10
        return [
            (64 - 2 * abs(t % 128 - 64)) * level // 64
            for t in range(i * samples, (i + 1) * samples)
        ]

    cases = [
        ("quiet A", repeat([-2, 2] * 160, 492), 492, 4),
        ("quiet B", repeat([-2, 3] * 160, 489), 489, 5),
        ("voiced", map(voiced_block, range(166)), 166, 28_100),
    ]
    for label, blocks, count, expected in cases:
        peak = acks = 0
        for block in blocks:
            # The simulated sink accepts any complete PCM16 block, even silence.
            wire = pcm.pack(*block)
            if len(wire) == samples * 2:
                acks += 1
            decoded = pcm.unpack(wire)
            peak = max(peak, max(decoded) - min(decoded))
        assert acks == count and peak == expected
        print(f"Mic {label:7}   {acks}/{count} ACKs, {count * 0.020:.2f} s, max peak-to-peak {peak}")


def check_rv64() -> None:
    """Run a hand-written RV64IM function returning &rectangles[index]."""
    try:
        from unicorn import UC_ARCH_RISCV, UC_MODE_RISCV64, Uc
        from unicorn.riscv_const import (
            UC_RISCV_REG_A0, UC_RISCV_REG_A1, UC_RISCV_REG_PC, UC_RISCV_REG_RA,
        )
    except ImportError as error:
        raise SystemExit("For --rv64 install Unicorn with python -m pip install unicorn") from error

    code = struct.pack(
        "<4I",
        0x01000613,  # addi a2, zero, 16   (four int32 fields)
        0x02C585B3,  # mul  a1, a1, a2
        0x00B50533,  # add  a0, a0, a1
        0x00008067,  # ret
    )
    start, stop = 0x10000, 0x10100
    table = 0x1_0000_2000  # A truncated 32-bit pointer would fail this test.
    rect = struct.Struct("<4i")
    tiles = [(x, y, 80, 60) for y in (0, 80) for x in (0, 100, 200)]
    cpu = Uc(UC_ARCH_RISCV, UC_MODE_RISCV64)
    cpu.mem_map(start, 4096)
    cpu.mem_map(table, 4096)
    cpu.mem_write(start, code)
    cpu.mem_write(table, b"".join(rect.pack(*tile) for tile in tiles))
    for index, tile in enumerate(tiles):
        cpu.reg_write(UC_RISCV_REG_RA, stop)
        cpu.reg_write(UC_RISCV_REG_A0, table)
        cpu.reg_write(UC_RISCV_REG_A1, index)
        cpu.emu_start(start, stop, count=8)
        assert cpu.reg_read(UC_RISCV_REG_PC) == stop
        address = cpu.reg_read(UC_RISCV_REG_A0)
        assert address == table + index * rect.size
        assert rect.unpack(cpu.mem_read(address, rect.size)) == tile
    print(f"RV64IM        {len(tiles)} rectangle addresses and contents verified")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rv64", action="store_true", help="also execute the RV64IM example")
    args = parser.parse_args()
    check_ring()
    check_mic()
    if args.rv64:
        check_rv64()
