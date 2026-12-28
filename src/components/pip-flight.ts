type Stop = "studio" | "work" | "tree" | "contact";
type Side = 1 | -1;
type Pose = {
  x: number; y: number; vx: number; vy: number;
  size: number; opacity: number; angle: number; phase: number; spread: number; front: number;
};
export type FlightMemory = {
  visits: Partial<Record<Stop, number>>;
  facing: Side;
  interrupted?: { bird: HTMLButtonElement; pose: Pose };
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(a: number, b: number, t: number) {
  const f = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return f * f * (3 - 2 * f);
}
function curve(a: number, b: number, c: number, d: number, t: number) {
  const u = 1 - t;
  return u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d;
}

// Project elbow, wrist and flexible primaries into Pip's 248 × 190 viewBox.
// The wrist trails the shoulder, folding inward during the recovery stroke.
function wing(group: SVGGElement, side: Side) {
  const [arm, tips, mantle, bars, rim] = Array.from(group.querySelectorAll("path"));
  return (phase: number, power: number, bank: number, spread: number) => {
    group.style.opacity = String(ease(0.08, 0.45, spread));
    const stroke = Math.sin(phase) * power;
    const bend = Math.max(0, Math.cos(phase)) * power;
    const roll = side * bank;
    const lift = stroke * 1.08 + 0.19 + roll;
    const wrist = Math.sin(phase - 0.58) * power * 1.24 + 0.12 + roll;
    const sweep = 0.52 * side;
    const x = 137 + spread * (10 + 17*bend + 56*sweep*Math.cos(lift));
    const y = 98 - spread * 55*Math.sin(lift);
    const reach = spread * (1 - 0.38*bend);
    const dx = reach * (16 + 74*sweep*Math.cos(wrist) + 12*bend);
    const dy = -reach * (79*Math.sin(wrist) + 9*Math.sin(phase-1)*power);
    const width = 47 * spread * (1 - bend*.26);
    const edge = x + width;
    const outer = y + dy*.19;
    arm.setAttribute("d", `M128 99 Q111 ${y+17} ${x} ${y} L${edge} ${outer} Q185 121 132 105Z`);
    // The inner vanes overlap. Only the ends of the outer primaries separate.
    let feathers = `M${x} ${y} L${x+dx*.78} ${y+dy*.78} Q${x+dx*.7+42} ${y+dy*.7} ${edge+18+dx*.26} ${y+dy*.27+6} L${edge} ${outer}Z`;
    for (let i = 0; i < 8; i++) {
      const f = i / 7;
      const length = 1 - f*f*.72;
      const tx = x + dx*length + f*(width+17) + 8*bend;
      const ty = y + dy*length + f*7;
      const root = x + f*width;
      const base = y + f*(outer-y);
      feathers += `M${root-7} ${base} Q${tx-12} ${ty-dy*.12} ${tx} ${ty} Q${tx+8} ${ty+3} ${root+10} ${base+4}Z`;
    }
    tips.setAttribute("d", feathers);
    const mid = x+dx*.38;
    const end = y+dy*.36;
    mantle.setAttribute("d", `M126 99 Q${x-9} ${y} ${mid} ${end} Q${mid+21} ${end-dy*.06} ${edge+6} ${outer} Q177 114 134 108Z`);
    bars.setAttribute("d", `M${x+5} ${y} Q${x+17} ${y+7} ${edge-4} ${outer} M${mid+5} ${end} Q${mid+15} ${end+6} ${edge} ${outer+dy*.09}`);
    rim.setAttribute("d", `M128 97 Q${x-8} ${y} ${mid} ${end}`);
  };
}

// The front view mirrors one full wing about the breast. The wrist trails
// the upper arm, with the outer feathers folding in on the recovery stroke.
function frontWing(group: SVGGElement) {
  const [arm, tips, coverts, bars, edge] = group.querySelectorAll("path");
  return (phase: number, power: number, spread: number) => {
    group.style.opacity = String(ease(.08,.42,spread));
    if (!spread) return;
    const bend = Math.max(0,Math.cos(phase))*power;
    const lift = .25 + .88*Math.sin(phase)*power;
    const wrist = .15 + 1.1*Math.sin(phase-.55)*power;
    const x = 167 + 71*Math.cos(lift)*spread;
    const y = 76 - 73*Math.sin(lift)*spread;
    const reach = spread*(1-.42*bend);
    const dx = 87*Math.cos(wrist)*reach, dy = -94*Math.sin(wrist)*reach;
    const point = (length: number, offset: number) =>
      `${x+dx*length+offset*Math.sin(wrist)} ${y+dy*length+offset*Math.cos(wrist)}`;
    arm.setAttribute("d",`M166 65 Q190 ${y-7} ${point(0,0)} L${point(.42,24)} Q${x} ${y+40} 166 104Z`);
    let fan = "";
    for (let i=0;i<9;i++) {
      const f = i/8, len = 1-.66*f*f, offset = 42*f*spread;
      fan += `M${point(0,offset-4)} Q${point(len*.78,offset-8)} ${point(len,offset)} Q${point(len,offset+7)} ${point(0,offset+6)}Z`;
    }
    tips.setAttribute("d",fan);
    coverts.setAttribute("d",`M164 65 Q185 ${y-8} ${point(.45,0)} Q${point(.48,22)} ${point(.16,39)} Q${x-23} ${y+41} 166 103Z`);
    bars.setAttribute("d",`M${point(.11,2)} Q${point(.2,19)} ${point(-.05,36)} M${point(.27,1)} Q${point(.36,19)} ${point(.08,38)}`);
    edge.setAttribute("d",`M169 65 Q185 ${y-8} ${point(.45,0)}`);
  };
}

function rig(bird: HTMLButtonElement) {
  const part = (name: string) => bird.querySelector<SVGGElement>(`[data-part="${name}"]`)!;
  const note = part("note"), tail = part("tail"), head = part("head");
  const feet = part("feet"), fold = part("fold");
  const profile = part("profile"), front = part("front");
  const span = part("span"), resting = part("resting"), talons = part("talons");
  const flap = frontWing(span);
  const wings = Array.from(bird.querySelectorAll<SVGGElement>("[data-wing]"));
  const far = wing(wings[0], -1), near = wing(wings[1], 1);
  return {
    draw(p: Pose, power: number, bank: number, facing: Side, turn: number) {
      const open = p.spread;
      const pitch = p.angle * facing;
      const pump = Math.sin(p.phase - 1.2) * power * open;
      bird.style.transform = `translate3d(${p.x}px,${p.y + pump*2*p.size}px,0) rotate(${p.angle}deg) scale(${p.size}) scaleX(${1-turn*.54})`;
      bird.style.opacity = String(p.opacity);
      // Extend the neck in cruise and keep the gaze stable as the body pitches.
      head.setAttribute("transform", `translate(${-9*open} ${6*open-pump*2}) rotate(${pitch*.65} 101 55)`);
      // Foreshorten the side view as Pip squares up over the landing point.
      const yaw = p.front;
      const reveal = ease(.32,.76,yaw);
      const width = 1 - yaw*.55;
      profile.style.transform = `scaleX(${width})`;
      profile.style.opacity = String(1-reveal);
      front.style.transform = `translateX(${-38*(1-yaw)}px) scaleX(${.72+.28*yaw})`;
      front.style.opacity = String(reveal);
      if (reveal > 0) {
        flap(p.phase,power,open);
        resting.style.opacity = String(1-ease(.12,.48,open));
        talons.style.opacity = String(1-ease(.6,.96,open));
      }
      // Keep one envelope suspended from the moving beak in both poses.
      const a = pitch*.65*Math.PI/180;
      const beakX = 101-32*Math.cos(a)-12*Math.sin(a)-9*open;
      const beakY = 55-32*Math.sin(a)+12*Math.cos(a)+6*open-pump*2;
      const holdX = mix(140+(beakX-140)*width,140-38*(1-yaw),reveal);
      const angle = (13-open*24+pitch*.35+3*pump)*(1-yaw);
      note.style.transform = `translate(${holdX-55+turn*68}px,${mix(beakY,64,reveal)-80}px) rotate(${angle}deg)`;
      tail.style.transform = `rotate(${-12*open+3*pump}deg) scaleY(${1+0.75*Math.abs(bank)+.45*power})`;
      feet.style.transform = `rotate(${-78*ease(.25,.88,open)}deg) scale(${1-.32*open})`;
      feet.style.opacity = String(1-ease(.62,.94,open));
      fold.style.opacity = String(1-ease(.14,.65,open));
      if (reveal < 1) {
        far(p.phase, power, bank, open);
        near(p.phase, power, bank, open);
      }
    },
    clear() {
      bird.style.removeProperty("transform");
      bird.style.removeProperty("opacity");
      bird.style.removeProperty("filter");
      head.removeAttribute("transform");
      for (const node of [span, resting, talons, profile, front, feet, tail, note, fold, ...wings]) node.removeAttribute("style");
    },
  };
}

// Each stop has a preferred first approach. Return trips alternate sides and
// cycle between a high dive, a low rising arc and a long, shallow glide.
const entry: Record<Stop, Side> = { studio: -1, work: 1, tree: -1, contact: 1 };
const lane: Record<Stop, number> = { studio: 0, work: 2, tree: 1, contact: 0 };

// The edge of the terrace and cliff, traced in the 840 × 392 composition of
// above.webp. Only the stretch of cliff crossed by the flight needs a mask.
const cliff = [
  [442,180],[571,174],[606,145],[758,155],[735,246],[713,266],
  [683,314],[638,319],[612,294],[603,279],[583,279],[573,259],
  [552,242],[531,239],[519,218],[501,207],[498,193],[490,189],
];

function studioRoute(host: HTMLElement, box: DOMRect, variant: number) {
  const image = host.parentElement?.querySelector<HTMLImageElement>('[data-view="above"] > img.backdrop');
  if (!image || !host.parentElement?.matches('[data-view="above"]')) return;
  const frame = image.getBoundingClientRect();
  const css = getComputedStyle(image);
  const [px, py] = css.objectPosition.split(" ").map(v => parseFloat(v)/100);
  const scale = Math.max(frame.width/1836, frame.height/856);
  const w = css.objectFit === "cover" ? scale*1836 : frame.width;
  const h = css.objectFit === "cover" ? scale*856 : frame.height;
  const left = frame.left + (frame.width-w)*px;
  const top = frame.top + (frame.height-h)*py;
  const origin = host.getBoundingClientRect();
  const x = (u: number) => left + w*u/840;
  const y = (v: number) => top + h*v/392;
  const points = [...cliff, cliff[0]].map(([u,v]) => `${x(u)-origin.left}px ${y(v)-origin.top}px`);
  const clip = `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${points.join(",")},0 0)`;
  const cx = box.left + box.width*.5645, cy = box.top+box.height/2;
  // Pass around the nearest visible rock even when object-fit crops the ledge.
  const edge = Math.max(origin.width*.09, x(412));
  const turn = variant === 1 || cx > x(525);
  return {
    clip, turn,
    sunX: x(797)-cx, sunY: y(207)-cy,
    treeX: x(738)-cx, treeY: y(94)-cy,
    dip: Math.min(h*.14, origin.bottom-y(207)-box.height*.45),
    x: x(591 + variant*10)-cx, y: y(205 + variant*7)-cy,
    nearX: edge-cx, nearY: y(variant === 2 ? 293 : 235)-cy,
    farX: turn ? -Math.min(cx*.67, w*.19) : Math.max(12, (edge-cx)*.46),
    farY: y(variant === 1 ? 190 : 264)-cy,
  };
}

export function flyPip(host: HTMLElement, bird: HTMLButtonElement, scene: Stop | "away", memory: FlightMemory) {
  const leaving = scene === "away";
  if (leaving && host.hidden) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const last = memory.interrupted?.bird === bird ? memory.interrupted.pose : undefined;
  memory.interrupted = undefined;
  host.hidden = false;
  if (reduce.matches) {
    host.hidden = leaving;
    return;
  }
  const visit = leaving ? 0 : memory.visits[scene] ?? 0;
  const variant = leaving ? Number(host.dataset.route || 0) : (visit + lane[scene]) % 3;
  const box = bird.getBoundingClientRect();
  const visibleDeparture = leaving && host.hasAttribute("data-work-departure");
  const studio = visibleDeparture ? undefined : studioRoute(host, box, variant);
  const approach = scene === "studio" && variant !== 2 && !last && studio;
  const fromTree = variant === 0;
  const facing = visibleDeparture ? 1 : approach ? -1 : studio && (leaving || !last) ? (leaving || studio.turn ? 1 : -1)
    : leaving ? memory.facing : last && Math.abs(last.x) > 25
    ? (last.x > 0 ? -1 : 1)
    : entry[scene] * (visit % 2 ? -1 : 1) as Side;
  const before = studio && !leaving && !last ? -1 : memory.facing;
  if (!leaving && !last) memory.visits[scene] = visit + 1;
  host.dataset.route = String(variant);
  host.dataset.airborne = "";
  const model = rig(bird);
  const center = box.left + box.width*.5645;
  const direction = leaving ? facing : -facing;
  const distance = direction * ((direction > 0 ? innerWidth-center : center) + box.width*.58);
  const h = Math.min(innerHeight*.36, Math.max(120, innerWidth*.25));
  const duration = approach ? (visit === 0 ? 3700 : 2850) : last ? 1480 : leaving ? 1740 : scene === "studio" ? 2230 : 2860;
  const x0 = last?.x ?? (leaving ? 0 : studio?.x ?? distance);
  const y0 = last?.y ?? (leaving ? 0 : studio?.y ?? [-h, h*.46, -h*.38][variant]);
  const x1 = last ? x0 + last.vx*duration*.24 : studio ? (leaving ? studio.farX : studio.nearX) : leaving ? distance*.1 : distance*.72;
  const y1 = visibleDeparture ? 12 : last ? y0 + last.vy*duration*.24 : studio ? (leaving ? studio.farY : studio.nearY) : leaving ? -h*.46 : [h*.25,-h*.85,-h*.7][variant];
  const x2 = studio ? (leaving ? studio.nearX : studio.farX) : leaving ? distance*.57 : x0*.08;
  const y2 = visibleDeparture ? -h*.15 : studio ? (leaving ? studio.nearY : studio.farY) : leaving ? [-h, -h*.55, -h*.93][variant] : -h*.3;
  const x3 = leaving ? studio?.x ?? distance : 0;
  const y3 = leaving ? studio?.y ?? [-h*.68,-h*1.36,-h*.28][variant] : 0;
  let frame = 0, finished = false, pose: Pose | undefined;
  const start = performance.now();
  let clock = start;
  function finish() {
    cancelAnimationFrame(frame);
    finished = true;
    host.hidden = leaving;
    delete host.dataset.airborne;
    host.style.removeProperty("clip-path");
    model.clear();
  }
  function render(now: number) {
    const elapsed = Math.max(0,now-start);
    const t = elapsed / duration;
    if (t >= 1) { finish(); return; }
    const dt = Math.max(0, now-clock);
    clock = now;
    let x = curve(x0,x1,x2,x3,t), y = curve(y0,y1,y2,y3,t);
    if (approach) {
      // A slow distant approach, a dive past the falls, then a flare and touchdown.
      const travel = ease(0,.95,t);
      x = (fromTree ? approach.treeX : approach.sunX) * (1-travel);
      y = (fromTree ? approach.treeY : approach.sunY) * (1-travel) + approach.dip * (
        (fromTree ? -.36*Math.sin(Math.PI*ease(0,.31,t)) : 0) +
        .88 * Math.sin(Math.PI*ease(.04,.76,t)) - .26 * Math.sin(Math.PI*ease(.62,.98,t))
      );
      const light = fromTree ? .58+.42*ease(0,.48,t) : ease(.08,.72,t);
      bird.style.filter = light < 1 ? `brightness(${mix(.24,1,light)}) sepia(${1-light})` : "";
    }
    const vx = pose && dt ? (x-pose.x)/dt : last?.vx ?? 0;
    const vy = pose && dt ? (y-pose.y)/dt : last?.vy ?? 0;
    if (studio && !approach) {
      const behind = leaving ? t > .53 : t < .47 && (!last || last.size < .55);
      if (behind && !host.style.clipPath) host.style.clipPath = studio.clip;
      if (!behind && host.style.clipPath) host.style.removeProperty("clip-path");
    }
    const turning = (last || studio || visibleDeparture) && before !== facing;
    const pivot = studio && !last ? (leaving ? .20 : .58) : .17;
    const turn = turning ? Math.sin(Math.PI*ease(pivot-.13,pivot+.13,t)) : 0;
    const side = turning && t < pivot ? before : facing;
    memory.facing = side;
    const brake = leaving ? 0 : ease(.64,.87,t);
    const open = leaving ? mix(last?.spread ?? 0,1,ease(0,.13,t))
      : mix(last?.spread ?? 1,1,ease(0,.12,t)) * (1-ease(.82,.99,t));
    const glide = ease(.19,.35,t) * (1-ease(.53,.68,t));
    const power = 1-glide*(leaving ? .68 : .94);
    const phase = (pose?.phase ?? last?.phase ?? -.95) + dt*.001*Math.PI*2*(4.8+brake*1.4)*power;
    const bank = open * (.32*Math.sin(t*Math.PI*2) + turn*.52);
    const tilt = approach ? -bank*18 : (11 + Math.min(12,Math.max(-16,vy*70)) - brake*21) * open * side;
    const growth = leaving ? ease(.12,1,t) : ease(0,.91,t);
    const size = approach ? mix(.085,1,growth ** 1.65)
      : mix(last?.size ?? (leaving ? 1 : .21),leaving ? .26 : 1,growth);
    pose = {
      x,y,vx,vy,phase,spread:open,
      front: approach ? 1 : leaving ? (last?.front ?? 1)*(1-ease(0,.15,t))
        : mix(last?.front ?? 0,1,ease(.79,.98,t)),
      size: size * (1-.12*turn),
      angle: mix(last?.angle ?? 0,tilt,ease(0,.16,t)),
      opacity: visibleDeparture ? ease(0,.09,t)*(1-ease(.81,1,t))
        : approach ? mix(fromTree ? .8 : .35,1,ease(0,.13,t)) : studio ? 1 : leaving ? (last?.opacity ?? 1)*(1-ease(.81,1,t)) : mix(last?.opacity ?? 0,1,ease(0,.15,t)),
    };
    const look = side === 1 ? "right" : "left";
    if (host.dataset.facing !== look) host.dataset.facing = look;
    model.draw(pose,power,bank,side,turn);
    frame = requestAnimationFrame(render);
  }
  render(start);
  reduce.addEventListener("change",finish);
  bird.addEventListener("focus",finish);
  return () => {
    cancelAnimationFrame(frame);
    reduce.removeEventListener("change",finish);
    bird.removeEventListener("focus",finish);
    if (!finished && pose) {
      if (!visibleDeparture) memory.interrupted = { bird, pose };
      host.style.removeProperty("clip-path");
      model.clear();
    }
  };
}
