// riscv-emu inside its project card. The emulator and the kernel are the files
// its own demo page serves, so this always runs the published version.
const DEMO = "https://kncn23.github.io/riscv-emu/";
const SLOWDOWN = 8; // at full speed 100 columns a second go by, too fast to follow
const ROWS = 5; // idle, the shell and three more tasks
const ROW_COLORS = ["--muted", "--body", "--signal", "--mint", "--text"];

export async function start() {
  const bytes = async name => {
    const response = await fetch(DEMO + name);
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    return new Uint8Array(await response.arrayBuffer());
  };
  const [{ Machine }, wasm, kernel] = await Promise.all([
    import(DEMO + "machine.js"), bytes("riscv-emu.wasm"), bytes("mini-riscv-os.elf")
  ]);
  const machine = await Machine.load(wasm, kernel);
  machine.advance(200); // past the boot messages

  let view = null; // what is on the page: { canvas, line, buttons, t }
  let onScreen = true;
  let crashedAt = -Infinity;
  let frame = 0;
  let last = performance.now();

  const observer = new IntersectionObserver(entries => { onScreen = entries.at(-1).isIntersecting; });

  const spinning = info => info.tasks.filter(task => task.name === "spin" && task.state !== "free");
  const hasRoom = info => info.tasks.slice(0, ROWS).some(task => task.state === "free");
  // Typing goes at full speed, so that a click shows its effect at once
  const run = command => { machine.type(command + "\r"); machine.advance(30); };
  const ACTIONS = {
    spin: () => run("spin"),
    crash: () => run("crash load"),
    kill: () => { const task = spinning(machine.info()).at(-1); if (task) run(`kill ${task.id}`); }
  };

  function draw(info) {
    const { canvas, t } = view;
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const css = getComputedStyle(canvas);
    const color = name => css.getPropertyValue(name).trim();
    const g = canvas.getContext("2d");
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, width, height);

    const left = 74, step = 9, row = height / ROWS;
    const columns = machine.history(info, Math.floor((width - left) / step) + 1).slice(0, -1);
    g.font = `500 11px ${color("--mono")}`;
    for (let r = 0; r < ROWS; r++) {
      const top = r * row;
      g.fillStyle = color("--line-2");
      g.fillRect(0, top + row - 1, width, 1);
      const task = info.tasks[r];
      const free = task.state === "free";
      g.fillStyle = color(free ? "--muted" : "--text");
      g.fillText(free ? t("live.free") : task.name, 0, top + row / 2 + 4);
      columns.forEach((column, i) => {
        if (!column) return;
        const x = width - (columns.length - i) * step;
        if (column.share[r]) {
          const h = Math.max(2, column.share[r] / info.columnTicks * (row - 9));
          g.fillStyle = color(ROW_COLORS[r]);
          g.fillRect(x, top + row - 4 - h, step - 3, h);
        }
        if (column.faults >> r & 1) {
          g.fillStyle = "#ff6250";
          g.fillRect(x, top + 5, step - 3, row - 9);
        }
      });
    }
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const ms = Math.min(50, now - last);
    last = now;
    if (!view || !onScreen) return;
    machine.advance(ms / SLOWDOWN);
    if (machine.output().includes("[trap]")) crashedAt = now;
    const info = machine.info();
    const busy = spinning(info).length;
    draw(info);
    const { t, line, buttons } = view;
    const text = now - crashedAt < 6000 ? t("live.crashed")
      : busy === 0 ? t("live.idle")
      : busy === 1 ? t("live.one")
      : t("live.many").replace("{n}", busy);
    if (line.textContent !== text) line.textContent = text;
    buttons.spin.disabled = buttons.crash.disabled = !hasRoom(info);
    buttons.kill.disabled = busy === 0;
  }

  return {
    mount(card, t) {
      const art = card.querySelector(".f-art");
      art.classList.add("live");
      art.innerHTML = `<canvas role="img"></canvas><p class="live-line" aria-live="polite"></p><div class="live-bar"></div>`;
      const canvas = art.querySelector("canvas");
      canvas.setAttribute("aria-label", t("live.chart"));
      const buttons = {};
      for (const [name, action] of Object.entries(ACTIONS)) {
        const button = buttons[name] = document.createElement("button");
        button.type = "button";
        button.className = `btn ${name === "spin" ? "btn-primary" : "btn-ghost"}`;
        button.textContent = t(`live.${name}`);
        button.addEventListener("click", action);
        art.querySelector(".live-bar").append(button);
      }
      const toggle = card.querySelector("[data-live]");
      toggle.disabled = false;
      toggle.textContent = t("live.stop");
      view = { canvas, line: art.querySelector(".live-line"), buttons, t };
      observer.disconnect();
      observer.observe(canvas);
      if (!frame) frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      view = null;
    }
  };
}
