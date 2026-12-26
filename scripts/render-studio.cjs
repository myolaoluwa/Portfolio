/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"),
  path = require("node:path"),
  cp = require("node:child_process"),
  { once } = require("node:events");
const folder = process.argv[2],
  name = process.argv[3] || "docs/DelighTech-tour.mp4";
const times = JSON.parse(
  fs.readFileSync(path.join(folder, "times.json"), "utf8"),
);
const frame = (n) =>
  fs.readFileSync(path.join(folder, String(n).padStart(5, "0") + ".jpg"));
const ff = process.env.FFMPEG || "ffmpeg";
const first = Number(process.argv[4] || 1);
const duration = 76.267;
const encode = cp.spawn(
  ff,
  [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-f",
    "image2pipe",
    "-framerate",
    "30",
    "-vcodec",
    "mjpeg",
    "-i",
    "-",
    "-vf",
    "scale=1440:810:in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,fade=t=out:st=75.6:d=0.65",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "16",
    "-color_primaries",
    "bt709",
    "-colorspace",
    "bt709",
    "-color_trc",
    "bt709",
    "-metadata",
    "title=DelighTech | Studio walkthrough",
    "-movflags",
    "+faststart",
    name,
  ],
  { stdio: ["pipe", "ignore", "inherit"] },
);
(async () => {
  let at = first,
    prev = -1,
    bytes;
  for (let i = 0; i < Math.round(duration * 30); i++) {
    const t =
      times[first] +
      ((times.at(-1) - times[first] + 1.85) * i) / (duration * 30);
    while (at + 1 < times.length && times[at + 1] <= t) at++;
    const hold = JSON.parse(process.env.HOLDS || "[]").find(
      ([a, b]) => at >= a && at <= b,
    );
    const current = hold ? hold[2] : at;
    if (current !== prev) {
      bytes = frame(current);
      prev = current;
    }
    if (!encode.stdin.write(bytes)) await once(encode.stdin, "drain");
  }
  encode.stdin.end();
  const [code] = await once(encode, "close");
  if (code) process.exitCode = code;
})();
