function pairs(x) {
  let n = x.reduce((a, b) => a + b, 0),
    c = (v) => v < 2 ? 0 : (v * (v - 1)) / 2,
    all = c(n),
    same = x.reduce((a, b) => a + c(b), 0);
  return {
    n,
    all,
    same,
    p: all ? (all - same) / all : null,
    s: x.filter(Boolean).length,
  };
}
if (typeof document === "undefined") module.exports = pairs;
else {
  let $ = (x) => document.getElementById(x),
    names = ["Sun cup", "Star bell", "Snow fan", "Blue wheel"],
    colors = ["#ffc45c", "#fc907e", "#fff4da", "#89caff"],
    ref = null,
    current;
  names.forEach((name, i) => {
    $("controls").insertAdjacentHTML(
      "beforeend",
      '<label for="f' +
        i +
        '">' +
        name +
        '<b id="v' +
        i +
        '"></b></label><input id="f' +
        i +
        '" type="range" min="0" max="40" value="10">',
    );
    $("f" + i).oninput = render;
  });
  function render() {
    let x = names.map((_, i) => +$("f" + i).value);
    x.forEach((n, i) => ($("v" + i).textContent = n));
    let { n, all, same, p, s } = (current = pairs(x)),
      cols = Math.max(6, Math.ceil(Math.sqrt((n * 10) / 7))),
      w = 360 / cols,
      h = 252 / Math.max(1, Math.ceil(n / cols)),
      r = Math.min(w, h, 44) / 4;
    $("bed").innerHTML = x
      .flatMap((k, i) => Array(k).fill(i))
      .map(
        (i, j) =>
          '<g transform="translate(' +
          ((j % cols) + 0.5) * w +
          " " +
          (Math.floor(j / cols) + 0.5) * h +
          ')">' +
          Array.from(
            { length: i + 3 },
            (_, a) =>
              '<ellipse cy="' +
              -r * 0.85 +
              '" rx="' +
              r * 0.47 +
              '" ry="' +
              r * 0.85 +
              '" transform="rotate(' +
              (a * 360) / (3 + i) +
              ')" fill="' +
              colors[i] +
              '"/>',
          ).join("") +
          '<circle r="' +
          r * 0.4 +
          '" fill="#112e28"/></g>',
      )
      .join("");
    $("total").textContent = n + " FLOWERS";
    $("rich").textContent = s + " species present";
    $("odds").textContent = p === null ? "—" : (100 * p).toFixed(1) + "%";
    $("counts").textContent = all
      ? all - same + " different-species pairs out of " + all
      : "Add at least two flowers.";
    $("calc").textContent = all
      ? "Same-species pairs = " +
        x.map((k) => (k * (k - 1)) / 2).join(" + ") +
        " = " +
        same +
        "."
      : "No pairs yet.";
    $("diff").textContent =
      ref && p !== null
        ? "Pinned meadow: " +
          ref.n +
          " flowers, " +
          ref.s +
          " species, " +
          (ref.p * 100).toFixed(1) +
          "%. Change of " +
          ((p - ref.p) * 100).toFixed(1) +
          " percentage points."
        : "Pin the even meadow, then try One dominates. Both have 40 flowers and four species.";
    $("pin").disabled = p === null;
  }
  function preset(x) {
    x.forEach((k, i) => ($("f" + i).value = k));
    render();
  }
  $("pin").onclick = () => {
    ref = current;
    render();
  };
  $("even").onclick = () => preset([10, 10, 10, 10]);
  $("dominant").onclick = () => preset([34, 2, 2, 2]);
  render();
}

