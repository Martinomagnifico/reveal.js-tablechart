 /*****************************************************************
 *
 * reveal.js-tablechart for Reveal.js 
 * Version 1.2.6
 * 
 * @link
 * https://github.com/martinomagnifico/reveal.js-tablechart
 * 
 * @author: Martijn De Jongh (Martino), martijn.de.jongh@gmail.com
 * https://github.com/martinomagnifico
 *
 * @license 
 * MIT
 * 
 * Copyright (C) 2026 Martijn De Jongh (Martino)
 *
 ******************************************************************/


// node_modules/@martinomagnifico/tablechart/dist/tablechart-shared.mjs
var e = "tablechart", t = "tablechart-value", n = "tablechart-bar", r = "tablechart-rule", i = "tablechart-line", a = "tablechart-reference", o = "tablechart-quadrant", s = "tablechart-head", c = "tablechart-slice", l = "tablechart-series", u = "tablechart-area", d = "tablechart-name", f = "tablechart-legend", p = "tablechart-point", m = "tablechart-hole", h = "tablechart-centre", g = "tablechart-break", _ = "tablechart-sr", v = "is-shown", y = "is-at-once", b = "is-built", x = "tablechart-queued", S = "tablechart-axis", C = "tablechart-tick", w = "tablechart-grid", T = 1e3, E = {
	selector: "[data-chart]",
	aspect: .38,
	barfill: .58,
	ringfill: .42,
	animate: !0,
	entrance: .5,
	labels: "outside",
	values: "auto",
	ticks: !0,
	shape: "straight",
	legend: !1,
	axis: !1,
	grid: !1,
	names: !0,
	tooltip: "auto",
	tooltipparent: null,
	table: "never",
	tablelimit: 15,
	lines: null,
	summary: "auto",
	totallabel: "Total",
	controls: !0,
	previouslabel: "Previous",
	nextlabel: "Next",
	stephint: "step of the chart",
	threshold: .5,
	replay: !1,
	langattribute: "data-i18n"
}, D = "cubic-bezier(0.3, 0.3, 0.6, 1)", O = (e, t, n = 1) => ({
	start: e,
	span: t,
	easing: e + t >= n - 1e-4 ? D : "linear"
}), k = (e, t) => `${e}:${t}`, A = "http://www.w3.org/2000/svg", j = (e) => Math.round(e * 100) / 100, M = (e, t = {}) => {
	let n = document.createElementNS(A, e);
	for (let e in t) {
		let r = t[e];
		n.setAttribute(e, String(typeof r == "number" ? j(r) : r));
	}
	return n;
}, N = (e, t) => [e, ...t.classes].join(" "), P = (e, t) => {
	let n = document.createElement("span");
	return n.className = e, n.inert = !0, t.appendChild(n), n;
}, F = (e, t, n, r, i) => {
	e.style.left = `${t / r * 100}%`, e.style.top = `${n / i * 100}%`;
}, I = 0, L = 0, R = 0, z = (e) => {
	let t = e.querySelector(":scope > defs");
	return t || (t = M("defs"), e.prepend(t)), t;
}, B = (e, t) => {
	for (let n of e.querySelectorAll("rect[data-end]")) {
		let [e, r, i, a] = [
			"x",
			"y",
			"width",
			"height"
		].map((e) => Number(n.getAttribute(e))), o = n.getAttribute("data-end"), s = o === "left" || o === "right", c = j(Math.min(t, s ? a / 2 : i / 2, s ? i : a)), l = (e, t) => `a${c},${c} 0 0 1 ${e},${t}`, u = {
			top: `M${e},${j(r + a)}v${j(c - a)}${l(c, -c)}h${j(i - 2 * c)}${l(c, c)}v${j(a - c)}z`,
			bottom: `M${j(e + i)},${r}v${j(a - c)}${l(-c, c)}h${j(2 * c - i)}${l(-c, -c)}v${j(c - a)}z`,
			right: `M${e},${r}h${j(i - c)}${l(c, c)}v${j(a - 2 * c)}${l(-c, c)}h${j(c - i)}z`,
			left: `M${j(e + i)},${j(r + a)}h${j(c - i)}${l(-c, -c)}v${j(2 * c - a)}${l(c, -c)}h${j(i - c)}z`
		}[o], d = M("path", { d: u });
		for (let { name: e, value: t } of Array.from(n.attributes)) [
			"x",
			"y",
			"width",
			"height"
		].includes(e) || d.setAttribute(e, t);
		n.replaceWith(d);
	}
}, V = (e, t, n, r, i) => {
	let a = `tablechart-fade-${++R}`, o = M("linearGradient", {
		id: a,
		gradientUnits: "userSpaceOnUse",
		x1: 0,
		x2: 0,
		y1: j(t),
		y2: j(r),
		...i
	}), s = [
		...t < n ? [{
			offset: 0,
			faded: !1
		}] : [],
		{
			offset: r > t ? (n - t) / (r - t) : 0,
			faded: !0
		},
		...r > n ? [{
			offset: 1,
			faded: !1
		}] : []
	];
	for (let { offset: e, faded: t } of s) o.appendChild(M("stop", {
		class: "tablechart-area-stop",
		offset: j(e),
		...t && { "data-faded": "" }
	}));
	return z(e).appendChild(o), a;
}, ee = (e) => {
	if (e.tagName === "circle") {
		let [t, n, r] = [
			"cx",
			"cy",
			"r"
		].map((t) => Number(e.getAttribute(t)) || 0);
		return `M${j(t - r)},${j(n)}a${j(r)},${j(r)} 0 1 0 ${j(2 * r)},0a${j(r)},${j(r)} 0 1 0 ${j(-2 * r)},0z`;
	}
	if (e.tagName === "polygon") return `M${(e.getAttribute("points") ?? "").trim().split(/\s+/).join("L")}z`;
	let [t, n, r, i, a, o] = [
		"x",
		"y",
		"width",
		"height",
		"rx",
		"ry"
	].map((t) => Number(e.getAttribute(t)) || 0), s = Math.min(a, r / 2), c = Math.min(o, i / 2), l = (e, t) => s && c ? `a${j(s)},${j(c)} 0 0 1 ${j(e)},${j(t)}` : "";
	return `M${j(t + s)},${j(n)}h${j(r - 2 * s)}${l(s, c)}v${j(i - 2 * c)}${l(-s, c)}h${j(2 * s - r)}${l(-s, -c)}v${j(2 * c - i)}${l(s, -c)}z`;
}, H = (e, t, n, r, i) => {
	if (!t.length || !i.length) return;
	let a = `tablechart-clip-${++L}`, o = M("clipPath", {
		id: a,
		clipPathUnits: "userSpaceOnUse"
	}), s = `M${-n},${-r}h${n * 3}v${r * 3}h${-n * 3}z`;
	o.appendChild(M("path", {
		d: s + t.map(ee).join(""),
		"clip-rule": "evenodd"
	})), z(e).appendChild(o);
	for (let e of i) e.setAttribute("clip-path", `url(#${a})`);
}, U = (e, t, n, r, i, a) => {
	if (!t.length) return;
	let o = `tablechart-cut-${++I}`, s = M("mask", {
		id: o,
		maskUnits: "userSpaceOnUse"
	});
	s.appendChild(M("rect", {
		x: -n,
		y: -r,
		width: n * 3,
		height: r * 3,
		fill: "white"
	}));
	for (let e of t) e.setAttribute("fill", "black"), s.appendChild(e);
	let c = z(e);
	if (c.appendChild(s), i) {
		for (let e of i) e.setAttribute("mask", `url(#${o})`);
		return;
	}
	let l = null;
	for (let t of Array.from(e.childNodes)) t !== c && (a && t instanceof Element && t.matches(a) ? (l = null, e.appendChild(t)) : (l ??= e.appendChild(M("g", { mask: `url(#${o})` })), l.appendChild(t)));
}, W = 0, te = (e) => Array.from(e.querySelectorAll(`.${n}`)).map((e) => {
	let t = e.tagName === "rect" ? [e] : Array.from(e.querySelectorAll("rect")), n = (e, t) => Number(e.getAttribute(t)), r = Math.min(...t.map((e) => n(e, "x"))), i = Math.min(...t.map((e) => n(e, "y"))), a = Math.max(...t.map((e) => n(e, "x") + n(e, "width"))), o = Math.max(...t.map((e) => n(e, "y") + n(e, "height"))), s = ["--start", "--span"].map((t) => e.style.getPropertyValue(t) && `${t}:${e.style.getPropertyValue(t)}`).filter(Boolean).join("; ");
	return {
		row: Number(e.dataset.row),
		x: r,
		y: i,
		width: a - r,
		height: o - i,
		sideways: e.dataset.grow === "right",
		part: s
	};
}), ne = {
	create: () => null,
	draw(e, t, n) {
		let { rows: r, y: i, svg: a, breakAt: o } = n;
		if (o === null) return;
		let s = e.getAttribute("data-mark") === "zigzag", c = (e, t) => {
			let n = e.sideways ? e.height : e.width, r = n * .09, i = n + r * 2, a = i * .3, o = i * .06;
			if (e.sideways) {
				let n = e.y - r;
				if (!s) return [[t - a / 2, n], [t + a / 2, n + i]];
				let c = i / 3;
				return [
					[t - o, n],
					[t + o, n + c],
					[t - o, n + 2 * c],
					[t + o, n + i]
				];
			}
			let c = e.x - r;
			if (!s) return [[c, t + a / 2], [c + i, t - a / 2]];
			let l = i / 3;
			return [
				[c, t + o],
				[c + l, t - o],
				[c + 2 * l, t + o],
				[c + i, t - o]
			];
		}, l = (e, t = !1) => e.map(([e, t], n) => `${n === 0 ? "M" : "L"} ${e.toFixed(1)} ${t.toFixed(1)}`).join(" ") + (t ? " Z" : ""), u = `tablechart-break-${++W}`, d = M("mask", {
			id: u,
			maskUnits: "userSpaceOnUse"
		});
		d.appendChild(M("rect", {
			x: -1e3,
			y: -n.height,
			width: T * 3,
			height: n.height * 3,
			fill: "white"
		}));
		let f = [], p = i(o);
		for (let e of te(a)) {
			let t = e.sideways ? n.breakX : p;
			if (t === void 0 || !(e.sideways ? e.x < t && e.x + e.width > t : e.y < p && e.y + e.height > p)) continue;
			let [i, o] = e.sideways ? [c(e, t), c(e, t + n.breakGap)] : [c(e, p - n.breakGap), c(e, p)];
			d.appendChild(M("path", {
				d: l([...i, ...o.slice().reverse()], !0),
				fill: "black"
			})), f.push(i, o);
			let s = [k("--after", r[e.row - 1]?.slot ?? 0), e.part].filter(Boolean).join("; ");
			for (let e of [i, o]) a.appendChild(M("path", {
				class: g,
				"data-part": "edge",
				"data-note": n.note,
				d: l(e),
				style: s
			}));
		}
		if (!f.length) return;
		let m = Array.from(a.querySelectorAll(`.${g}`)), h = M("g", { mask: `url(#${u})` });
		for (let e of Array.from(a.childNodes)) m.includes(e) || h.appendChild(e);
		let _ = M("defs");
		_.appendChild(d), a.prepend(_, h);
	}
}, G = (e) => {
	let t = -Infinity;
	for (let n of e) t = Math.max(t, n);
	return t;
}, re = (e) => (e.split(/[.,]/)[1] || "").length, K = (e, t) => new Intl.NumberFormat(t || document.documentElement.lang || void 0, {
	minimumFractionDigits: e,
	maximumFractionDigits: e
}), ie = (e, t, n) => {
	let r = K(t, n).formatToParts(e), i = r[0]?.type === "minusSign" ? r[0].value : "";
	return [i, r.slice(+!!i).map((e) => e.value).join("")];
}, q = (e) => Number.parseFloat((e.match(/-?[\d.,]+/) || ["NaN"])[0].replace(",", ".")), ae = (e, t) => {
	let n = document.createElement("span");
	if (n.className = "tablechart-badge", n.inert = !0, e.childElementCount > 0) for (let t of Array.from(e.children)) n.appendChild(t.cloneNode(!0));
	else {
		n.textContent = (e.textContent || "").trim();
		let t = e.getAttribute("data-i18n");
		t && n.setAttribute("data-i18n", t);
	}
	return t.appendChild(n), n;
}, oe = (e, t, n, r, i = "%") => {
	let a = e?.textContent || "", o = q(a), s = i ? .5 : .5 * 10 ** -re(a.match(/-?[\d.,]+/)?.[0] ?? ""), c = Number.isNaN(o) ? !0 : Math.abs(t - o) <= s + 1e-9, l = {
		label: n,
		computed: t,
		stated: o,
		agrees: c
	};
	r.checks.push(l), c || console.warn(`[tablechart] An annotation reads ${o}${i}, but ${n} is ${Number(t.toFixed(2))}${i}. The chart shows your number.`);
}, se = (e, t) => (t - e) / Math.abs(e) * 100, ce = (e, t) => {
	let n = (t, n) => {
		let r = Number.parseInt(e.getAttribute(t) ?? "", 10);
		return Number.isFinite(r) ? r - 1 : n;
	};
	return [n("data-from", 0), n("data-to", t - 1)];
}, le = {
	create: ae,
	draw(t, n, r) {
		let { rows: a, cx: o, y: c, unit: l, labelHeight: u, badgeHeight: d, height: f, svg: p, after: m } = r, [h, g] = ce(t, a.length), _ = a[h], v = a[g];
		if (!_ || !v) {
			console.warn(`[${e}] A bracket points at a row that is not there (row ${h + 1} to ${g + 1}, of ${a.length}).`);
			return;
		}
		let y = 7 * l, b = 4 * l, x = o(h), S = o(g), C = Math.min(c(_.value), c(v.value)) - u - b - d * .9, w = (e) => c(e) - u - b, T = `M ${x} ${w(_.value)} L ${x} ${C} L ${S} ${C} L ${S} ${w(v.value) - y}`, E = (w(_.value) - C + Math.abs(S - x) + (w(v.value) - y - C)) / l + 1;
		p.appendChild(M("path", {
			class: i,
			"data-note": r.note,
			d: T,
			style: `--len:${E.toFixed(1)}; ${k("--after", m)}`
		}));
		let D = w(v.value);
		p.appendChild(M("polygon", {
			class: s,
			"data-note": r.note,
			points: `${S},${D} ${S - y * .45},${D - y} ${S + y * .45},${D - y}`,
			style: k("--after", m)
		})), n && (F(n, (x + S) / 2, C, 1e3, f), n.style.setProperty("--after", String(m))), oe(n, se(_.value, v.value), `${_.value} to ${v.value}`, r);
	}
}, ue = (e, t) => e[0] < t[0] + t[2] && t[0] < e[0] + e[2] && e[1] < t[1] + t[3] && t[1] < e[1] + e[3], de = (e, t) => e[0] >= t[0] && e[1] >= t[1] && e[0] + e[2] <= t[0] + t[2] && e[1] + e[3] <= t[1] + t[3], fe = (e, t, n) => {
	if (e.length > 400) return e.map(() => null);
	let r = 1;
	for (let t of e) for (let [, , e, n] of t) r = Math.max(r, e, n);
	let i = /* @__PURE__ */ new Map(), a = ([e, t, n, i]) => {
		let a = [];
		for (let o = Math.floor(e / r); o <= Math.floor((e + n) / r); o++) for (let e = Math.floor(t / r); e <= Math.floor((t + i) / r); e++) a.push(`${o} ${e}`);
		return a;
	}, o = (e) => {
		for (let t of a(e)) i.get(t)?.push(e) ?? i.set(t, [e]);
	}, s = (e) => de(e, n) && a(e).every((t) => !i.get(t)?.some((t) => ue(e, t)));
	return t.forEach(o), e.map((e) => {
		let t = e.findIndex(s);
		return t < 0 ? null : (o(e[t]), t);
	});
}, pe = /* @__PURE__ */ new WeakMap(), me = (e) => {
	let t = [...e].filter((e) => !!e), n = t.map((e) => ({
		width: e.offsetWidth,
		height: e.offsetHeight
	}));
	t.forEach((e, t) => pe.set(e, n[t]));
}, J = (e) => pe.get(e) ?? {
	width: e.offsetWidth,
	height: e.offsetHeight
}, he = 6, ge = (e, t, n) => e.some((e) => J(e).width * n > t - he * n), _e = (e, t, n) => t >= J(e).height * n * 1.6, ve = (e, t, n) => t >= J(e).width * n * 1.5, ye = (e, t, n, r, i = .7) => {
	e.style.setProperty(r, "1");
	let a = 1;
	for (let e of t) {
		let { size: t, room: r } = n(e);
		t > r && (a = Math.min(a, r / t));
	}
	let o = a >= i ? a : 0;
	return e.style.setProperty(r, String(o || i)), o;
}, be = (e, t) => {
	e.sort((e, t) => e.y - t.y);
	let n = [], r = (e) => e.sum / e.items.length - (e.items.length - 1) * t / 2;
	for (let i of e) {
		let e = {
			items: [i],
			sum: i.y
		};
		for (let i = n.at(-1); i && r(i) + i.items.length * t > r(e); i = n.at(-1)) n.pop(), e = {
			items: [...i.items, ...e.items],
			sum: i.sum + e.sum
		};
		n.push(e);
	}
	for (let e of n) e.items.forEach((n, i) => n.y = r(e) + i * t);
	return e;
}, xe = {
	outside: [.5, 1],
	below: [.5, 0],
	after: [0, .5],
	before: [1, .5]
}, Y = (e, t, n, r, i = [.5, .5]) => {
	let [a, o] = xe[e.dataset.place ?? ""] ?? i, { width: s, height: c } = J(e);
	return [
		Number.parseFloat(e.style.left) / 100 * n - s * t * a,
		Number.parseFloat(e.style.top) / 100 * r - c * t * o,
		s * t,
		c * t
	];
}, Se = (e, t, n) => {
	for (let r of e) {
		if (r.dataset.place === "none" || !r.style.left) continue;
		let [e] = xe[r.dataset.place ?? ""] ?? [.5, .5], i = J(r).width * t, a = Number.parseFloat(r.style.left) / 100 * n, o = Math.min(Math.max(a, i * e), n - i * (1 - e));
		o !== a && (r.style.left = `${o / n * 100}%`);
	}
}, Ce = (e, t, n, r) => {
	let i = e.filter((e) => e.dataset.place !== "none" && !e.hasAttribute("data-left-out")), a = we(i, t, n, r);
	i.forEach((e, t) => {
		t % a && e.setAttribute("data-left-out", "");
	});
}, we = (e, t, n, r) => {
	if (e.length < 2) return 1;
	let i = e.map((e) => Y(e, t, n, r)), a = 2 * t, o = (e, t) => e[0] + e[2] + a <= t[0] || t[0] + t[2] + a <= e[0] || e[1] + e[3] <= t[1] || t[1] + t[3] <= e[1], s = 1;
	for (; s < e.length && i.some((e, t) => t >= s && t % s === 0 && !o(i[t - s], e));) s++;
	return s;
}, Te = {
	create(e, t) {
		if (!e.textContent?.trim()) return null;
		let n = ae(e, t);
		return n.dataset.kind = "note", n;
	},
	draw(t, n, r) {
		let { rows: i, cx: o, y: s, height: c, unit: l, svg: u, after: d, seriesValues: f } = r;
		if (r.x || r.centre || r.categories[0]?.parentElement?.dataset.place === "beside") {
			console.warn(`[${e}] A note works on a chart with its rows across, such as a line or column chart.`);
			return;
		}
		let p = (t.getAttribute("data-row") ?? "").trim(), m = /^\d+$/.test(p) ? Number(p) - 1 : i.findIndex((e) => e.label === p);
		if (m < 0 || m >= i.length) {
			console.warn(`[${e}] A note is for row "${p}", which is not there.`);
			return;
		}
		let h = o(m), g = s(0);
		if (u.insertBefore(M("line", {
			class: a,
			"data-kind": "note",
			"data-note": r.note,
			x1: h,
			x2: h,
			y1: 0,
			y2: g,
			style: k("--after", d)
		}), u.querySelector(":scope > .tablechart-point")), !n) return;
		let _ = J(n).width * l, v = J(n).height * l, y = 4 * l, b = f.flat().flatMap((e) => !e.style.left || e.dataset.place === "none" || e.hasAttribute("data-left-out") ? [] : [{
			label: e,
			box: Y(e, l, T, c)
		}]), x = [0, v + y / 2].flatMap((e) => [
			[
				h - _ / 2,
				e,
				_,
				v
			],
			[
				h + y,
				e,
				_,
				v
			],
			[
				h - y - _,
				e,
				_,
				v
			]
		]), [S] = fe([x], [...r.taken, ...b.map((e) => e.box)], [
			0,
			0,
			T,
			c
		]), C = x[S ?? 0];
		if (r.taken.push(C), F(n, C[0] + _ / 2, C[1] + v / 2, 1e3, c), n.style.setProperty("--after", String(d)), S === null) for (let e of b) ue(e.box, C) && e.label.setAttribute("data-left-out", "");
	}
}, Ee = (e, t, n) => {
	let r = n.reduce((e, t) => e + t, 0);
	if (e === "mean") return r ? t.reduce((e, t, r) => e + t * n[r], 0) / r : null;
	if (e === "median") {
		let e = t.map((e, t) => [e, n[t]]).sort((e, t) => e[0] - t[0]), i = 0;
		for (let [t, [n, a]] of e.entries()) {
			if (i += a, Math.abs(i - r / 2) < 1e-9 && e[t + 1]) return (n + e[t + 1][0]) / 2;
			if (i > r / 2) return n;
		}
		return null;
	}
	let i = Number.parseFloat(e);
	return Number.isFinite(i) ? i : null;
}, De = {
	create(e, t) {
		if (!e.textContent?.trim()) return null;
		let n = ae(e, t);
		return n.dataset.kind = "reference", n;
	},
	draw(t, n, r) {
		let { rows: i, cx: o, y: s, x: c, height: l, unit: u, svg: d, after: f } = r, p = i.filter((e) => !e.isTotal && !e.missing), m = t.hasAttribute("data-name"), h = (t.getAttribute(m ? "data-name" : "data-value") ?? "").trim(), g, _, v;
		if (m) {
			let t = p.map((e) => q(e.label));
			if (r.categories[0]?.parentElement?.dataset.place === "beside" || t.some(Number.isNaN)) {
				console.warn(`[${e}] A reference line among the names needs names that are numbers, under columns or points.`);
				return;
			}
			let n = Ee(h, t, p.map((e) => e.value)), a = n === null ? -1 : t.findIndex((e, r) => e <= n && n <= (t[r + 1] ?? e)), [s, c] = [p[a], p[a + 1] ?? p[a]].map((e) => o(i.indexOf(e))), l = n === null || a < 0 || t[a + 1] === void 0 || t[a + 1] === t[a] ? 0 : (n - t[a]) / (t[a + 1] - t[a]);
			v = n, _ = a < 0 ? null : s + l * (c - s), g = !1;
		} else {
			let e = !!r.frame && t.getAttribute("data-axis") === "y", n = r.frame ? r.series.flatMap((e, t) => e.group ? [] : [t])[+!!e] ?? 0 : 0;
			v = Ee(h, p.map((e) => e.cells[n]?.value ?? e.value), p.map(() => 1)), g = e || !c, _ = v === null ? null : c && !e ? c(v) : s(v);
		}
		if (_ === null || v === null) {
			console.warn(`[${e}] A reference line needs a number, "mean" or "median", not "${h}".`);
			return;
		}
		let [y, b, x, S] = r.frame ? [
			r.frame[0],
			r.frame[1],
			r.frame[0] + r.frame[2],
			r.frame[1] + r.frame[3]
		] : [
			0,
			0,
			i.length > 0 ? o(i.length - 1) + o(0) : T,
			c ? l : s(0)
		];
		if (d.insertBefore(M("line", {
			class: a,
			"data-note": r.note,
			...t.getAttribute("data-line") === "dotted" && { "data-line": "dotted" },
			...g ? {
				x1: y,
				x2: x,
				y1: _,
				y2: _
			} : {
				x1: _,
				x2: _,
				y1: b,
				y2: S
			},
			style: k("--after", f)
		}), d.querySelector(":scope > .tablechart-point")), n) {
			let e = J(n).width * u, t = J(n).height * u, i = 4 * u, a = g ? [
				[
					x - e,
					_ - t / 2,
					e,
					t
				],
				[
					x - e,
					_ - t - i,
					e,
					t
				],
				[
					x - e,
					_ + i,
					e,
					t
				]
			] : [
				b,
				b + t,
				b + 2 * t
			].flatMap((n) => [
				[
					_ - e / 2,
					n,
					e,
					t
				],
				[
					_ + i,
					n,
					e,
					t
				],
				[
					_ - i - e,
					n,
					e,
					t
				]
			]), [o] = fe([a], r.taken, [
				0,
				0,
				T,
				l
			]), s = a[o ?? 0];
			r.taken.push(s), F(n, s[0] + e / 2, s[1] + t / 2, T, l), n.style.setProperty("--after", String(f)), (h === "mean" || h === "median") && oe(n, v, `the ${h}`, r, "");
		}
	}
}, Oe = (e, t, n) => ((t / e) ** (1 / n) - 1) * 100, ke = {
	create: ae,
	draw(e, t, n) {
		let { rows: r, cx: a, y: o, unit: c, labelHeight: l, height: u, svg: d, values: f, after: p } = n, m = r[0], h = r[r.length - 1];
		if (!m || !h) return;
		let g = l + 18 * c, _ = 10 * c, v = 10 * c, y = a(0), b = o(m.value) - g, x = a(r.length - 1), S = o(h.value) - g, C = 0;
		r.forEach((e, t) => {
			let n = x === y ? 0 : (a(t) - y) / (x - y), r = b + n * (S - b) - (o(e.value) - g);
			r > C && (C = r);
		}), b -= C, S -= C;
		let w = x - y, T = S - b, E = Math.hypot(w, T) || 1, D = w / E, O = T / E;
		y -= D * _, b -= O * _, x += D * _, S += O * _;
		let A = Number.parseFloat(e.getAttribute("data-at") || "0.5");
		if (t) {
			let e = y + (x - y) * A, n = b + (S - b) * A, i = J(t).width * c / 2, s = n + J(t).height * c / 2 + 8 * c, u = 0;
			r.forEach((t, n) => {
				let r = (f[n] ? J(f[n]).width : 0) * c / 2;
				if (Math.abs(a(n) - e) >= i + r) return;
				let d = o(t.value) - 7 * c - l;
				u = Math.max(u, s - d);
			}), b -= u, S -= u;
		}
		let j = x - D * v, N = S - O * v, P = Math.hypot(j - y, N - b) / c + 1;
		d.appendChild(M("line", {
			class: i,
			"data-note": n.note,
			x1: y,
			y1: b,
			x2: j,
			y2: N,
			style: `--len:${P.toFixed(1)}; ${k("--after", p)}`
		}));
		let I = -O, L = D, R = v * .42;
		d.appendChild(M("polygon", {
			class: s,
			"data-note": n.note,
			points: [
				`${x},${S}`,
				`${j + I * R},${N + L * R}`,
				`${j - I * R},${N - L * R}`
			].join(" "),
			style: k("--after", p)
		})), t && (F(t, y + (x - y) * A, b + (S - b) * A, 1e3, u), t.style.setProperty("--after", String(p)));
		let z = Number.parseFloat(e.getAttribute("data-years") || "");
		!Number.isNaN(z) && z > 0 && oe(t, Oe(m.value, h.value, z), `${m.value} to ${h.value} over ${z} years`, n);
	}
}, Ae = (e, t, n, r, i) => {
	if (!r) return e / t * n;
	let { lo: a, hi: o, gap: s, share: c } = r, l = n * c, u = (n - l - i) / (a + (t - o)), d = l / (o - a);
	return e <= a ? e * u : e <= s ? a * u + (e - a) * d : e <= o ? a * u + (e - a) * d + i : a * u + l + i + (e - o) * u;
}, je = (e, t, n) => {
	let r = .15, i = Math.min(e * .7 / (t + (t - 1) * r), n), a = t * i + (t - 1) * i * r;
	return {
		size: i,
		gap: i * r,
		offset: (e) => -a / 2 + e * i * 1.15
	};
}, Me = (e, t, n) => {
	let r = e.series[n], i = e.series.some((e) => e.focus) && !r.focus;
	return {
		"data-series": n + 1,
		...i && { "data-muted": "" },
		style: `--n:${n}; --m:${+!!i}; --palette:var(--tablechart-color-${n + 1}); ${k("--i", t.slot)}`
	};
}, Ne = (e, t, n = !1) => {
	let r = 0, i = 0;
	return Array.from({ length: t }, (t, a) => {
		let o = e.cells[a] ?? e.cells[0], s = o.missing ? 0 : o.value;
		if (n) {
			let e = r;
			return r += s, {
				from: e,
				to: r,
				cell: o
			};
		}
		if (s < 0) {
			let e = i;
			return i += s, {
				from: e,
				to: i,
				cell: o
			};
		}
		let c = r;
		return r += s, {
			from: c,
			to: r,
			cell: o
		};
	});
}, Pe = (e, t, n = !1) => {
	let r = Ne(e, t, n);
	return {
		top: Math.max(0, ...r.map((e) => e.to)),
		bottom: Math.min(0, ...r.map((e) => e.to))
	};
}, Fe = (e, t) => {
	let { top: n, bottom: r } = Pe(e, t);
	return n + r;
}, Ie = (e, t, n) => {
	let r = t.series.some((e) => e.focus);
	e.style.setProperty("--n", String(n)), e.style.setProperty("--m", r && !t.series[n].focus ? "1" : "0"), e.style.setProperty("--palette", `var(--tablechart-color-${n + 1})`);
}, Le = (e, t) => e.barRadius ? { "data-end": t } : {}, Re = (e, t) => e.some((n, r) => r !== t && !n.cell.missing && n.to !== n.from && n.from === e[t].to), ze = (e, t, r, i = {}, a = "") => {
	let o = {
		class: N(n, t),
		"data-kind": "bar",
		"data-row": r + 1,
		...i
	}, s = k("--i", t.slot) + (a ? `; transform-origin: ${a}` : ""), c = M("g", {
		...o,
		"data-stack": "",
		style: s
	});
	return e.svg.appendChild(c), (n, a) => {
		let o = i["data-grow"] === void 0 ? {} : { "data-grow": i["data-grow"] };
		c.appendChild(M("rect", {
			...o,
			...a,
			class: N("tablechart-piece", t),
			"data-row": r + 1,
			...Me(e, t, n)
		}));
	};
}, Be = {
	segments: (e) => e.map((e) => ({
		...e,
		from: 0,
		to: e.value,
		kind: "bar"
	})),
	series: !0,
	groups: !0,
	legend: "box",
	stackable: !0,
	totals: !0,
	breakable: !0,
	aspect: .5,
	minHeight: ({ labelHeight: e, nameHeight: t, rows: n, series: r, stacked: i, labels: a }) => {
		let o = e * 1.1, s = r > 1 && !i ? o * (r + .15 * (r - 1)) / .7 : i || a === "inside" ? o / .58 : o;
		return n * Math.max(s, t * 1.2);
	},
	categories: "beside",
	headroom: () => 0,
	draw(e) {
		let { segments: t, height: i, unit: a, svg: o, values: s, categories: c, config: l, barMax: u } = e, d = e.series.length > 1, f = Math.max(G(c.map((e) => J(e).width * a)), 0), p = Math.min(f + 10 * a, T * .42);
		c[0]?.parentElement?.style.setProperty("--_beside", `${((p - 8 * a) / T * 100).toFixed(2)}%`);
		let m = T - 4 * a, h = e.stacked ? Math.max(G(e.rows.map((t) => Pe(t, e.series.length).top)), 0) || 1 : Math.max(G(e.rows.flatMap((t) => t.cells.slice(0, e.series.length).map((e) => Math.abs(e.value)))), 0) || 1, g = e.stacked ? Math.max(G(e.rows.map((t) => -Pe(t, e.series.length).bottom)), 0) : Math.max(G(e.rows.flatMap((t) => t.cells.slice(0, e.series.length).map((e) => -e.value))), 0), _ = Math.max(h, e.domain?.[1] ?? 0), v = Math.max(g, -(e.domain?.[0] ?? 0)), y = Math.max(_, e.squeeze?.hi ?? 0) + v, b = (t, n) => Ae(Math.abs(t), y, n, e.squeeze, e.breakGap), x = i / t.length, S = (e) => (e + .5) * x, C = Math.min(x * l.barfill, u), w = je(x, e.series.length, u), E = s[0] ?? e.totals[0], D = E ? J(E).height * a * .56 : 0, O = Math.max(((d && !e.stacked ? w.size : C) - D) / 2, 5 * a), A = (e) => J(e).width * a, j = (e) => e.length ? G(e.map(A)) + O + 4 * a : 0, P = (t, n) => (e.rows[n].cells[t] ?? e.rows[n].cells[0]).value, I = e.seriesValues.flatMap((e, t) => e.map((e, n) => ({
			label: e,
			value: P(t, n)
		}))), L = (t) => {
			let n = Pe(e.rows[t], e.series.length);
			return n.top === 0 && n.bottom < 0;
		}, R = e.stacked ? j(e.totals.filter((e, t) => !L(t))) : d ? j(I.filter((e) => e.value >= 0).map((e) => e.label)) : 0, z = e.stacked ? j(e.totals.filter((e, t) => L(t))) : d ? j(I.filter((e) => e.value < 0).map((e) => e.label)) : 0, B = (t, n) => e.labels === "inside" && ve(t, n, a), V = d && !e.stacked && e.labels === "inside" && !!E && J(E).height * a <= w.size;
		if (V && (R = z = 0), V || !d && !e.stacked) {
			let e = d ? I.filter(({ label: e }) => e.dataset.missing === void 0) : t.map((e, t) => ({
				label: s[t],
				value: e.value
			}));
			for (let t = 0; t < 3; t++) {
				let t = m - p - R - z, n = e.filter(({ label: e, value: n }) => !B(e, b(n, t))), r = j(n.filter(({ value: e }) => e >= 0).map(({ label: e }) => e)), i = j(n.filter(({ value: e }) => e < 0).map(({ label: e }) => e));
				if (r <= R && i <= z) break;
				R = Math.max(R, r), z = Math.max(z, i);
			}
		}
		let ee = m - p - R - z, H = p + z + b(v, ee), U = (e) => e < 0 ? H - b(e, ee) : H + b(e, ee);
		if (e.squeeze && (e.breakX = U(e.squeeze.gap)), e.x = U, e.stacked) {
			let t = e.length("--tablechart-stack-gap", "1px") ?? a;
			e.rows.forEach((n, r) => {
				let o = Pe(n, e.series.length), s = ze(e, n, r, { "data-grow": "right" }, o.bottom < 0 ? `${H - U(o.bottom)}px center` : ""), l = S(r) - C / 2, u = Ne(n, e.series.length);
				u.forEach(({ from: n, to: o, cell: c }, d) => {
					let f = e.seriesValues[d][r];
					if (f.dataset.place = "none", c.missing || o === n) return;
					let p = Math.min(U(n), U(o)), m = Math.max(U(n), U(o)), h = Re(u, d) ? Math.min(t, (m - p) / 2) : 0, [g, _] = U(o) > U(n) ? [p, m - h] : [p + h, m];
					s(d, {
						x: g,
						y: l,
						width: Math.max(_ - g, 1),
						height: C,
						...o < n && { "data-grow": "left" },
						...!Re(u, d) && Le(e, o < n ? "left" : "right")
					}), f.dataset.place = "inside", f.toggleAttribute("data-left-out", !ve(f, m - p, a) || J(f).height * a > C), Ie(f, e, d), F(f, (p + m) / 2, S(r), T, i);
				});
				let d = e.totals[r];
				d && (d.dataset.place = L(r) ? "before" : "after", F(d, L(r) ? U(o.bottom) - O : U(o.top) + O, S(r), 1e3, i));
				let f = c[r];
				f && F(f, p - 8 * a, S(r), 1e3, i);
			}), o.appendChild(M("line", {
				class: r,
				x1: H,
				x2: H,
				y1: 0,
				y2: i
			}));
			return;
		}
		if (d) {
			let t = e.seriesValues.flat().filter((e) => e.dataset.missing === void 0), s = ye(e.plot, t, (e) => ({
				size: J(e).height * a,
				room: w.size + w.gap * .5
			}), "--_fit");
			e.rows.forEach((t, r) => {
				e.series.forEach((c, l) => {
					let u = t.cells[l] ?? t.cells[0], d = e.seriesValues[l][r];
					if (u.missing) {
						d.dataset.place = "none";
						return;
					}
					let f = U(u.value), p = u.value < 0, m = S(r) + w.offset(l), h = Math.max(Math.abs(f - H), 1);
					u.value !== 0 && o.appendChild(M("rect", {
						class: N(n, t),
						"data-kind": "bar",
						"data-row": r + 1,
						"data-grow": p ? "left" : "right",
						x: p ? H - h : H,
						y: m,
						width: h,
						height: w.size,
						...Le(e, p ? "left" : "right"),
						...Me(e, t, l)
					}));
					let g = V && B(d, Math.abs(f - H)), _ = Math.max(Math.min(O, Math.abs(f - H) - A(d) - 6 * a), 6 * a), v = p ? 1 : -1;
					d.dataset.place = g ? "inside" : p ? "before" : "after", d.toggleAttribute("data-left-out", !s), g && Ie(d, e, l), F(d, g ? e.insideAlign === "center" ? (H + f) / 2 : e.insideAlign === "start" ? H - v * (_ + A(d) / 2) : f + v * (_ + A(d) / 2) : p ? f - O : f + O, m + w.size / 2, T, i);
				});
				let l = c[r];
				l && F(l, p - 8 * a, S(r), 1e3, i);
			}), o.appendChild(M("line", {
				class: r,
				x1: H,
				x2: H,
				y1: 0,
				y2: i
			}));
			return;
		}
		let W = t.map((e, t) => B(s[t], Math.abs(U(e.value) - H)));
		t.forEach((t, r) => {
			let l = U(t.value), u = S(r), d = t.value < 0, f = Math.abs(l - H), m = Math.max(f, 1);
			t.value !== 0 && o.appendChild(M("rect", {
				class: N(n, t),
				"data-kind": t.kind,
				"data-row": r + 1,
				"data-grow": d ? "left" : "right",
				x: d ? H - m : H,
				y: u - C / 2,
				width: m,
				height: C,
				...Le(e, d ? "left" : "right"),
				style: k("--i", t.slot)
			}));
			let h = s[r], g = Math.max(Math.min(O, f - A(h) - 6 * a), 6 * a), _ = d ? 1 : -1;
			h.dataset.place = W[r] ? "inside" : d ? "before" : "after", h.dataset.kind = t.kind, F(h, W[r] ? e.insideAlign === "center" ? (H + l) / 2 : e.insideAlign === "start" ? H - _ * (g + A(h) / 2) : l + _ * (g + A(h) / 2) : l - _ * O, u, T, i);
			let v = c[r];
			v && F(v, p - 8 * a, u, 1e3, i);
		}), o.appendChild(M("line", {
			class: r,
			x1: H,
			x2: H,
			y1: 0,
			y2: i
		}));
	}
}, Ve = {
	segments: (e) => e.map((e) => ({
		...e,
		from: 0,
		to: e.value,
		kind: "bar"
	})),
	series: !0,
	lines: !0,
	groups: !0,
	legend: "box",
	stackable: !0,
	totals: !0,
	breakable: !0,
	headroom: ({ labelHeight: e, badgeHeight: t, hasAnnotations: n, unit: r }) => e + 4 * r + (n ? t * 1.6 : 0),
	draw(e) {
		let { segments: t, cx: i, y: a, barWidth: o, height: s, unit: c, svg: l, values: u, labels: d, insideAlign: f } = e, p = a(0);
		if (e.stacked) {
			let t = e.length("--tablechart-stack-gap", "1px") ?? c;
			e.rows.forEach((n, r) => {
				let l = Pe(n, e.series.length), u = ze(e, n, r, {}, l.bottom < 0 ? `center ${p - a(l.top)}px` : ""), d = i(r) - o / 2, f = Ne(n, e.series.length);
				f.forEach(({ from: n, to: l, cell: p }, m) => {
					let h = e.seriesValues[m][r];
					if (h.dataset.place = "none", p.missing || l === n) return;
					let g = Math.min(a(l), a(n)), _ = Math.max(a(l), a(n)), v = Re(f, m) ? Math.min(t, (_ - g) / 2) : 0, [y, b] = a(l) < a(n) ? [g + v, _] : [g, _ - v];
					u(m, {
						x: d,
						y,
						width: o,
						height: Math.max(b - y, 1),
						...l < n && { "data-grow": "down" },
						...!Re(f, m) && Le(e, l < n ? "bottom" : "top")
					}), h.dataset.place = "inside", h.toggleAttribute("data-left-out", !_e(h, _ - g, c) || J(h).width * c > o - 4 * c), Ie(h, e, m), F(h, i(r), (g + _) / 2, T, s);
				});
				let m = e.totals[r];
				if (m) {
					let e = l.top === 0 && l.bottom < 0;
					m.dataset.place = e ? "below" : "outside", F(m, i(r), e ? a(l.bottom) + 4 * c : a(l.top) - 4 * c, T, s);
				}
			}), l.appendChild(M("line", {
				class: r,
				x1: 0,
				x2: T,
				y1: p,
				y2: p
			}));
			return;
		}
		if (e.own.length > 1) {
			let t = je(i(1) - i(0) || i(0) * 2, e.own.length, e.barMax), o = e.own.flatMap((t) => e.seriesValues[t]).filter((e) => e.dataset.missing === void 0), u = ye(e.plot, o, (e) => ({
				size: J(e).width * c,
				room: t.size + t.gap * .5
			}), "--_fit"), m = d === "inside" && !ge(o, t.size, c), h = o[0] ? J(o[0]).height * c * .56 : 0, g = Math.min(...o.map((e) => (t.size - J(e).width * c) / 2));
			e.rows.forEach((r, o) => {
				e.own.forEach((d, _) => {
					let v = r.cells[d] ?? r.cells[0], y = e.seriesValues[d][o], b = i(o) + t.offset(_);
					if (v.missing) {
						y.dataset.place = "none";
						return;
					}
					let x = a(v.value), S = v.value < 0, C = Math.max(Math.abs(p - x), 1);
					v.value !== 0 && l.appendChild(M("rect", {
						class: N(n, r),
						"data-kind": "bar",
						"data-row": o + 1,
						...S && { "data-grow": "down" },
						x: b,
						y: S ? p : p - C,
						width: t.size,
						height: C,
						...Le(e, S ? "bottom" : "top"),
						...Me(e, r, d)
					}));
					let w = m && _e(y, Math.abs(p - x), c), E = S ? -1 : 1, D = Math.min(g, (Math.abs(p - x) - h) / 2), O = f === "center" ? (x + p) / 2 : f === "start" ? p - E * (D + h / 2) : x + E * (D + h / 2);
					y.dataset.place = w ? "inside" : S ? "below" : "outside", y.toggleAttribute("data-left-out", !u), w && Ie(y, e, d), F(y, b + t.size / 2, w ? O : S ? x + 4 * c : x - 4 * c, T, s);
				});
			}), l.appendChild(M("line", {
				class: r,
				x1: 0,
				x2: T,
				y1: p,
				y2: p
			}));
			return;
		}
		let m = e.own[0], h = e.own.length < e.series.length, g = ge(u, o, c), _ = t.map((e, t) => d === "inside" && !g && !e.missing && _e(u[t], Math.abs(p - a(e.value)), c)), v = u[0] ? J(u[0]).height * c * .56 : 0, y = Infinity;
		for (let [e, t] of u.entries()) _[e] && (y = Math.min(y, (o - J(t).width * c) / 2));
		t.forEach((t, r) => {
			let d = a(t.value), g = t.value < 0;
			if (t.missing) {
				F(u[r], i(r), p - 4 * c, T, s), u[r].dataset.place = "outside";
				return;
			}
			let b = Math.max(Math.abs(p - d), 1);
			t.value !== 0 && l.appendChild(M("rect", {
				class: N(n, t),
				"data-kind": t.kind,
				"data-row": r + 1,
				...g && { "data-grow": "down" },
				x: i(r) - o / 2,
				y: g ? p : p - b,
				width: o,
				height: b,
				...Le(e, g ? "bottom" : "top"),
				style: k("--i", t.slot),
				...h && Me(e, t, m)
			}));
			let x = g ? -1 : 1, S = Math.min(y, (Math.abs(p - d) - v) / 2), C = f === "center" ? (d + p) / 2 : f === "start" ? p - x * (S + v / 2) : d + x * (S + v / 2), w = g ? d + 4 * c : d - 4 * c;
			F(u[r], i(r), _[r] ? C : w, T, s), u[r].dataset.place = _[r] ? "inside" : g ? "below" : "outside", h && _[r] && Ie(u[r], e, m);
		}), l.appendChild(M("line", {
			class: r,
			x1: 0,
			x2: T,
			y1: p,
			y2: p
		}));
	}
}, He = (e, t, n, r, i, a, o, s) => {
	let c = (r, a) => [e + r * Math.cos(n) - i * a * Math.sin(n), t + r * Math.sin(n) + i * a * Math.cos(n)], l = s ? r - o : r + o, u = Math.sqrt(Math.max(l ** 2 - (a + o) ** 2, 0)), d = r / l, f = s ? r + 8 : r - 3, p = f / l, m = Math.max(a - 1, 0), [h, g] = c(u * d, (a + o) * d), [_, v] = c(u, a), [y, b] = c(u, a + o), x = +((h - y) * (v - b) - (g - b) * (_ - y) > 0), S = (e) => `${j(e[0])},${j(e[1])}`;
	return `M${S([h, g])}A${j(o)},${j(o)} 0 0 ${x} ${S([_, v])}L${S(c(u, m))}L${S(c(f, m))}L${S(c(u * p, (a + o) * p))}Z`;
}, Ue = 0, We = (e) => e.filter((e) => !e.isTotal), X = {
	aspect: .66,
	centre: !0,
	headroom: () => 0,
	segments: (e) => e.map((e) => ({
		...e,
		from: 0,
		to: e.value,
		kind: "bar"
	})),
	draw({ rows: e, height: t, unit: n, labelHeight: r, svg: i, values: a, config: o, centre: s, sliceRadius: l }) {
		let u = t / 2, d = We(e).reduce((e, t) => e + Math.abs(t.value), 0);
		if (!d) return;
		let f = r * 1.2 + 10 * n, p = Math.max(Math.min(T, t) / 2 - f, 10), m = p * o.ringfill, h = p - m / 2, g = 2 * Math.PI * h, _ = [], v = [], y = 0, b = 0, x = 0;
		if (e.forEach((e, o) => {
			let s = a[o];
			if (e.isTotal) {
				s.dataset.place = "none";
				return;
			}
			let l = Math.abs(e.value) / d, f = O(x, l), S = `--share:${l.toFixed(4)}; --start:${f.start.toFixed(4)}; --span:${f.span.toFixed(4)};`, C = l * g, w = y / g * 2 * Math.PI - Math.PI / 2;
			_.push(w), v.push(C / g * 2 * Math.PI), i.appendChild(M("circle", {
				class: N(c, e),
				"data-slice": b + 1,
				"data-row": o + 1,
				cx: 500,
				cy: u,
				r: h,
				"stroke-width": m,
				transform: `rotate(-90 500 ${u})`,
				"stroke-dasharray": `${C.toFixed(1)} ${(g - C).toFixed(1)}`,
				"stroke-dashoffset": (-y).toFixed(1),
				style: `--n:${b}; --palette:var(--tablechart-color-${b + 1}); --arc:${C.toFixed(1)}; --circ:${g.toFixed(1)}; ${S} --ease:${f.easing}; ${k("--i", e.slot)}`
			}));
			let T = w + C / g * Math.PI, E = Math.cos(T), D = Math.sin(T);
			i.appendChild(M("line", {
				class: "tablechart-leader",
				x1: 500 + E * (p + 2 * n),
				y1: u + D * (p + 2 * n),
				x2: 500 + E * (p + 7 * n),
				y2: u + D * (p + 7 * n),
				"data-row": o + 1,
				style: `${S} ${k("--i", e.slot)}`
			})), s.style.setProperty("--start", f.start.toFixed(4)), s.style.setProperty("--span", f.span.toFixed(4));
			let A = p + 9 * n, j = J(s).width * n / 2;
			F(s, 500 + E * (A + Math.abs(E) * j), u + D * (A + Math.abs(D) * r * .7), 1e3, t), s.dataset.place = "around", y += C, x += l, b += 1;
		}), _.length > 1) {
			let e = h - m / 2 - 1, n = h + m / 2 + 1, r = `tablechart-slices-${++Ue}`, a = M("mask", {
				id: r,
				maskUnits: "userSpaceOnUse"
			});
			a.appendChild(M("rect", {
				x: 0,
				y: 0,
				width: T,
				height: t,
				fill: "white"
			}));
			for (let t of _) a.appendChild(M("line", {
				class: "tablechart-divide",
				x1: 500 + Math.cos(t) * e,
				y1: u + Math.sin(t) * e,
				x2: 500 + Math.cos(t) * n,
				y2: u + Math.sin(t) * n
			}));
			if (l > 0) {
				let e = Number.parseFloat(getComputedStyle(i).getPropertyValue("--tablechart-slice-gap").trim() || "4"), t = [h - m / 2, h + m / 2], n = (n) => Math.min(l, m / 2, Math.max((v[n] * t[0] - e) / 2, 0));
				_.forEach((r, i) => {
					let o = n((i - 1 + _.length) % _.length);
					for (let [s, c] of [[1, n(i)], [-1, o]]) if (c > 0) for (let n of t) a.appendChild(M("path", {
						d: He(500, u, r, n, s, e / 2, c, n === t[1]),
						fill: "black"
					}));
				});
			}
			let o = M("g", { mask: `url(#${r})` });
			for (let e of Array.from(i.querySelectorAll(`.${c}`))) o.appendChild(e);
			let s = M("defs");
			s.appendChild(a), i.prepend(s, o);
		}
		s && F(s, 500, u, 1e3, t);
	}
}, Ge = [
	"circle",
	"square",
	"diamond"
], Ke = (e, t) => {
	let n = e[t]?.marker?.toLowerCase().split(/\s+/) ?? [];
	if (n.includes("none")) return {
		shape: "none",
		open: !1
	};
	let r = Ge.find((e) => n.includes(e));
	return {
		shape: r ?? Ge[Math.floor(t / 2) % Ge.length],
		open: n.includes("open") || !n.includes("filled") && !r && t % 2 == 1
	};
}, Z = (e, t, n, r, i = {}) => {
	if (e === "square") {
		let e = r * .88;
		return M("rect", {
			x: t - e,
			y: n - e,
			width: e * 2,
			height: e * 2,
			...i
		});
	}
	if (e === "diamond") {
		let e = r * 1.2;
		return M("polygon", {
			points: `${t},${n - e} ${t + e},${n} ${t},${n + e} ${t - e},${n}`,
			...i
		});
	}
	if (e === "triangle") {
		let e = r * 1.3;
		return M("polygon", {
			points: `${t},${n - e * .75} ${t + e * .87},${n + e * .75} ${t - e * .87},${n + e * .75}`,
			...i
		});
	}
	return M("circle", {
		cx: t,
		cy: n,
		r,
		...i
	});
}, Q = (e) => Number(e.toFixed(2));
function qe(e, t) {
	let n = e.length;
	if (n < 2) return e.map(() => 0);
	let r = (n) => (t[n + 1] - t[n]) / (e[n + 1] - e[n] || 1), i = Array(n).fill(0);
	for (let t = 1; t < n - 1; t++) {
		let n = r(t - 1), a = r(t);
		if (n * a <= 0) continue;
		let o = e[t] - e[t - 1], s = e[t + 1] - e[t], c = (n * s + a * o) / (o + s || 1), l = Math.min(2 * Math.abs(n), 2 * Math.abs(a), Math.abs(c));
		i[t] = Math.sign(n) * l || 0;
	}
	if (n === 2) return i[0] = r(0), i[1] = r(0), i;
	let a = (n, r, i) => {
		let a = e[r] - e[n];
		return a ? (3 * ((t[r] - t[n]) / a) - i) / 2 : i;
	};
	return i[0] = a(0, 1, i[1]), i[n - 1] = a(n - 2, n - 1, i[n - 2]), i;
}
function Je(e, t, n, r) {
	let i = (t[0] - e[0]) / 3;
	return [[e[0] + i, e[1] + n * i], [t[0] - i, t[1] - r * i]];
}
function Ye(e, t, n, r) {
	let [i, a] = Je(e, t, n, r), o = ([e, t]) => `${Q(e)},${Q(t)}`;
	return `C${o(i)} ${o(a)} ${o(t)}`;
}
function Xe(e, t, n) {
	let r = Array(e).fill(0), i = [], a = () => {
		qe(i.map((e) => n(e)[0]), i.map((e) => n(e)[1])).forEach((e, t) => {
			r[i[t]] = e;
		}), i = [];
	};
	for (let n = 0; n < e; n++) t(n) ? a() : i.push(n);
	return a(), r;
}
var Ze = (e) => {
	let t = e.length, n = e.reduce((e, t) => e + t.x, 0) / t, r = e.reduce((e, t) => e + t.y, 0) / t, i = e.reduce((e, t) => e + (t.x - n) ** 2, 0), a = i ? e.reduce((e, t) => e + (t.x - n) * (t.y - r), 0) / i : 0, o = (e) => r + a * (e - n), s = t > 2 ? Math.sqrt(e.reduce((e, t) => e + (t.y - o(t.x)) ** 2, 0) / (t - 2)) : 0, c = i ? s / Math.sqrt(i) : 0;
	return {
		at: o,
		spread: s,
		t: c ? a / c : a ? Infinity : 0,
		n: t
	};
}, Qe = [
	12.71,
	4.3,
	3.18,
	2.78,
	2.57,
	2.45,
	2.36,
	2.31,
	2.26,
	2.23,
	2.2,
	2.18,
	2.16,
	2.14,
	2.13
], $e = (e) => Qe[e - 1] ?? (e < 30 ? 2.1 : 2), et = (e) => {
	let t = e.map((e) => e.y), n = Math.min(...t), r = Math.max(...t), i = n < 0 && r > 0, a = r - n || 1;
	return {
		mean: t.reduce((e, t) => e + t, 0) / t.length,
		share: (e, t) => e / (i ? a : Math.abs(t) || a) * 100
	};
}, tt = (e, t = 5, n = 25) => {
	if (e.length < 4) return null;
	let { mean: r, share: i } = et(e), a = (t) => e.filter((e) => Math.abs(i(e.y - t(e.x), t(e.x))) > n), o = (t) => t.length <= e.length / 5, s = Ze(e), c = a(s.at);
	c.length && o(c) && (s = Ze(e.filter((e) => !c.includes(e))), c = a(s.at)), o(c) || (s = Ze(e), c = []);
	let l = s.at, u = e[0], d = e[e.length - 1], f = i(l(d.x) - l(u.x), r), p = Math.abs(s.t) >= $e(s.n - 2), m = Math.abs(i(s.spread, r)) < t, h = Math.abs(f) < t ? "flat" : f > 0 ? "up" : "down", g = h === "flat" ? m ? "flat" : "unclear" : p ? h : "unclear";
	return {
		course: g,
		line: l,
		outside: g === "unclear" ? [] : c
	};
}, nt = (e) => e.map((e) => ({
	...e,
	from: 0,
	to: e.value,
	kind: "bar"
})), rt = (e) => ({
	segments: nt,
	series: !0,
	stackable: !0,
	running: !0,
	swatch: e ? "box" : void 0,
	headroom: ({ labelHeight: e, unit: t }) => e * 1.6 + 6 * t,
	footroom: ({ labelHeight: t, unit: n, series: r, focused: i, stacked: a }) => !e && !a && r === 2 && !i ? t + 7 * n : 0,
	draw(t) {
		let { rows: n, series: i, own: a, seriesValues: o, names: s, cx: c, y: d, height: f, unit: h, labelHeight: g, svg: _, stacked: v } = t, y = a.length < i.length, b = t.shape === "step", x = t.shape === "smooth", S = i.length > 1, C = i.some((e) => e.focus), w = n.length - 1, E = d(0), D = n.length > 1 ? c(1) - c(0) : c(0) * 2;
		_.style.setProperty("--_base", `${Q(E)}px`);
		let O = (e) => `--rise:${Q(E - e)}px; `, k = (e, t) => n[t]?.cells[e] ?? n[t]?.cells[0], A = (e, t) => !k(e, t) || !!k(e, t)?.missing, j = n.map((e) => v ? Ne(e, i.length, !0) : null), N = (e, t) => j[t]?.[e].to ?? k(e, t)?.value ?? 0, P = (e, t) => j[t]?.[e].from ?? 0, I = (e, t) => [c(t), d(N(e, t))], L = i.map((e, t) => {
			if (!S) return {
				attrs: {},
				ink: ""
			};
			let n = C && !e.focus;
			return {
				attrs: {
					"data-series": t + 1,
					...n && { "data-muted": "" }
				},
				ink: `--n:${t}; --m:${+!!n}; --palette:var(--tablechart-color-${t + 1}); `
			};
		}), R = y ? w : Math.min(w, 6);
		t.plot.style.setProperty("--count", String(R + 1));
		let z = w > 0 ? R / (b ? n.length : w) : 1, B = (e) => e * z, ee = (e) => `--i:${Q(B(e))}`, H = (e) => {
			let t = [], r = -1;
			return n.forEach((n, i) => {
				A(e, i) || (r < 0 && (r = i), (i === w || A(e, i + 1)) && ((b || i > r) && t.push([r, i]), r = -1));
			}), t;
		}, W = (e, t) => `--i:${Q(B(e) + 1)}; --d:${Q(B(b ? t + 1 : t) - B(e))}`, te = (e, t) => ({
			"data-from": e + 1,
			"data-to": t + 1,
			...b && { "data-flat": "" }
		}), ne = x ? i.map((e, t) => Xe(n.length, (e) => A(t, e), (e) => I(t, e))) : [], G = x && e ? i.map((e, t) => Xe(n.length, (e) => A(t, e), (e) => [c(e), d(P(t, e))])) : [], re = (e, t, n) => {
			let r = [];
			return e.forEach(([i, a], o) => {
				b ? (r.push(`H${Q(i + n * D / 2)}`), o < e.length - 1 && r.push(`V${Q(e[o + 1][1])}`)) : o > 0 && r.push(t ? Ye(e[o - 1], [i, a], t[o - 1], t[o]) : `L${Q(i)},${Q(a)}`);
			}), r;
		}, K = (e, t, r, i) => n.slice(t, r + 1).map((n, r) => [c(t + r), d(i(e, t + r))]), ie = (e, t, n, r) => x ? e[t].slice(n, r + 1) : null, q = (e) => c(e) - (b ? D / 2 : 0), ae = (e) => c(e) + (b ? D / 2 : 0), [oe, se] = (v ? [] : a.flatMap((e) => n.flatMap((t, n) => A(e, n) ? [] : [d(N(e, n))]))).reduce(([e, t], n) => [Math.min(e, n), Math.max(t, n)], [E, E]), ce = (e) => `fill:url(#${V(_, oe, E, se, {
			style: L[e].ink,
			...C && !i[e].focus && { "data-muted": "" }
		})}); `, le = (e) => {
			let t = M("g", {
				class: u,
				...L[e].attrs,
				...v && { "data-stacked": "" },
				style: `${L[e].ink}${v ? "" : ce(e)}`
			}), n = H(e), r = M("g", {
				class: "tablechart-area-fill",
				style: `--rows:${Q(R + 1)}; ${n.length ? W(...n[0]) : ""}`
			});
			t.appendChild(r);
			for (let [t, i] of n) {
				let n = K(e, t, i, N), a = K(e, t, i, P), o = ie(G, e, t, i)?.reverse() ?? null, s = [
					`M${Q(q(t))},${Q(a[0][1])}`,
					`L${Q(q(t))},${Q(n[0][1])}`,
					...re(n, ie(ne, e, t, i), 1),
					`L${Q(ae(i))},${Q(a[a.length - 1][1])}`,
					...re(a.reverse(), o, -1),
					"Z"
				].join(" ");
				r.appendChild(M("path", {
					d: s,
					...te(t, i),
					style: W(t, i)
				}));
			}
			_.appendChild(t);
		}, de = (e) => {
			let t = i[e];
			for (let [n, r] of H(e)) {
				let i = K(e, n, r, N), a = [`M${Q(q(n))},${Q(i[0][1])}`, ...re(i, ie(ne, e, n, r), 1)].join(" ");
				_.appendChild(M("path", {
					class: l,
					...L[e].attrs,
					d: a,
					...t.line && { "data-line": t.line },
					...te(n, r),
					style: `${L[e].ink}${W(n, r)}`
				}));
			}
		}, pe = (e) => {
			let r = a.map((e) => i[e]), o = i.map((e, t) => y ? Ke(r, a.indexOf(t)) : S ? Ke(i, t) : {
				shape: "circle",
				open: !1
			}), s = (e, t, n) => {
				let [r, i] = I(e, t);
				return Z(o[e].shape, r, i, 3 * h, {
					...n,
					style: `${n.style ?? ""}${O(i)}${ee(t)}`
				});
			}, c = (t) => /\bnone\b/.test(i[t].marker ?? "") ? [] : n.map((e, t) => t).filter((n) => !A(t, n) && e(t, n)), l = a.flatMap((e) => o[e].open ? c(e).map((t) => s(e, t, {
				class: m,
				"data-row": t + 1,
				...S && { "data-series": e + 1 }
			})) : []);
			_.closest("[data-animate]")?.getAttribute("data-animate") === "grow" ? U(_, l, T, f) : t.lineHoles.push(...l), a.forEach((e) => {
				for (let t of c(e)) _.appendChild(s(e, t, {
					class: p,
					...L[e].attrs,
					"data-marker": o[e].shape,
					...o[e].open && { "data-open": "" },
					"data-row": t + 1,
					style: L[e].ink
				}));
			});
		};
		e && a.forEach((e) => le(e)), a.forEach((e) => de(e));
		let me = y ? i.flatMap((e, t) => a.includes(t) ? [] : o[t].flatMap((e) => {
			let t = e.dataset.place;
			if (!t || t === "none" || e.hasAttribute("data-left-out")) return [];
			let [n, r, i, a] = Y(e, h, T, f);
			return [{
				label: e,
				box: [
					n - 2 * h,
					r - 3 * h,
					i + 4 * h,
					a + 6 * h
				]
			}];
		})) : [], he = b ? [] : a.flatMap((e) => n.flatMap((t, n) => {
			if (A(e, n)) return [];
			let [r, i] = I(e, n);
			return [[
				r - 4 * h,
				i - 4 * h,
				8 * h,
				8 * h
			]];
		})), ge = me.filter(({ label: e, box: t }) => {
			let n = he.some((e) => ue(e, t));
			return n && e.setAttribute("data-left-out", ""), !n;
		}), _e = (e, t) => {
			let n = t;
			for (; n < w && !A(e, n + 1) && k(e, n + 1)?.value === k(e, t)?.value;) n++;
			return n;
		}, ve = (e) => e === "above" ? "below" : "above", ye = (e, t, n) => {
			let [r, i] = I(e, t), a = J(o[e][t]).width * h, s = [
				r - a / 2,
				n === "above" ? i - 7 * h - g : i + 7 * h,
				a,
				g
			];
			return s[1] + g > f ? Infinity : [t - 1, t + 1].filter((t) => t >= 0 && t <= w && !A(e, t)).flatMap((n) => xe(e, t, n, 0)).filter((e) => ue(e, s)).length;
		}, xe = (e, t, n, r) => {
			let [i, a] = I(e, t), [o, s] = I(e, n), c = Math.max(1, Math.ceil(Math.hypot(o - i, s - a) / (3 * h)));
			return Array.from({ length: c + 1 }, (e, t) => {
				let n = t / c;
				return [
					i + (o - i) * n - r,
					a + (s - a) * n - r,
					2 * r,
					2 * r
				];
			});
		}, Se = (t, n) => {
			let r = k(t, n);
			if (!r || r.missing || b && n > 0 && !A(t, n - 1) && k(t, n - 1)?.value === r.value || C && !i[t].focus) return "none";
			if (v) return "middle";
			let a = r.value < 0 ? "below" : "above";
			if (!S || C || i.length > 2) return e || b || ye(t, n, a) <= ye(t, n, ve(a)) ? a : ve(a);
			let o = k(1 - t, n);
			return !o || o.missing ? a : r.value > o.value || r.value === o.value && t === 0 || e && r.value >= 0 && I(t, n)[1] + 7 * h + g > E ? "above" : "below";
		}, Ce = (e) => {
			let t = w;
			for (; t > 0 && A(e, t);) t--;
			return t;
		}, Te = b || v ? 10 * h : Math.max(10 * h, ...a.map((e) => J(o[e][w]).width * h / 2 + 6 * h)), Ee = t.numbersAtEnd ? Math.max(...a.map((e) => J(o[e][Ce(e)]).width * h)) + 11 * h : Te, De = () => {
			let e = (s[0] ? J(s[0]).height : 0) * h, n = 2 * h, r = a.flatMap((e) => {
				let t = s[e];
				if (!t) return [];
				let [n, r] = I(e, Ce(e));
				return [{
					name: t,
					x: n + Ee,
					y: r
				}];
			}), i = t.numbersAtEnd ? Ee - 7 * h : 0;
			return be(r, e).map((t) => [
				t.x - n - i,
				t.y - e / 2 - n,
				J(t.name).width * h + 2 * n + i,
				e + 2 * n
			]);
		}, Oe = (y || S && !C && i.length > 2 && !v) && !b, ke = /* @__PURE__ */ new Map();
		if (Oe) {
			let e = n.flatMap((e, t) => a.map((e) => ({
				s: e,
				i: t,
				value: k(e, t)?.value ?? 0
			}))).filter(({ s: e, i: t }) => Se(e, t) !== "none").sort((e, t) => e.i - t.i || t.value - e.value || e.s - t.s), t = (e) => e < 0 ? ["below", "above"] : ["above", "below"], r = fe(e.map(({ s: e, i: n, value: r }) => {
				let i = J(o[e][n]).width * h, [a, s] = I(e, n);
				return t(r).map((e) => [
					a - i / 2,
					e === "above" ? s - 7 * h - g : s + 7 * h,
					i,
					g
				]);
			}), [
				...a.flatMap((e) => n.flatMap((t, n) => {
					if (A(e, n)) return [];
					let [r, i] = I(e, n);
					return [[
						r - 4 * h,
						i - 4 * h,
						8 * h,
						8 * h
					]];
				})),
				...De(),
				...ge.map(({ box: e }) => e)
			], [
				0,
				0,
				c(w) + c(0),
				f
			]);
			e.forEach(({ s: e, i: n, value: i }, a) => ke.set(o[e][n], r[a] === null ? null : t(i)[r[a]]));
		}
		let Ae = (e, t) => {
			if (Oe) return ke.get(o[e][t]) === null;
			if (!v && !b) return !1;
			let n = J(o[e][t]).width * h;
			if (n > (b ? _e(e, t) - t + 1 : 1) * D - 4 * h || v && e > 0 && N(e, t) < P(e, t)) return !0;
			if (v && !b && t > 0 && t < w) {
				let r = (d(P(e, t)) + d(N(e, t))) / 2, i = [
					c(t) - n / 2,
					r - g / 2,
					n,
					g
				];
				if (a.some((e) => {
					let [n, r] = I(e, t);
					return !A(e, t) && ue([
						n - 4 * h,
						r - 4 * h,
						8 * h,
						8 * h
					], i);
				})) return !0;
			}
			return v && Math.abs(d(P(e, t)) - d(N(e, t))) < g * 1.2;
		};
		a.forEach((e) => {
			o[e].forEach((t, n) => {
				t.style.setProperty("--i", String(Q(b ? (B(n) + B(n + 1)) / 2 : B(n))));
				let r = ke.get(t) ?? Se(e, n);
				if (t.dataset.place = r === "above" ? "outside" : r, t.toggleAttribute("data-left-out", r !== "none" && Ae(e, n)), b && r !== "none" ? t.dataset.rowEnd = String(_e(e, n) + 1) : delete t.dataset.rowEnd, r === "none") return;
				let i = J(t).width * h / 2 + 4 * h, a = c(n);
				b ? a = (c(n) + c(_e(e, n))) / 2 : r === "middle" && n === 0 ? a += i : r === "middle" && n === w && (a -= i);
				let o = d(N(e, n)), s = {
					middle: (d(P(e, n)) - o) / 2,
					above: -7 * h,
					below: 7 * h
				};
				F(t, a, o + s[r], T, f);
			});
		});
		let je = (e) => {
			let r = n.flatMap((t, n) => t.pinned && !A(e, n) ? [n] : []), i = n.map((e, t) => t).filter((t) => !A(e, t)), a = (t) => k(e, t)?.value ?? 0, { keys: s } = t.pick;
			i.length && (s.includes("last") && r.push(i[i.length - 1]), s.includes("first") && r.push(i[0]), s.includes("highest") && r.push(i.reduce((e, t) => a(t) > a(e) ? t : e)), s.includes("lowest") && r.push(i.reduce((e, t) => a(t) < a(e) ? t : e)), s.includes("outliers") && r.push(...tt(i.map((e) => ({
				x: e,
				y: a(e)
			})))?.outside.map((e) => e.x) ?? []));
			let c = [];
			for (let t of r) {
				let n = o[e][t];
				c.includes(t) || n.dataset.place === "none" || c.every((t) => we([o[e][t], n], h, 1e3, f) === 1) && c.push(t);
			}
			return new Set(c);
		}, Me = (e) => we(o[e].filter((e) => e.dataset.place !== "none" && !e.hasAttribute("data-left-out")), h, T, f) === 1, Pe = /* @__PURE__ */ new Map();
		for (let e of a) {
			let n = t.pick.mode === "all" || t.pick.mode === "auto" && Me(e) ? null : je(e);
			Pe.set(e, n), n && o[e].forEach((e, t) => {
				e.dataset.place !== "none" && !n.has(t) && e.setAttribute("data-left-out", "");
			});
		}
		if (!v && !b && a.some((e) => Pe.get(e))) {
			let e = c(w) + c(0), r = 2 * h, i = (e) => n.flatMap((t, n) => n === w || A(e, n) || A(e, n + 1) ? [] : xe(e, n, n + 1, r)), s = a.flatMap(i), l = De(), u = a.flatMap((e) => [...Pe.get(e) ?? []].map((t) => ({
				s: e,
				i: t
			}))), d = ({ s: e, i: n }) => t.numbersAtEnd && n === Ce(e), p = u.filter((e) => !d(e)), m = ({ s: e, i: t }) => {
				let n = k(e, t)?.value ?? 0, r = t > 0 && !A(e, t - 1) ? k(e, t - 1)?.value : void 0, i = t < w && !A(e, t + 1) ? k(e, t + 1)?.value : void 0;
				return (r ?? i) !== void 0 && (r === void 0 || n <= r) && (i === void 0 || n <= i) ? [
					"below",
					"outside",
					"below far",
					"outside far",
					"after",
					"before"
				] : [
					"outside",
					"below",
					"outside far",
					"below far",
					"after",
					"before"
				];
			}, _ = ({ s: t, i: n }, r) => {
				let i = J(o[t][n]).width * h, a = g, [s, c] = I(t, n), l = Math.min(Math.max(s - i / 2, 0), e - i);
				return r === "outside" ? [
					l,
					c - 7 * h - a,
					i,
					a
				] : r === "below" ? [
					l,
					c + 7 * h,
					i,
					a
				] : r === "outside far" ? [
					l,
					c - 7 * h - 2 * a,
					i,
					a
				] : r === "below far" ? [
					l,
					c + 7 * h + a,
					i,
					a
				] : r === "after" ? [
					s + 7 * h,
					c - a / 2,
					i,
					a
				] : [
					s - 7 * h - i,
					c - a / 2,
					i,
					a
				];
			}, v = p.map(m), y = (t) => t[0] >= 0 && t[1] >= 0 && t[0] + t[2] <= e && t[1] + t[3] <= f - 2 * h, b = u.map(({ s: e, i: t }) => {
				let [n, r] = I(e, t);
				return [
					n - 6 * h,
					r - 6 * h,
					12 * h,
					12 * h
				];
			}), x = [], S = /* @__PURE__ */ new Set(), C = p.map((e, t) => {
				let n = v[t].map((t) => _(e, t)), r = (e) => y(e) && ![
					...x,
					...l,
					...b
				].some((t) => ue(e, t)), o = a.filter((t) => t !== e.s).flatMap(i), c = (n) => !v[t][n].endsWith("far") || !o.some((r) => ue(_(e, v[t][n].split(" ")[0]), r)), u = n.findIndex((e, t) => r(e) && c(t) && !s.some((t) => ue(e, t)));
				return u < 0 && (u = n.findIndex((e, t) => r(e) && c(t)), u >= 0 && S.add(t)), u >= 0 && x.push(n[u]), u < 0 ? null : u;
			});
			p.forEach((e, t) => {
				let n = o[e.s][e.i];
				n.toggleAttribute("data-cut", S.has(t));
				let r = C[t];
				if (n.toggleAttribute("data-left-out", r === null), r === null) return;
				let i = v[t][r], [a, s, c, l] = _(e, i), u = i.split(" ")[0];
				n.dataset.place = u, F(n, u === "after" ? a : u === "before" ? a + c : a + c / 2, u === "outside" ? s + l : u === "below" ? s : s + l / 2, T, f);
			});
		}
		b || pe((e, t) => {
			let n = Pe.get(e);
			return n ? n.has(t) : D >= 10 * h;
		}), t.pointOf = (e) => {
			let t = a.filter((t) => !A(t, e)).map((t) => I(t, e));
			return t.length ? t.reduce((e, t) => t[1] < e[1] ? t : e) : null;
		};
		let Fe = (y ? [] : s).map((e, t) => {
			let n = Ce(t), [r, i] = I(t, n);
			return {
				name: e,
				s: t,
				x: (b ? r + D / 2 : r) + Ee,
				y: v ? (i + d(P(t, n))) / 2 : i
			};
		}), Ie = (s[0] ? J(s[0]).height : 0) * h;
		for (let e of be(Fe, Ie)) {
			if (F(e.name, e.x, e.y, 1e3, f), !t.numbersAtEnd) continue;
			let n = o[e.s][Ce(e.s)];
			n.dataset.place = "before", n.removeAttribute("data-left-out"), n.removeAttribute("data-cut"), F(n, e.x - 4 * h, e.y, T, f);
		}
		let Le = n.some((e) => e.cells.some((e) => !e.missing && e.value < 0)), Re = !e && !v && i.length === 2 && !C && !Le ? f - 2 * h : E;
		y || _.appendChild(M("line", {
			class: r,
			x1: 0,
			x2: c(w) + c(0),
			y1: Re,
			y2: Re
		}));
	}
}), it = rt(!1), at = rt(!0), ot = /* @__PURE__ */ new Set(), st = (t, n) => {
	if (Math.abs(t - n) <= Math.abs(n) / 100) return;
	let r = `[${e}] A total reads ${t}, but the steps before it add up to ${Number(n.toFixed(6))}. The chart shows your number.`;
	ot.has(r) || (ot.add(r), console.warn(r));
}, ct = {
	segments: (e) => {
		let t = 0, n = !1;
		return e.map((e) => {
			if (e.isTotal) return n && st(e.value, t), n = !1, t = e.value, {
				...e,
				from: 0,
				to: e.value,
				kind: "total"
			};
			let r = t;
			return t += e.value, n = !0, {
				...e,
				from: r,
				to: t,
				kind: e.value >= 0 ? "up" : "down"
			};
		});
	},
	breakable: !0,
	headroom: ({ labelHeight: e, badgeHeight: t, hasAnnotations: n, unit: r }) => e + 6 * r + (n ? t * 1.6 : 0),
	draw({ segments: e, cx: t, y: i, barWidth: a, height: o, unit: s, svg: c, values: l, breakAt: u, insideAlign: d }) {
		let f = i(0), p = ge(l, a, s), m = d ?? "center", h = e.map((t, n) => {
			let r = i(Math.max(t.from, t.to)), a = Math.abs(i(t.from) - i(t.to)), o = u !== null && Math.min(t.from, t.to) < u && Math.max(t.from, t.to) > u, c = t.kind === "total" && n > 0 && n === e.length - 1;
			return {
				top: r,
				length: a,
				down: t.kind === "down" || t.kind === "total" && (c ? t.to >= 0 : t.to < 0),
				inside: !o && !p && _e(l[n], a, s)
			};
		}), g = l[0] ? J(l[0]).height * s * .56 : 0, _ = Infinity;
		for (let [e, t] of h.entries()) t.inside && (_ = Math.min(_, (a - J(l[e]).width * s) / 2));
		let v = e.length, y = (e, t, n = !1) => `--start:${(e / v).toFixed(4)}; --span:${(t / v).toFixed(4)}; --ease:${n ? D : "linear"};`;
		e.forEach((n, r) => {
			let o = e[r + 1];
			if (!o) return;
			let s = i(n.to), l = t(r) + a / 2, u = t(r + 1) - a / 2;
			c.appendChild(M("line", {
				class: "tablechart-connector",
				x1: l,
				x2: u,
				y1: s,
				y2: s,
				"data-row": r + 2,
				style: `${k("--i", o.slot)}; ${y(r + 1, 1 / 3)}`
			}));
		}), e.forEach((r, i) => {
			let { top: u, length: d, down: f, inside: p } = h[i];
			c.appendChild(M("rect", {
				class: N(n, r),
				"data-kind": r.kind,
				"data-row": i + 1,
				"data-grow": f ? "down" : "up",
				x: t(i) - a / 2,
				y: u,
				width: a,
				height: Math.max(d, 1),
				style: `${k("--i", r.slot)}; ${y(i, 1, i === e.length - 1)}`
			}));
			let b = l[i];
			b.style.setProperty("--start", (i / v).toFixed(4)), b.style.setProperty("--span", (1 / v).toFixed(4));
			let x = Math.min(_, (d - g) / 2), S = u + x + g / 2, C = u + d - x - g / 2, w = m === "center" ? u + d / 2 : m === "end" === f ? C : S;
			b.dataset.place = p ? "inside" : "outside", b.dataset.kind = r.kind;
			let E = p ? w : r.kind === "down" ? u + d + J(b).height * s + 3 * s : u - 3 * s;
			F(b, t(i), E, T, o);
		}), c.appendChild(M("line", {
			class: r,
			x1: 0,
			x2: T,
			y1: f,
			y2: f
		}));
	}
}, lt = {
	enabled: !1,
	log(...e) {
		lt.enabled && console.log("[tablechart]", ...e);
	},
	timed(t, n, r) {
		if (!lt.enabled) return r();
		let i = performance.now(), a = r(), o = performance.now() - i, s = n.querySelectorAll("tbody tr").length;
		return o > 50 ? console.warn(`[${e}] ${t} took ${o.toFixed(1)} ms for ${s} rows, more than 50 ms.`, n) : lt.log(`${t} took ${o.toFixed(1)} ms for ${s} rows.`, n), a;
	}
}, ut = (e) => {
	let t = (e?.textContent || "").trim(), n = t.match(/^(.*?)(-?\d+(?:[.,]\d+)?)(.*)$/);
	return {
		raw: t,
		number: n?.[2] ?? "",
		prefix: n?.[1] ?? "",
		suffix: n?.[3] ?? "",
		missing: !n,
		value: n ? Number.parseFloat(n[2].replace(",", ".")) : 0
	};
}, dt = (e) => Array.from(e.querySelector("thead tr:last-child")?.children ?? []).slice(1).flatMap((e, t) => e.hasAttribute("data-note") ? [t] : []), ft = (e, t) => {
	let n = dt(e), r = e.querySelectorAll("tbody tr")[t]?.querySelectorAll("td") ?? [];
	return n.map((e) => r[e]).find((e) => e?.textContent?.trim()) ?? null;
}, pt = (e, t = "data-i18n") => {
	let n = dt(e);
	return Array.from(e.querySelectorAll("tbody tr")).map((e, r) => {
		let i = e.querySelector("th"), a = Array.from(e.querySelectorAll("td")), o = a.filter((e, t) => !n.includes(t)).map(ut);
		o.length || o.push(ut(null));
		let s = n.map((e) => a[e]).find((e) => e?.textContent?.trim());
		return {
			...o[0],
			label: (i?.textContent || "").trim(),
			note: s?.textContent?.trim() ?? null,
			noteKey: t && s?.getAttribute(t) || null,
			short: i?.getAttribute("data-short") || null,
			pinned: e.getAttribute("data-value") === "show",
			key: t && i?.getAttribute(t) || null,
			cells: o,
			classes: Array.from(e.classList),
			isTotal: e.getAttribute("data-kind") === "total",
			slot: r
		};
	});
}, mt = (e) => Array.from(e.querySelector("thead tr:last-child")?.children ?? []).slice(1).filter((e) => !e.hasAttribute("data-note")), ht = (e) => e === "dashed" || e === "dotted" || e === "dash-dot" ? e : null, gt = (e, t, n = "data-i18n") => {
	let r = mt(e), i = Math.max(1, G(t.map((e) => e.cells.length)));
	return Array.from({ length: i }, (e, t) => {
		let i = r[t];
		return {
			name: (i?.textContent || "").trim(),
			key: n && i?.getAttribute(n) || null,
			focus: i?.getAttribute("data-kind") === "focus",
			marker: i?.getAttribute("data-marker") ?? null,
			line: ht(i?.getAttribute("data-line")),
			group: !!i?.hasAttribute("data-group"),
			chart: i?.getAttribute("data-chart") === "line" ? "line" : null
		};
	});
}, _t = (t, n) => {
	if (!n) return;
	let r = /* @__PURE__ */ new Map();
	for (let i of t) {
		let t = i.getAttribute("data-chart-keys") || null;
		if (!t) continue;
		if (r.has(t)) {
			let n = r.get(t) + 1;
			r.set(t, n), console.warn(`[${e}] Two charts have data-chart-keys="${t}", so this one uses "${t}-${n}" to keep their translations apart.`), t = `${t}-${n}`;
		} else r.set(t, 1);
		i.querySelectorAll("tbody th").forEach((e, r) => {
			e.getAttribute(n) || e.setAttribute(n, `${t}-row${r + 1}`);
		});
		let a = mt(i);
		a.length > 1 && a.forEach((e, r) => {
			e.getAttribute(n) || e.setAttribute(n, `${t}-col${r + 1}`);
		}), a.forEach((e, r) => {
			if (!e.hasAttribute("data-group")) return;
			let a = [];
			i.querySelectorAll(`tbody tr > td:nth-of-type(${r + 1})`).forEach((e) => {
				let r = (e.textContent || "").trim();
				a.includes(r) || a.push(r), e.getAttribute(n) || e.setAttribute(n, `${t}-group${a.indexOf(r) + 1}`);
			});
		});
		let o = dt(i);
		i.querySelectorAll("tbody tr").forEach((e, r) => {
			let i = e.querySelectorAll("td");
			for (let e of o) {
				let a = i[e];
				a?.textContent?.trim() && !a.getAttribute(n) && a.setAttribute(n, `${t}-note${r + 1}`);
			}
		}), lt?.log?.(`Keys for "${t}" written onto ${i.querySelectorAll("tbody th").length} rows`);
	}
}, vt = (e) => Number(e.toPrecision(12)), yt = (e, t) => {
	let n = e / Math.max(1, t) || 1, r = 10 ** Math.floor(Math.log10(n)), i = n / r;
	return vt((i < 1.42 ? 1 : i < 3.17 ? 2 : i < 7.08 ? 5 : 10) * r);
}, bt = (e, t, n) => {
	let r = [];
	for (let i = Math.ceil(e / n - 1e-9); i * n <= t + n * 1e-9; i++) r.push(vt(i * n));
	return r;
}, xt = (e, t = e) => {
	do {
		let t = Math.round(e / 10 ** Math.floor(Math.log10(e) + 1e-9));
		e = vt(e * (t === 2 ? 2.5 : 2));
	} while (Math.abs(e / t - Math.round(e / t)) > 1e-9);
	return e;
}, St = (e) => {
	let t = (e ?? "").trim().split(/\s+/).map(Number.parseFloat);
	return t.length > 1 && t.every(Number.isFinite) ? t.sort((e, t) => e - t) : null;
}, Ct = (e, t, n) => {
	if (n && n.length > 2) return {
		min: n[0],
		max: n[n.length - 1],
		step: 0,
		ticks: n
	};
	let r = n?.[0] ?? -G(e.map((e) => -e)), i = n?.[1] ?? G(e);
	if (!n) {
		let e = (i - r || Math.abs(i) || 1) * .05;
		r -= e, i += e;
	}
	let a = yt(i - r, t);
	return {
		min: r,
		max: i,
		step: a,
		ticks: bt(r, i, a)
	};
}, wt = (e, t) => {
	let { step: n, ticks: r } = e;
	for (; n && r.length > 2 && !t(r);) n = xt(n, e.step), r = bt(e.min, e.max, n);
	return {
		...e,
		step: n,
		ticks: r
	};
}, Tt = null, Et = (e) => {
	if (Tt ??= document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }), !Tt) return [
		0,
		0,
		0,
		1
	];
	Tt.clearRect(0, 0, 1, 1), Tt.fillStyle = e, Tt.fillRect(0, 0, 1, 1);
	let [t, n, r, i] = Tt.getImageData(0, 0, 1, 1).data;
	return [
		t,
		n,
		r,
		i / 255
	];
}, Dt = ([e, t, n]) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * r(e) + .7152 * r(t) + .0722 * r(n);
}, Ot = (e) => getComputedStyle(e).getPropertyValue("--tablechart-contrast-wcag").trim() === "3" ? 3 : 2, kt = ([e, t, n]) => {
	let r = .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
	return r < .022 ? r + (.022 - r) ** 1.414 : r;
}, At = (e, t) => {
	let n = kt(e), r = kt(t);
	if (Math.abs(r - n) < 5e-4) return 0;
	let i = r > n ? (r ** .56 - n ** .57) * 1.14 : (r ** .65 - n ** .62) * 1.14;
	return Math.abs(i) < .1 ? 0 : (Math.abs(i) - .027) * 100;
}, jt = (e, t, n) => e === 3 ? At(t, n) : Mt(t, n), Mt = (e, t) => {
	let [n, r] = [Dt(e), Dt(t)].sort((e, t) => t - e);
	return (n + .05) / (r + .05);
}, Nt = (e, t) => {
	let n = document.createElement("span");
	n.style.color = t, e.append(n);
	let r = Et(getComputedStyle(n).color);
	return n.remove(), r;
}, Pt = (e) => {
	let t = [], n = null;
	for (let r = e; r && !n; r = r.parentElement) {
		let { background: e, backgroundColor: i } = r.dataset, a = Et(i || (e && CSS.supports("color", e) ? e : "") || getComputedStyle(r).backgroundColor);
		a[3] >= 1 ? n = a : a[3] > 0 && t.push(a);
	}
	n ??= Nt(e, "Canvas");
	for (let [e, r, i, a] of t.reverse()) n = [
		e,
		r,
		i
	].map((e, t) => e * a + n[t] * (1 - a));
	let r = `rgb(${n.slice(0, 3).map(Math.round).join(" ")})`;
	return e.style.getPropertyValue("--_surface") !== r && (e.style.setProperty("--_surface", r), !0);
}, Ft = (e) => Nt(e, "var(--tablechart-surface, var(--_surface, Canvas))"), It = (e, t) => e.querySelector(`:is(.tablechart-bar, .tablechart-piece)[data-row="${t.dataset.row}"]${t.dataset.series ? `[data-series="${t.dataset.series}"]` : ""}`), Lt = [
	255,
	255,
	255
], Rt = [
	0,
	0,
	0
], zt = (e, t, n) => {
	let r = jt(n, Lt, e), i = jt(n, Rt, e);
	return r >= t ? Lt : i >= t ? Rt : n === 2 && r >= 4.5 || r > i ? Lt : Rt;
}, Bt = (e) => {
	let t = e.querySelectorAll(".tablechart-value[data-place='inside']");
	if (!t.length) return;
	let n = Ft(e).slice(0, 3), r = Dt(n) > .179, i = (t, n) => {
		let [r, i, a, o] = Nt(e, `var(${t}, transparent)`);
		return o > 0 ? [
			r,
			i,
			a
		] : n;
	}, a = Ot(e), o = Number.parseFloat(getComputedStyle(e).getPropertyValue("--tablechart-value-contrast")) || (a === 3 ? 60 : 5), s = Et(getComputedStyle(e).color).slice(0, 3), c = i("--tablechart-value-on-dark", r ? n : s), l = i("--tablechart-value-on-light", r ? s : n);
	for (let n of t) {
		let t = It(e, n);
		if (!t || n.hasAttribute("data-left-out")) continue;
		let r = Et(getComputedStyle(t).fill), i = jt(a, c, r) > jt(a, l, r) ? c : l, s = jt(a, i, r) >= o ? i : zt(r, o, a);
		n.style.setProperty("--_ink", `rgb(${s.join(" ")})`);
	}
}, Vt = (e) => {
	let t = e.querySelectorAll(".tablechart-name:not([data-place='legend'])");
	if (!t.length) return;
	let n = Ot(e), r = n === 3 ? 60 : 4.5, i = Ft(e).slice(0, 3), a = Et(getComputedStyle(e).color).slice(0, 3);
	for (let o of t) {
		let t = e.querySelector(`.tablechart-series[data-series="${o.dataset.series}"]:not([data-muted])`);
		if (o.style.removeProperty("--_ink"), !t) continue;
		let s = Et(getComputedStyle(t).stroke).slice(0, 3);
		for (let e = 0; e <= 20; e++) {
			let t = s.map((t, n) => Math.round(t + (a[n] - t) * e / 20));
			if (!(jt(n, t, i) < r && e < 20)) {
				e && o.style.setProperty("--_ink", `rgb(${t.join(" ")})`);
				break;
			}
		}
	}
}, Ht = [
	"axis-break",
	"trend",
	"bracket"
], Ut = (e, t = !1) => {
	let n = e.hasAttribute("data-fragment"), r = Array.from(e.querySelectorAll("tbody tr")), i = Array.from(e.querySelector("thead tr:last-child")?.children ?? []).slice(1), a = Array.from(e.querySelectorAll("[data-annotation]")).filter((e) => Ht.includes(e.getAttribute("data-annotation") ?? "")), o = (e) => e.hasAttribute("data-fragment"), s = r.map((e) => Array.from(e.querySelectorAll(":scope > td")));
	if (!n && !r.some(o) && !i.some(o) && !s.flat().some(o) && !a.some(o) || t && !n) return null;
	let c = [], l = /* @__PURE__ */ new Map(), u = [], d = (e) => {
		let t = e === null ? void 0 : l.get(e);
		return t === void 0 && (t = c.length, c.push(e), u.push(0), e !== null && l.set(e, t)), t;
	}, f = 0, p = e.getAttribute("data-chart") === "donut", m = (e) => p && e.getAttribute("data-kind") === "total", h = t ? d(e.getAttribute("data-fragment-index")) : -1, g = r.map((e) => {
		if (m(e)) return {
			step: null,
			slot: 0
		};
		if (t) return {
			step: h,
			slot: u[h]++
		};
		if (!n && !o(e)) return {
			step: null,
			slot: f++
		};
		let r = d(e.getAttribute("data-fragment-index"));
		return {
			step: r,
			slot: u[r]++
		};
	}), _ = Math.max(-1, ...g.map((e) => e.step ?? -1));
	if (_ >= 0) for (let [e, t] of r.entries()) m(t) && (g[e] = {
		step: _,
		slot: u[_]++
	});
	let v = i.map((e) => ({ step: o(e) ? d(e.getAttribute("data-fragment-index")) : null })), y = s.map((e) => e.map(() => ({
		step: null,
		slot: 0
	}))), b = Math.max(0, ...s.map((e) => e.length));
	for (let e = 0; e < b; e++) for (let [t, n] of s.entries()) {
		let r = n[e];
		if (!r || !o(r)) continue;
		let i = d(r.getAttribute("data-fragment-index"));
		y[t][e] = {
			step: i,
			slot: u[i]++
		};
	}
	return {
		rows: g,
		series: v,
		cells: y,
		notes: a.map((e) => {
			let t = (t, n) => {
				let r = Number.parseInt(e.getAttribute(t) ?? "", 10);
				return Number.isFinite(r) ? r - 1 : n;
			}, [n, r] = e.getAttribute("data-annotation") === "bracket" ? [t("data-from", 0), t("data-to", g.length - 1)] : [0, g.length - 1], i = null;
			for (let e = Math.min(n, r); e <= Math.max(n, r); e++) for (let t of [g[e]?.step ?? null, ...(y[e] ?? []).map((e) => e.step)]) t !== null && (i === null || t > i) && (i = t);
			let a = v[t("data-series", 0)]?.step ?? null;
			a !== null && (i === null || a > i) && (i = a), o(e) && (i = d(e.getAttribute("data-fragment-index")));
			let s = i === null ? g.length : g.filter((e) => e.step === i).length;
			return {
				step: i,
				after: s
			};
		}),
		count: c.length,
		indexes: c
	};
}, Wt = (e) => {
	let t = e.plan;
	if (!t) return;
	let n = (t) => t === null || e.step - t >= 1;
	for (let r of e.figure.querySelectorAll("[data-from]")) {
		let e = Number(r.dataset.from) - 1, i = Number(r.dataset.to) - 1, a = r.closest("[data-series]")?.dataset.series, o = a ? Number(a) - 1 : 0, s = t.series[o], c = (e) => t.cells[e]?.[o]?.step ?? t.rows[e]?.step ?? null, l = e - 1;
		if (s && s.step !== null) l = n(s.step) ? i : e - 1;
		else for (; l < i && n(c(l + 1));) l++;
		let u = r.hasAttribute("data-flat") ? (l - e + 1) / (i - e + 1) : i > e ? Math.max(0, l - e) / (i - e) : 0;
		r.style.setProperty("--reveal", String(u));
	}
}, Gt = (e) => {
	let t = e.plan;
	if (!t) return;
	let r = t.rows.length - 1, i = (e) => t.series.map((n, r) => t.cells[e]?.[r]?.step ?? n.step ?? t.rows[e]?.step ?? null), a = (e) => {
		let t = i(e);
		return t.some((e) => e === null) ? null : Math.min(...t);
	}, o = new Set(e.totals), s = !!e.type.axes, l = (e, t, n, r) => {
		s && n === "--i" || e.style.setProperty(n, String(r)), e.style.removeProperty("--d"), t === null ? e.style.removeProperty("--step") : e.style.setProperty("--step", String(t));
	};
	for (let n of e.figure.querySelectorAll("[data-row], [data-series], [data-note]")) {
		if (n.closest("table, .tablechart-controls") || n.hasAttribute("data-from")) continue;
		let e = Number(n.dataset.note);
		if (e > 0) {
			let r = t.notes[e - 1];
			r && l(n, r.step, "--after", r.after);
			continue;
		}
		let s = n.dataset.row ? Number(n.dataset.row) - 1 : r;
		if (n.classList.contains("tablechart-connector")) {
			let e = t.rows[s - 1], r = t.rows[s];
			if (e && r) {
				let t = (e.step ?? -1) > (r.step ?? -1);
				l(n, t ? e.step : r.step, "--i", t ? e.slot + 1 : r.slot);
			}
			continue;
		}
		if (o.has(n)) {
			let e = i(s).filter((e) => e !== null);
			l(n, e.length ? Math.max(...e) : null, "--i", t.rows[s]?.slot ?? 0);
			continue;
		}
		if (n.hasAttribute("data-stack")) {
			l(n, a(s), "--i", t.rows[s]?.slot ?? 0);
			continue;
		}
		let c = n.dataset.series ? Number(n.dataset.series) - 1 : 0, u = n.dataset.series ? t.series[c] : void 0;
		if (n.classList.contains("tablechart-piece")) {
			let e = i(s)[c] ?? null, r = t.cells[s]?.[c];
			l(n, e === a(s) ? null : e, "--i", r && r.step !== null ? r.slot : s);
			continue;
		}
		if (n.dataset.place === "legend") {
			let e = Math.min(...t.cells.map((e) => e[c]?.step ?? Infinity));
			l(n, u?.step ?? (Number.isFinite(e) ? e : null), "--i", 0);
			continue;
		}
		let d = t.cells[s]?.[c];
		d && d.step !== null ? l(n, d.step, "--i", d.slot) : u && u.step !== null ? l(n, u.step, "--i", s) : t.rows[s] && l(n, t.rows[s].step, "--i", t.rows[s].slot);
	}
	let u = e.figure.querySelector(`.${h}`);
	if (u) {
		let e = [...t.rows, ...t.cells.flat()].map((e) => e.step ?? -1), n = Math.max(-1, ...e);
		n < 0 ? l(u, null, "--i", 0) : l(u, n, "--i", e.filter((e) => e === n).length);
	}
	let d = [...t.rows, ...t.cells.flat()].map((e) => e.slot + 1), f = t.series.some((e) => e.step !== null) ? t.rows.length : 1;
	s || e.plot.style.setProperty("--count", String(Math.max(f, ...d)));
	let p = e.figure.querySelectorAll(`.${n}`), m = p[p.length - 1];
	if (e.figure.dataset.chart === "waterfall" && m?.dataset.kind === "total" && p.length > 1) {
		let e = Number(m.dataset.row) - 1;
		(t.rows[e - 1]?.step ?? -1) > (t.rows[e]?.step ?? -1) && (m.dataset.grow = m.dataset.grow === "down" ? "up" : "down");
	}
	let g = Array.from(e.figure.querySelectorAll(`.${c}`));
	if (g.length) {
		let t = (e) => e.style.getPropertyValue("--step") || "none", n = (e) => Number(e.style.getPropertyValue("--share") || 0), r = g.length, i = Math.max(0, g.findIndex((e, n) => t(e) !== t(g[(n - 1 + r) % r]))), a = [];
		for (let e = 0; e < r; e++) {
			let n = g[(i + e) % r], o = a[a.length - 1];
			o && t(o[0]) === t(n) ? o.push(n) : a.push([n]);
		}
		let o = /* @__PURE__ */ new Map();
		for (let e of a) {
			let t = e.reduce((e, t) => e + n(t), 0), r = 0;
			for (let i of e) o.set(i.dataset.row ?? "", O(r, n(i), t)), r += n(i);
		}
		for (let t of e.figure.querySelectorAll("[data-row]")) {
			let e = o.get(t.dataset.row ?? "");
			e && t.style.getPropertyValue("--start") && (t.style.setProperty("--start", e.start.toFixed(4)), t.style.setProperty("--span", e.span.toFixed(4)), t.classList.contains("tablechart-slice") && t.style.setProperty("--ease", e.easing));
		}
	}
	Wt(e);
}, Kt = (e, t, n = !1) => {
	let r = e.plan;
	if (!r) return;
	let i = Math.min(Math.max(Math.round(t), 0), r.count), a = i !== e.step;
	e.step = i, e.figure.style.setProperty("--_step", String(i)), Wt(e);
	let [o, s] = e.controls?.querySelectorAll("button") ?? [];
	o && (o.disabled = i === 0), s && (s.disabled = i === r.count), a && !n && e.figure.dispatchEvent(new CustomEvent("tablechart:step", {
		bubbles: !0,
		detail: {
			step: i,
			steps: r.count
		}
	}));
}, qt = (e, t, n) => {
	let r = document.createElement("div");
	r.className = "tablechart-controls";
	let i = (r) => {
		let i = document.createElement("button");
		i.type = "button", i.className = `tablechart-${r}`, i.dataset.go = r;
		let a = document.createElement("span");
		a.className = "tablechart-control-icon", a.setAttribute("aria-hidden", "true");
		let o = M("svg", {
			viewBox: "0 0 16 16",
			focusable: "false"
		});
		o.appendChild(M("path", { d: r === "next" ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5" })), a.appendChild(o);
		let s = document.createElement("span");
		s.className = "tablechart-control-label", s.textContent = e[r];
		let c = t[r];
		c && n && s.setAttribute(n, c);
		let l = document.createElement("span");
		return l.className = _, l.textContent = e.hint, t.hint && n && l.setAttribute(n, t.hint), i.append(...r === "next" ? [
			s,
			l,
			a
		] : [
			a,
			s,
			l
		]), i;
	};
	return r.append(i("previous"), i("next")), r;
}, Jt = (e, t, n, r = {
	x: 0,
	y: 0,
	scale: 1
}, i = 2, a = 8, o = 12) => {
	let s = e.getBoundingClientRect(), c = s.width, l = s.height, u = Number.parseFloat(getComputedStyle(e).borderLeftWidth) || 0, d = t.getBoundingClientRect().height / 2 + (i - u) * r.scale, f = o * r.scale, { clientWidth: p, clientHeight: m } = document.documentElement, h = n.top - a, g = m - n.bottom - a, _ = l + d <= h ? !0 : l + d <= g ? !1 : h >= g, v = _ ? n.top - d - l : n.bottom + d, y = n.left + n.width / 2, b = Math.max(a, Math.min(y - c / 2, p - c - a));
	e.style.left = `${(b - r.x) / r.scale}px`, e.style.top = `${(Math.max(a, Math.min(v, m - l - a)) - r.y) / r.scale}px`, e.dataset.side = _ ? "top" : "bottom", t.style.left = `${Math.max(f, Math.min(y - b, c - f)) / r.scale - u}px`;
}, Yt = "tablechart-tooltip", Xt = [
	"--tablechart-surface",
	"--_surface",
	"--tablechart-tooltip-surface",
	"--tablechart-tooltip-color",
	"--tablechart-tooltip-border",
	"--tablechart-tooltip-radius",
	"--tablechart-tooltip-padding",
	"--tablechart-tooltip-shadow"
], $ = null, Zt, Qt, $t = null, en = null, tn = 0, nn = () => {
	clearTimeout(tn), $ && $t && ($.hidden = !0, $t = null, en = null);
}, rn = !1, an = !0, on = NaN, sn = NaN, cn = !1, ln = () => {
	if (cn) return;
	cn = !0, document.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (an = e.screenX !== on || e.screenY !== sn, on = e.screenX, sn = e.screenY, an && (rn = !1));
	}, {
		capture: !0,
		passive: !0
	});
	let e = () => {
		rn = !0, nn();
	};
	document.addEventListener("keydown", e, !0), window.addEventListener("scroll", e, {
		capture: !0,
		passive: !0
	});
}, un = (e, t) => t / Number.parseFloat(getComputedStyle(e).width) || 1, dn = (e) => {
	let t = e.tooltipparent;
	return (typeof t == "string" ? document.querySelector(t) : t) ?? document.body;
}, fn = () => {
	clearTimeout(tn), tn = window.setTimeout(nn, 120);
}, pn = () => {
	let e = document.createElement("div");
	return e.className = Yt, e.setAttribute("aria-hidden", "true"), e.hidden = !0, Zt = document.createElement("div"), Qt = document.createElement("div"), Qt.className = `${Yt}-arrow`, e.append(Zt, Qt), document.body.append(e), e.addEventListener("pointerenter", () => clearTimeout(tn)), e.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && fn()), document.addEventListener("pointerdown", (t) => {
		let n = t.target;
		$t && !$t.plot.contains(n) && !e.contains(n) && nn();
	}), window.addEventListener("resize", nn), e;
}, mn = (e, t) => {
	let n = t ? t.style.getPropertyValue("--step") : "x";
	return n === "" || Number(n) < e.step;
}, hn = (e, t) => {
	let n = e.svg.querySelector(`[data-series="${t + 1}"]:not(.tablechart-hole, .tablechart-area:not([data-stacked]))`);
	if (!n) return;
	let r = getComputedStyle(n);
	return r.fill && r.fill !== "none" ? r.fill : r.stroke;
}, gn = (e, t, n) => {
	let r = e.series.length > 1, i = [];
	for (let [n, a] of e.seriesValues.entries()) {
		if (!mn(e, a[t])) continue;
		let o = r ? e.figure.querySelector(`.tablechart-name[data-series="${n + 1}"]`) : null;
		i.push({
			name: r ? o?.textContent ?? e.series[n].name : "",
			value: a[t].textContent ?? "",
			colour: r ? hn(e, n) : void 0,
			sample: o ? {
				marker: o.dataset.marker ?? null,
				open: o.hasAttribute("data-open"),
				line: o.dataset.line ?? null,
				point: getComputedStyle(o).getPropertyValue("--tablechart-point-color").trim(),
				box: o.dataset.swatch === "box"
			} : void 0
		});
	}
	let a = e.totals[t];
	return i.length > 1 && mn(e, a) && i.push({
		name: n.totallabel,
		value: a.textContent ?? ""
	}), i;
}, _n = (e, t) => {
	if (e.type.centre && e.values[t]) return e.values[t].getBoundingClientRect();
	let n = e.pointOf?.(t);
	if (n) {
		let t = e.svg.getBoundingClientRect(), r = t.width / T, i = 4 * r * (T / e.plot.clientWidth);
		return new DOMRect(t.left + n[0] * r - i, t.top + n[1] * r - i, 2 * i, 2 * i);
	}
	let r = e.svg.querySelectorAll(`[data-row="${t + 1}"]:not(.tablechart-connector, .tablechart-leader)`), i = null;
	for (let e of r) {
		let t = e.getBoundingClientRect();
		(t.width || t.height) && (i = i ? new DOMRect(Math.min(i.left, t.left), Math.min(i.top, t.top), Math.max(i.right, t.right) - Math.min(i.left, t.left), Math.max(i.bottom, t.bottom) - Math.min(i.top, t.top)) : t);
	}
	if (i) return i;
	let a = e.plot.getBoundingClientRect(), [o, s, c, l] = e.rowBox?.(t) ?? [
		0,
		0,
		100,
		100
	];
	return new DOMRect(a.left + a.width * o / 100, a.top + a.height * s / 100, a.width * c / 100, a.height * l / 100);
}, vn = (e, t, n) => {
	if (clearTimeout(tn), $t === e && en === t) return;
	let r = (e.type.tooltip ?? gn)(e, t, n);
	if (!r.length) return nn();
	$t && $t !== e && nn(), $ ??= pn();
	let i = (e, t, n, r = !1, i) => {
		let a = document.createElement("div");
		if (a.className = `${Yt}-line`, n) {
			let e = document.createElement("span");
			e.className = `${Yt}-key`, e.style.backgroundColor = n, i?.box ? e.dataset.sample = "box" : i && (e.dataset.sample = "line", i.marker && (e.dataset.marker = i.marker), i.line && (e.dataset.line = i.line), i.point && e.style.setProperty("--tablechart-point-color", i.point), e.toggleAttribute("data-open", i.open)), a.append(e);
		}
		let o = document.createElement("span");
		if (o.className = `${Yt}-${r ? "title" : "name"}`, o.textContent = e, a.append(o), t) {
			e && o.append(":");
			let n = document.createElement("span");
			n.className = `${Yt}-value`, n.textContent = t, a.append(n);
		}
		return a;
	}, a = (e.figure.querySelectorAll("tbody tr")[t]?.querySelector("th"))?.textContent?.trim() || e.categories[t]?.textContent || e.rows[t].label, o = r.length === 1 && !r[0].name, s = r.every((e) => e.name && !e.value), c = ft(e.figure, t)?.textContent?.trim(), l = c ? [Object.assign(document.createElement("div"), {
		className: `${Yt}-note`,
		textContent: c
	})] : [];
	Zt.replaceChildren(...s ? [] : [i(a, o ? r[0].value : "", void 0, !0)], ...o ? [] : r.map(({ name: e, value: t, colour: n, sample: r }) => i(e, t, n, !1, r)), ...l);
	let u = getComputedStyle(e.figure);
	for (let e of Xt) {
		let t = u.getPropertyValue(e).trim();
		t ? $.style.setProperty(e, t) : $.style.removeProperty(e);
	}
	$.style.setProperty("--_color", u.color), $.style.colorScheme = u.colorScheme, $.style.fontFamily = u.fontFamily;
	let d = dn(n);
	$.parentElement !== d && d.append($), $t = e, en = t, $.hidden = !1, $.style.left = "0px", $.style.top = "0px";
	let f = $.getBoundingClientRect(), p = {
		x: f.left,
		y: f.top,
		scale: un($, f.width)
	}, m = un(e.plot, e.plot.getBoundingClientRect().width);
	$.style.fontSize = `${Number.parseFloat(u.fontSize) * m / p.scale}px`, Jt($, Qt, _n(e, t), p);
}, yn = (e, t, n = !1) => {
	let { plot: r } = e;
	r.setAttribute("data-hover", ""), ln();
	let i = (t) => {
		if (e.rowAt) {
			let n = r.getBoundingClientRect(), i = un(r, n.width);
			return e.rowAt((t.clientX - n.left) / i, (t.clientY - n.top) / i);
		}
		let n = t.target.closest?.("[data-row]")?.getAttribute("data-row");
		return n ? Number(n) - 1 : null;
	}, a = /* @__PURE__ */ new Set(), o = (e) => {
		for (let t of a) if (!t.isConnected) a.delete(t);
		else if (t.getAttribute("data-row") === String(e + 1)) return !0;
		return !1;
	}, s = null, c = (a) => {
		if (a.type === "pointerdown") rn = !1;
		else if (a.pointerType === "mouse" && (!an || rn)) return;
		if (!r.classList.contains("is-placed") || !e.figure.classList.contains("is-shown")) return;
		if (n && !e.figure.hasAttribute("data-left-out")) return $t === e ? nn() : void 0;
		let c = i(a);
		if (s = c, c === null || o(c)) return $t === e ? nn() : void 0;
		vn(e, c, t);
	}, l = (t) => {
		let n = t.target;
		return e.svg.contains(n) && n.hasAttribute("data-row") ? n : null;
	};
	e.svg.addEventListener("transitionrun", (e) => {
		let t = l(e);
		t && a.add(t);
	});
	let u = (n) => {
		let r = l(n);
		if (!r) return;
		a.delete(r);
		let i = Number(r.getAttribute("data-row")) - 1;
		s === i && !o(i) && !rn && vn(e, i, t);
	};
	e.svg.addEventListener("transitionend", u), e.svg.addEventListener("transitioncancel", u), r.addEventListener("pointermove", c), r.addEventListener("pointerdown", c), r.addEventListener("pointerleave", (t) => {
		t.pointerType === "mouse" && (s = null, $t === e && fn());
	});
}, bn = {
	area: at,
	bar: Be,
	column: Ve,
	donut: X,
	line: it,
	waterfall: ct
}, xn = (e, t) => {
	bn[e] = t, Object.assign(Sn, t.annotations), Cn.splice(0, Infinity, ...Object.keys(Sn));
}, Sn = {
	"axis-break": ne,
	trend: ke,
	bracket: le,
	reference: De,
	note: Te
}, Cn = Object.keys(Sn), wn = (e) => {
	let t = "";
	for (let n = e.previousSibling; n && (t = (n.textContent ?? "") + t, !t.trim()); n = n.previousSibling);
	return t.trim();
}, Tn = [
	"straight",
	"step",
	"smooth"
], En = (e, t, n, r, i) => {
	let a = t === r, [o, s, c] = a ? [
		Math.min(e, n),
		Math.max(e, n),
		t
	] : [
		Math.min(t, r),
		Math.max(t, r),
		e
	], l = i.filter(([e, t, n, r]) => a ? t <= c && c <= t + r : e <= c && c <= e + n).map(([e, t, n, r]) => a ? [e, e + n] : [t, t + r]).sort((e, t) => e[0] - t[0]), u = [], d = o;
	for (let [e, t] of l) e > d && u.push([d, Math.min(e, s)]), d = Math.max(d, t);
	return d < s && u.push([d, s]), u.map(([e, t]) => a ? `M${j(e)},${j(c)}H${j(t)}` : `M${j(c)},${j(e)}V${j(t)}`).join("");
}, Dn = (e, t) => {
	let [n, r, i, a] = [
		"x1",
		"y1",
		"x2",
		"y2"
	].map((t) => Number(e.getAttribute(t))), o = M("path", { d: En(n, r, i, a, t) });
	for (let { name: t, value: n } of Array.from(e.attributes)) /^[xy][12]$/.test(t) || o.setAttribute(t, n);
	e.replaceWith(o);
}, On = (e) => Array.from((e.getAttribute("d") ?? "").matchAll(/M(-?[\d.]+),(-?[\d.]+)([HV])(-?[\d.]+)/g), ([, e, t, n, r]) => n === "H" ? [
	+e,
	+t,
	+r,
	+t
] : [
	+e,
	+t,
	+e,
	+r
]), kn = (e, [t, n, r, i]) => e.map(([e, a, o, s]) => a === s ? n <= a && a <= n + i && Math.max(e, t) < Math.min(o, t + r) ? `M${j(Math.max(e, t))},${j(a)}H${j(Math.min(o, t + r))}` : "" : t <= e && e <= t + r && Math.max(a, n) < Math.min(s, n + i) ? `M${j(e)},${j(Math.max(a, n))}V${j(Math.min(s, n + i))}` : "").join(""), An = (e, t, n) => {
	let r = e.getAttribute(t);
	return r === null ? n : r !== "false";
}, jn = (e, t) => !!t.animate && e.getAttribute("data-chart-animate") !== "false", Mn = (e, t) => {
	let n = e.dataset.chartShape;
	return n && Tn.includes(n) ? n : Tn.includes(t.shape) ? t.shape : "straight";
}, Nn = (e) => {
	for (let t of e.querySelectorAll("br")) {
		if (t.previousElementSibling?.classList.contains("tablechart-sr") || /[.!?:;,…]$/.test(wn(t))) continue;
		let e = document.createElement("span");
		e.className = _, e.textContent = ". ", t.before(e);
	}
}, Pn = (e, t, n) => {
	let r = e.querySelector("table");
	if (!r) return null;
	let i = r.querySelector("tfoot [data-chart-total]");
	if (i) return i.dataset.value = t.dataset.value ?? "0", i;
	let a = (r.tFoot ?? r.createTFoot()).insertRow(), o = document.createElement("th");
	o.scope = "row", o.textContent = n.totallabel;
	let s = e.getAttribute("data-chart-keys");
	s && n.langattribute && o.setAttribute(n.langattribute, `${s}-total`);
	let c = a.insertCell();
	return c.setAttribute("data-chart-total", ""), c.dataset.value = t.dataset.value ?? "0", a.prepend(o), c;
}, Fn = 0, In = (e) => {
	let t = e.querySelector(":scope > figcaption");
	if (!t) return;
	Nn(t);
	let n = (e) => e.hasAttribute("aria-label") || e.hasAttribute("aria-labelledby"), r = (e) => {
		t.id ||= `tablechart-caption-${++Fn}`, e.setAttribute("aria-labelledby", t.id);
	};
	e.tagName === "FIGURE" && !n(e) && r(e);
	let i = e.querySelector("table");
	i && !n(i) && !i.querySelector(":scope > caption") && r(i);
}, Ln = [
	null,
	"dashed",
	"dotted",
	"dash-dot"
], Rn = (t, n, r, i) => {
	let a = t.closest("[data-chart-lines]")?.getAttribute("data-chart-lines"), o = i.lines;
	if (a) try {
		o = JSON.parse(a);
	} catch {
		console.warn(`[${e}] data-chart-lines needs a JSON list, such as [{"marker":"none"}].`, t);
	}
	(r === "line" || r === "area" ? n : n.filter((e) => e.chart)).forEach((e, t) => {
		if (!o?.length) {
			e.line ??= Ln[Math.floor(t / 6) % Ln.length];
			return;
		}
		let n = o[t % o.length];
		e.marker ??= n.marker || n.open !== void 0 ? [n.marker, n.open ? "open" : "filled"].filter(Boolean).join(" ") : null, e.line === null && n.line !== "solid" && (e.line = n.line ?? null);
	});
}, zn = (n, r, i = null) => {
	let a = i ?? (n.getAttribute("data-chart") || "column"), o = bn[a];
	if (!o) return console.warn(`[${e}] Unknown chart type "${a}". Known types: ${Object.keys(bn).join(", ")}.`), n.setAttribute("data-chart-empty", ""), null;
	let s = pt(n, r.langattribute);
	if (!s.length) return console.warn(n.querySelector("table") ? `[${e}] A chart has no rows in its table, so there is nothing to draw.` : `[${e}] A chart has no table, so there is nothing to draw.`, n), n.setAttribute("data-chart-empty", ""), null;
	In(n);
	let c = gt(n, s, r.langattribute);
	if (c.length > 1 && !o.series && !o.columns && (console.warn(`[tablechart] A ${a} chart uses only the first of its ${c.length} value columns.`), c = c.slice(0, 1)), c.some((e) => e.chart)) {
		let e = o.lines ? c.every((e) => e.chart) ? "Every series has data-chart=\"line\", so the chart is a line chart: set data-chart=\"line\" on the figure." : null : `A ${a} chart cannot draw a series as a line.`;
		e && (console.warn(`[tablechart] ${e}`), c = c.map((e) => ({
			...e,
			chart: null
		})));
	}
	Rn(n, c, a, r);
	let l = c.some((e) => e.chart), u = c.length > 1;
	u && n.style.setProperty("--_series-count", String(c.length));
	let f = n.hasAttribute("data-chart-stack");
	f && !o.stackable && console.warn(`[tablechart] A ${a} chart cannot be stacked.`), f && l && console.warn("[tablechart] A chart with a line cannot be stacked.");
	let p = f && !!o.stackable && u && !l, m = document.createElement("div");
	m.className = "tablechart-plot", m.setAttribute("aria-hidden", "true");
	let g = M("svg", {
		role: "presentation",
		focusable: "false"
	});
	m.appendChild(g);
	let _ = n.querySelector(":scope > table"), v = (e) => _ ? _.before(e) : n.append(e);
	v(m);
	let y = o.centre ? s.filter((e) => !e.isTotal) : s, b = Math.max(0, G(y.flatMap((e) => e.cells.slice(0, c.length).map((e) => re(e.number))))), x = c.map((e, t) => Math.max(0, G(s.map((e) => re(e.cells[t]?.number ?? ""))))), w = document.createElement("div");
	w.className = "tablechart-values", m.appendChild(w);
	let T = c.map((e, n) => s.map((e, r) => {
		let i = e.cells[n] ?? e.cells[0], a = P(t, w);
		return a.classList.add(...e.classes), a.dataset.value = String(i.value), i.prefix && (a.dataset.prefix = i.prefix), i.suffix && (a.dataset.suffix = i.suffix), i.missing && (a.dataset.missing = i.raw), u && (a.dataset.series = String(n + 1)), o.columns && (a.dataset.decimals = String(x[n])), a.dataset.row = String(r + 1), a.style.setProperty("--i", String(e.slot)), o.numbers === !1 && (n || r) && (a.dataset.place = "none"), a;
	})), E = T[0], D = p && o.totals ? s.map((e, n) => {
		let r = P(t, w);
		r.classList.add(...e.classes), r.dataset.kind = "total", r.dataset.row = String(n + 1), r.dataset.value = String(Fe(e, c.length));
		let i = e.cells[0];
		return i.prefix && (r.dataset.prefix = i.prefix), i.suffix && (r.dataset.suffix = i.suffix), r.style.setProperty("--i", String(e.slot)), r;
	}) : [], O = s[s.length - 1], k = c.some((e) => e.focus), A = n.getAttribute("data-chart-legend"), j = u && !o.columns && (A === null ? r.legend || o.legend !== void 0 : A !== "false") ? document.createElement("div") : null;
	j && (j.className = "tablechart-legend", j.setAttribute("aria-hidden", "true"), j.inert = !0);
	let N = c.filter((e) => e.chart), F = u && !o.columns ? c.map((e, t) => {
		let i = P(d, j ?? m);
		j && (i.dataset.place = "legend");
		let a = e.chart ? void 0 : o.legend ?? o.swatch;
		if (a && (i.dataset.swatch = a), i.textContent = e.name, !a && Mn(n, r) !== "step") {
			let n = e.chart ? Ke(N, N.indexOf(e)) : Ke(c, t);
			i.dataset.marker = n.shape, i.toggleAttribute("data-open", n.open);
		}
		return e.line && !a && (i.dataset.line = e.line), e.key && r.langattribute && i.setAttribute(r.langattribute, e.key), i.dataset.series = String(t + 1), i.style.setProperty("--n", String(t)), i.style.setProperty("--palette", `var(--tablechart-color-${t + 1})`), i.style.setProperty("--m", k && !e.focus ? "1" : "0"), i.style.setProperty("--i", String(O.slot)), i;
	}) : [], I = o.centre ? P(h, m) : null;
	if (I) {
		let e = s.find((e) => e.isTotal), t = e ? e.value : s.reduce((e, t) => e + Math.abs(t.value), 0);
		I.dataset.value = String(t), e && (I.dataset.decimals = String(re(e.number)));
	}
	let L = I && !s.some((e) => e.isTotal) ? Pn(n, I, r) : null, R = o.categories === "beside", z = document.createElement("div");
	z.className = "tablechart-categories", z.setAttribute("aria-hidden", "true"), z.inert = !0, R ? z.dataset.place = "beside" : o.centre && (z.dataset.place = "key"), z.style.setProperty("--_columns", String(s.length));
	let B = 0;
	for (let [e, t] of s.entries()) {
		let n = document.createElement("span");
		n.classList.add(...t.classes), n.textContent = t.short ?? t.label, t.key && r.langattribute && n.setAttribute(r.langattribute, t.short ? `${t.key}-short` : t.key), o.centre && (n.dataset.kind = t.isTotal ? "total" : "slice", t.isTotal || (n.dataset.slice = String(B + 1), n.style.setProperty("--n", String(B)), n.style.setProperty("--palette", `var(--tablechart-color-${B + 1})`), B += 1)), n.style.setProperty("--i", String(t.slot)), n.dataset.row = String(e + 1), z.appendChild(n);
	}
	o.centre && n.style.setProperty("--_slice-count", String(B)), R ? m.appendChild(z) : v(z), j && v(j);
	let V = c.filter((e) => !e.group), ee = !o.axes && !o.centre && An(n, "data-chart-axis", r.axis), H = o.axes ? {
		titles: V.slice(0, 2).map((e, t) => {
			let n = P(`${S}-title`, m);
			return n.dataset.axis = t ? "y" : "x", n.textContent = e.name, e.key && r.langattribute && n.setAttribute(r.langattribute, e.key), n;
		}),
		ticks: P(`${C}s`, m),
		numbers: !0
	} : ee || !o.centre && An(n, "data-chart-grid", r.grid) ? {
		titles: [],
		ticks: P(`${C}s`, m),
		numbers: ee
	} : null;
	o.text?.({
		figure: n,
		plot: m,
		rows: s,
		series: c,
		config: r
	});
	let U = jn(n, r) ? Ut(n, !!o.axes) : null;
	o.axes && n.querySelector("tbody [data-fragment], thead [data-fragment]") && lt.log(`A ${a} chart has one step, with data-fragment on the figure; its rows and columns have no steps of their own.`, n), U && n.setAttribute("data-steps", "");
	let W = n.getAttribute("data-chart-keys"), te = U && r.controls ? qt({
		previous: r.previouslabel,
		next: r.nextlabel,
		hint: r.stephint
	}, {
		previous: W && `${W}-previous`,
		next: W && `${W}-next`,
		hint: W && `${W}-step`
	}, r.langattribute) : null;
	te && v(te);
	let ne = Array.from(n.querySelectorAll("[data-annotation]")).map((t) => {
		let n = t.getAttribute("data-annotation"), r = Sn[n];
		if (!r) return console.warn(`[${e}] Unknown annotation "${n}". Known annotations: ${Object.keys(Sn).join(", ")}.`), null;
		let i = Number.parseInt(t.getAttribute("data-series") ?? "1", 10), a = i >= 1 && i <= c.length ? i - 1 : 0;
		return i !== a + 1 && console.warn(`[tablechart] An annotation reads line ${i}, which is not there; it reads line 1.`), {
			spec: t,
			type: r,
			badge: r.create(t, m),
			series: a,
			after: s.length
		};
	}).filter((e) => e !== null);
	if (!R && !o.centre && !o.axes) for (let [e, t] of s.entries()) {
		if (!t.note) continue;
		let n = document.createElement("span");
		n.dataset.annotation = "note", n.dataset.row = String(e + 1), n.textContent = t.note, t.noteKey && n.setAttribute("data-i18n", t.noteKey), ne.push({
			spec: n,
			type: Te,
			badge: Te.create(n, m),
			series: 0,
			after: s.length
		});
	}
	jn(n, r) && n.setAttribute("data-animate", Hn(n, a, r, !!U));
	let K = {
		figure: n,
		plot: m,
		svg: g,
		rows: s,
		decimals: b,
		type: o,
		values: E,
		series: c,
		seriesValues: T,
		names: j ? [] : F,
		categories: Array.from(z.children),
		centre: I,
		axes: H,
		stacked: p,
		totals: D,
		totalCell: L,
		rowAt: null,
		rowBox: null,
		pointOf: null,
		annotations: ne,
		checks: [],
		plan: U,
		step: 0,
		controls: te
	}, ie = () => rr(n, g);
	g.addEventListener("transitionend", ie), g.addEventListener("transitioncancel", ie), te?.addEventListener("click", (e) => {
		let t = e.target.closest("button")?.dataset.go;
		t && Kt(K, K.step + (t === "next" ? 1 : -1));
	}), Kt(K, 0, !0);
	let q = n.getAttribute("data-chart-tooltip"), ae = q === "false" ? !1 : q === "auto" ? "auto" : q !== null || r.tooltip;
	return ae && yn(K, r, ae === "auto"), $n(K, r), K;
}, Bn = {
	grow: "grow",
	sweep: "sweep"
}, Vn = [
	"never",
	"auto",
	"print",
	"always"
], Hn = (e, t, n, r) => {
	let i = t === "line" || t === "area", a = Bn[e.getAttribute("data-chart-animate") ?? ""] ?? Bn[String(n.animate)];
	return i ? r ? "sweep" : a ?? "sweep" : t === "donut" || t === "waterfall" ? a ?? "grow" : "grow";
}, Un = (e) => {
	let t = getComputedStyle(e).getPropertyValue("--tablechart-value-align").trim();
	return t === "start" || t === "center" || t === "end" ? t : null;
}, Wn = (e, t, n) => e.dataset.chartLabels === "inside" || e.dataset.chartLabels !== "outside" && (t.labels === "inside" || n) ? "inside" : "outside", Gn = (e, t, n, r) => {
	let i = getComputedStyle(e), a = (i.getPropertyValue(n).trim() || r).match(/^(\d+(?:\.\d+)?)(px|%|em|rem)$/);
	if (!a) return null;
	let o = Number(a[1]);
	return a[2] === "%" ? o / 100 * T : o * (a[2] === "em" ? Number.parseFloat(i.fontSize) : a[2] === "rem" ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : 1) * t;
}, Kn = (e, t, n) => Gn(e, t, getComputedStyle(e).getPropertyValue(n).trim() ? n : "--tablechart-corner-radius", "0px") ?? 0, qn = (e, t) => Gn(e, t, "--tablechart-bar-max", "60px") ?? Infinity, Jn = (e, t) => {
	let n = e.getBoundingClientRect(), r = T / n.width, i = getComputedStyle(e), a = Number.parseFloat(i.lineHeight) / Number.parseFloat(i.fontSize) || 1.2;
	return (e) => {
		if (e.dataset.place === "none" || e.hidden || e.hasAttribute("data-left-out")) return [];
		let i = e.getBoundingClientRect(), o = i.height * r / a, s = Array.from(e.style).filter((e) => e.startsWith("--")).map((t) => `${t}:${e.style.getPropertyValue(t)}`);
		return i.width ? [M("rect", {
			class: m,
			"data-for": "text",
			x: (i.left - n.left) * r - 3 * t,
			y: (i.top - n.top) * r + (i.height * r - o) / 2 - t,
			width: i.width * r + 6 * t,
			height: o + 2 * t,
			style: s.join("; ")
		})] : [];
	};
}, Yn = [
	"first",
	"last",
	"highest",
	"lowest",
	"outliers"
], Xn = (e, t) => {
	let n = (e.getAttribute("data-chart-values") ?? t.values).trim().toLowerCase().split(/\s+/).filter(Boolean);
	for (let e of n) [
		"auto",
		"all",
		"none",
		...Yn
	].includes(e) || console.warn(`[tablechart] data-chart-values knows no "${e}". It takes auto, all, none, ${Yn.join(", ")}.`);
	let r = n.filter((e) => Yn.includes(e));
	return n.includes("all") ? {
		mode: "all",
		keys: []
	} : n.includes("none") ? {
		mode: "set",
		keys: []
	} : n.includes("auto") || !r.length ? {
		mode: "auto",
		keys: r.length ? r : Yn
	} : {
		mode: "set",
		keys: r
	};
}, Zn = ({ figure: e, rows: t, series: n }, r) => {
	let i = e.getAttribute("data-chart-table"), a = i && Vn.includes(i) ? i : r.table;
	a === "never" ? e.removeAttribute("data-table") : e.setAttribute("data-table", a);
	let o = e.getAttribute("data-chart-summary");
	e.setAttribute("data-summary", o && Vn.includes(o) ? o : r.summary), e.toggleAttribute("data-long", t.length * n.filter((e) => !e.group).length > r.tablelimit);
}, Qn = (t, n) => {
	let { plot: r, svg: c, rows: p, type: h, values: g, series: _, seriesValues: v, names: y, annotations: b } = t;
	Zn(t, n);
	let x = getComputedStyle(t.figure);
	t.figure.toggleAttribute("data-series-range", !!x.getPropertyValue("--tablechart-series-color-end").trim()), t.figure.toggleAttribute("data-slice-range", !!x.getPropertyValue("--tablechart-slice-color-end").trim());
	let E = Number.parseFloat(t.figure.dataset.chartAspect ?? ""), D = E > 0 ? E : h.aspect ?? n.aspect, O = h.categories === "beside", k = t.axes && !h.axes ? t.axes : null, A = O ? null : t.categories[0]?.parentElement, N = null;
	if (k) {
		r.style.margin = "", A && (A.style.marginLeft = "");
		let e = r.clientWidth;
		if (!e) return !1;
		let i = h.segments?.(p) ?? [], a = t.stacked ? p.flatMap((e) => Object.values(Pe(e, _.length, h.running))) : i.some((e) => e.kind === "up" || e.kind === "down") ? i.flatMap((e) => [e.from, e.to]) : p.flatMap((e) => e.cells.slice(0, _.length).filter((e) => !e.missing).map((e) => e.value)), o = Math.min(0, -G(a.map((e) => -e))), s = Math.max(0, G(a)), c = Number.parseFloat(getComputedStyle(r).fontSize) || 16, { chartScaleY: l, chartScale: u } = t.figure.dataset, d = St(l ?? u);
		if (d && d.length > 2) N = {
			min: d[0],
			max: d[d.length - 1],
			step: 0,
			ticks: d
		};
		else {
			let [t, n] = d ?? [o, s], r = yt(n - t, Math.max((O ? e / 9 : e * D / 3) / c, 2)), i = (e, t) => d ? e : Number(((t ? Math.ceil : Math.floor)(e / r - 1e-9 * (t ? 1 : -1)) * r).toPrecision(12)), a = i(t, !1), l = i(n, !0);
			N = {
				min: a,
				max: l,
				step: r,
				ticks: bt(a, l, r)
			};
		}
		k.ticks.textContent = "";
		let f = p.find((e) => !e.missing), m = G(N.ticks.map((e) => re(String(e))));
		for (let e of N.ticks) {
			let t = P(C, k.ticks);
			t.dataset.value = String(e), t.dataset.place = "none", f?.prefix && (t.dataset.prefix = f.prefix), f?.suffix && (t.dataset.suffix = f.suffix), er(t, m, n.locale);
		}
		if (k.numbers) {
			let e = Array.from(k.ticks.children);
			for (let t of e) delete t.dataset.place;
			me(e), O ? r.style.marginBottom = `${(e[0] ? J(e[0]).height : 0) + 6}px` : (r.style.marginLeft = `${G([0, ...e.map((e) => J(e).width)]) + 10}px`, A && (A.style.marginLeft = r.style.marginLeft));
		}
	}
	let I = r.clientWidth;
	if (!I) return !1;
	let L = T / I, R = T * D;
	r.classList.add("is-placed");
	let z = h.numbers === !1 ? g.slice(0, 1) : [...v.flat(), ...t.totals];
	for (let e of z) delete e.dataset.place, e.removeAttribute("data-left-out"), e.removeAttribute("data-cut");
	r.style.removeProperty("--_fit"), r.toggleAttribute("data-grouped", !!h.groups && !t.stacked && _.filter((e) => !e.chart && !e.group).length > 1), t.categories[0]?.parentElement?.style.removeProperty("--_beside");
	let V = h.axes ? t.axes : null, ee = [];
	if (V) {
		let e = Number.parseFloat(getComputedStyle(r).fontSize) || 16, i = _.flatMap((e, t) => e.group ? [] : [t]).slice(0, 2), a = p.filter((e) => i.every((t) => e.cells[t] && !e.cells[t].missing)), { chartScaleX: o, chartScaleY: s, chartScale: c } = t.figure.dataset, l = [St(o), St(s ?? c)];
		ee = i.map((t, n) => Ct(a.length ? a.map((e) => e.cells[t].value) : [0, 1], Math.max(n ? R / L / (e * 4) : I / (e * 9), 4), l[n])), V.ticks.textContent = "", ee.forEach((e, t) => {
			let r = a[0]?.cells[i[t]], o = G(e.ticks.map((e) => re(String(e))));
			for (let i of e.ticks) {
				let e = P(C, V.ticks);
				e.dataset.axis = t ? "y" : "x", e.dataset.value = String(i), r?.prefix && (e.dataset.prefix = r.prefix), r?.suffix && (e.dataset.suffix = r.suffix), er(e, o, n.locale);
			}
		});
	}
	let W = V ? Array.from(V.ticks.children) : [];
	me([
		...v.flat(),
		...t.totals,
		...y,
		...t.categories,
		...b.map((e) => e.badge),
		...V?.titles ?? [],
		...W
	]);
	let te = (g[0] ? J(g[0]).height : 0) * L;
	h.numbers === !1 && g[0] && (g[0].dataset.place = "none");
	let ne = b[0]?.badge ? J(b[0].badge).height * L : 0, K = Math.max(R, Gn(t.figure, L, "--tablechart-min-height", "200px") ?? 0, h.minHeight?.({
		labelHeight: te,
		nameHeight: Math.max(0, G(t.categories.map((e) => J(e).height))) * L,
		unit: L,
		rows: p.length,
		series: _.length,
		stacked: t.stacked,
		labels: Wn(t.figure, n, _.some((e) => e.chart))
	}) ?? 0), ie = t.stacked ? p.map((e) => {
		let t = Fe(e, _.length);
		return {
			...e,
			value: t,
			cells: e.cells.map((e, n) => n === 0 ? {
				...e,
				value: t
			} : e)
		};
	}) : p, q = (h.segments ?? ((e) => e.map((e) => ({
		...e,
		from: 0,
		to: e.value,
		kind: "bar"
	}))))(t.stacked ? ie.map((e) => ({
		...e,
		cells: [e.cells[0]]
	})) : p), ae = {
		labelHeight: te,
		badgeHeight: ne,
		hasAnnotations: b.length > 0,
		unit: L,
		series: _.length,
		focused: _.some((e) => e.focus),
		stacked: t.stacked
	}, oe = Math.max(((e) => t.stacked ? e(p.map((e) => Pe(e, _.length, h.running).top)) : e([...q.flatMap((e) => [
		e.from,
		e.to,
		e.value
	]), ...p.flatMap((e) => e.cells.slice(0, _.length).map((e) => e.value))]))(G), 0), se = q.some((e) => e.kind === "up" || e.kind === "down") ? q.flatMap((e) => [e.from, e.to]) : t.stacked ? p.map((e) => Pe(e, _.length, h.running).bottom) : p.flatMap((e) => e.cells.slice(0, _.length).map((e) => e.value)), ce = Math.min(-G(se.map((e) => -e)), 0), le = _.flatMap((e, t) => e.chart ? [t] : []), ue = p.some((e) => e.note) ? ne + 4 * L : 0, de = Math.max(h.headroom?.(ae) ?? te, le.length ? it.headroom?.(ae) ?? 0 : 0) + ue, fe = 2 * L + (h.footroom?.(ae) ?? 0) + (ce < 0 ? te + 4 * L : 0), pe = K - de - fe, he = N ? Math.max(N.max, oe) : oe * 1.02, ge = N ? Math.min(N.min, ce) : ce * 1.02, _e = b.find((e) => e.spec.getAttribute("data-annotation") === "axis-break")?.spec, ve = (e) => {
		let t = Number.parseFloat(_e?.getAttribute(e) ?? "");
		return Number.isFinite(t) ? t : null;
	}, be = ve("data-from") ?? ve("data-at"), xe = ve("data-to"), Y = null;
	if (_e && (be !== null || xe !== null)) {
		let t = be ?? 0, n = xe ?? he, r = xe === null ? t : be === null ? n : (t + n) / 2, i = _e.getAttribute("data-size"), a = i?.match(/^\s*(\d+(?:\.\d+)?)\s*%\s*$/);
		i !== null && !a && console.warn(`[tablechart] data-size="${i}" is not a percentage, such as 30%. Using the default.`);
		let o = Math.min(Math.max(a ? Number(a[1]) / 100 : xe === null ? .22 : .3, .05), .8), s = q.filter((e) => (e.kind === "up" || e.kind === "down") && Math.max(e.from, e.to) > t && Math.min(e.from, e.to) < n);
		h.breakable ? ce < 0 ? console.warn(`[${e}] A chart with values below zero cannot break its scale.`) : t < 0 || n <= t || n > he || t === 0 && n === he ? console.warn(`[${e}] A break from ${t} to ${n} does not fit a scale that runs from 0 to ${oe}.`) : s.length ? console.warn(`[${e}] A break from ${t} to ${n} would cut a step that floats. Keep it below or above the steps.`) : Y = {
			lo: t,
			hi: n,
			gap: r,
			share: o
		} : console.warn(`[${e}] This kind of chart cannot break its scale.`);
	}
	let we = Y ? Y.gap : null, Te = (Y && Gn(t.figure, L, "--tablechart-break-gap", "")) ?? 13, Ee = K - fe, De = he - ge || 1, Oe = (e) => Ee - (e - ge) / De * pe;
	if (Y) {
		let { lo: e, hi: t, gap: n, share: r } = Y, i = pe * r, a = (pe - i - Te) / (e + (he - t)), o = i / (t - e);
		Oe = (r) => r <= e ? Ee - r * a : r <= n ? Ee - e * a - (r - e) * o : r <= t ? Ee - e * a - (r - e) * o - Te : Ee - e * a - i - Te - (r - t) * a;
	}
	let ke, Ae, je = [];
	if (V) {
		let e = 6 * L, [t, n] = V.titles, r = (e) => e ? J(e).width * L : 0, i = (e) => e ? J(e).height * L : 0, a = W.filter((e) => e.dataset.axis === "x"), o = W.filter((e) => e.dataset.axis === "y"), s = i(W[0]), c = r(n) + G([0, ...o.map(r)]) + 2 * e, l = s / 2;
		Ae = [
			c,
			l,
			T - c - G([0, ...a.map(r)]) / 2,
			K - l - i(t) - s - 2 * e
		];
		let [u, d, f, p] = Ae, [m, h] = ee, g = (e) => u + (e - m.min) / (m.max - m.min || 1) * f, _ = (e) => d + p - (e - h.min) / (h.max - h.min || 1) * p;
		ke = g, Oe = _;
		let v = (e) => r(a.find((t) => Number(t.dataset.value) === e));
		je = [wt(m, (t) => t.every((n, r) => !r || g(n) - g(t[r - 1]) > (v(n) + v(t[r - 1])) / 2 + e)).ticks, wt(h, (t) => t.every((n, r) => !r || _(t[r - 1]) - _(n) > s + e / 2)).ticks];
		for (let t of W) {
			let n = Number(t.dataset.value), r = t.dataset.axis === "x" ? 0 : 1, i = je[r].includes(n);
			t.dataset.place = i ? r ? "before" : "below" : "none", i && F(t, r ? u - e : g(n), r ? _(n) : d + p + e, 1e3, K);
		}
		t && F(t, u + f / 2, K - i(t), 1e3, K), n && F(n, 0, d + p / 2, 1e3, K);
	}
	let Me = Xn(t.figure, n), Ne = Mn(t.figure, n), Ie = !!h.running && y.length > 0 && !t.stacked && Ne !== "step" && Me.mode === "set" && Me.keys.includes("last"), Le = Ie ? G(v.flat().map((e) => J(e).width)) * L : 0, Re = y.length ? G(y.map((e) => J(e).width)) * L + 12 * L + Le : 0, ze = t.categories[0]?.parentElement;
	ze && (ze.style.paddingRight = Re ? `${Re / 1e3 * 100}%` : "");
	let Be = (T - Re) / p.length, Ve = (e) => (e + .5) * Be, He = (e) => e >= 0 && e < p.length ? e : null;
	t.rowAt = h.centre ? null : h.categories === "beside" ? (e, t) => He(Math.floor(t * L / (K / p.length))) : (e) => He(Math.floor(e * L / Be));
	let Ue = Be / T * 100, We = 100 / p.length;
	if (t.rowBox = h.categories === "beside" ? (e) => [
		0,
		e * We,
		100,
		We
	] : (e) => [
		e * Ue,
		0,
		Ue,
		100
	], c.setAttribute("viewBox", `0 0 1000 ${j(K)}`), c.textContent = "", Ae && ke) {
		let [e, r, i, a] = Ae, [o, s] = je, l = ke;
		An(t.figure, "data-chart-grid", n.grid) && c.appendChild(M("path", {
			class: "tablechart-grid",
			d: [...o.map((e) => `M${j(l(e))},${j(r)}V${j(r + a)}`), ...s.map((t) => `M${j(e)},${j(Oe(t))}H${j(e + i)}`)].join("")
		})), c.appendChild(M("path", {
			class: S,
			d: [
				`M${j(e)},${j(r)}V${j(r + a)}H${j(e + i)}`,
				...o.map((e) => `M${j(l(e))},${j(r + a)}v${j(4 * L)}`),
				...s.map((t) => `M${j(e)},${j(Oe(t))}h${j(-4 * L)}`)
			].join("")
		}));
	}
	t.checks = [];
	let X = {
		rows: p,
		segments: q,
		cx: Ve,
		y: Oe,
		x: ke,
		frame: Ae,
		length: (e, n) => Gn(t.figure, L, e, n),
		barWidth: Math.min(Be * n.barfill, qn(t.figure, L)),
		barMax: qn(t.figure, L),
		barRadius: Kn(t.figure, L, "--tablechart-bar-radius"),
		sliceRadius: Kn(t.figure, L, "--tablechart-slice-radius"),
		height: K,
		unit: L,
		labelHeight: te,
		badgeHeight: ne,
		after: p.length,
		note: 0,
		labels: Wn(t.figure, n, le.length > 0),
		insideAlign: Un(t.figure),
		breakAt: we,
		squeeze: Y,
		breakGap: Te,
		domain: N ? [N.min, N.max] : null,
		stacked: t.stacked,
		shape: Ne,
		pick: Me,
		numbersAtEnd: Ie,
		totals: t.totals,
		svg: c,
		plot: r,
		values: g,
		series: _,
		own: _.map((e, t) => t),
		seriesValues: v,
		names: y,
		categories: t.categories,
		centre: t.centre,
		config: n,
		checks: t.checks,
		taken: [],
		lineHoles: []
	};
	r.style.setProperty("--count", String(Math.max(1, ...p.map((e) => e.slot + 1))));
	let Ge = (e) => {
		let t = (t) => ({
			...t,
			...t.cells[e] ?? t.cells[0]
		});
		return {
			rows: p.map(t),
			segments: q.map((e) => {
				let n = t(e);
				return e.kind === "bar" ? {
					...n,
					to: n.value
				} : n;
			}),
			values: v[e]
		};
	};
	if (le.length) {
		let e = _.flatMap((e, t) => e.chart ? [] : [t]);
		h.draw({
			...X,
			own: e,
			...e.length === 1 && Ge(e[0])
		}), it.draw({
			...X,
			own: le
		});
	} else h.draw(X);
	X.rowAt && (t.rowAt = X.rowAt), t.pointOf = X.pointOf ?? null;
	let Ke = Number(r.style.getPropertyValue("--count")) || p.length;
	for (let e of t.figure.querySelectorAll(`.${d}`)) e.style.setProperty("--i", String(Math.min(p[p.length - 1].slot, Ke - 1)));
	if (!t.stacked && !r.hasAttribute("data-grouped")) for (let e of v) Se(e, L, T), Ce(e, L, T, K);
	if (k && N) {
		let e = 6 * L, r = O && X.x ? X.x : Oe, i = Array.from(k.ticks.children), a = (e) => J(i.find((t) => Number(t.dataset.value) === e) ?? i[0]), o = wt(N, (t) => t.every((n, i) => !i || (O ? r(n) - r(t[i - 1]) > (a(n).width + a(t[i - 1]).width) / 2 * L + e : r(t[i - 1]) - r(n) > a(n).height * L + e / 2))).ticks.filter((e) => !Y || e <= Y.lo || e >= Y.hi);
		for (let t of i) {
			let n = Number(t.dataset.value), i = k.numbers && o.includes(n);
			t.dataset.place = i ? O ? "below" : "before" : "none", i && F(t, O ? r(n) : -e, O ? K + e : r(n), 1e3, K);
		}
		let s = T - Re;
		An(t.figure, "data-chart-grid", n.grid) && c.prepend(M("path", {
			class: "tablechart-grid",
			d: o.map((e) => O ? `M${j(r(e))},0V${j(K)}` : `M0,${j(r(e))}H${j(s)}`).join("")
		})), k.numbers && c.appendChild(M("path", {
			class: S,
			d: [O ? `M${j(r(N.min))},${j(K)}H${j(r(N.max))}` : `M0,${j(r(N.max))}V${j(r(N.min))}`, ...o.map((e) => O ? `M${j(r(e))},${j(K)}v${j(4 * L)}` : `M0,${j(r(e))}h${j(-4 * L)}`)].join("")
		}));
	}
	for (let [e, n] of b.entries()) {
		n.badge?.setAttribute("data-note", String(e + 1));
		let i = n.series;
		n.type.draw(n.spec, n.badge, {
			...X,
			...t.stacked && {
				rows: ie,
				...t.totals.length && { values: t.totals }
			},
			...i > 0 && !t.stacked && Ge(i),
			after: t.plan ? n.after : Math.min(n.after, Number(r.style.getPropertyValue("--count")) || n.after),
			note: e + 1
		});
	}
	Gt(t);
	for (let e of t.figure.querySelectorAll(`.${f}`)) {
		let n = Array.from(e.children);
		if (t.plan) for (let e of n) e.style.getPropertyValue("--step") || e.style.setProperty("--i", "0");
		let r = n.map((e) => Number.parseFloat(e.style.getPropertyValue("--step")));
		e.style.setProperty("--i", String(Math.min(...n.map((e) => Number(e.style.getPropertyValue("--i")) || 0)))), r.length && r.every(Number.isFinite) ? e.style.setProperty("--step", String(Math.min(...r))) : e.style.removeProperty("--step");
	}
	let Z = t.categories[0]?.parentElement;
	if (Z && h.categories !== "beside" && !h.centre) {
		Z.style.height = `${Z.offsetHeight}px`, Z.removeAttribute("data-thinned");
		for (let e of t.categories) e.removeAttribute("data-left-out"), e.removeAttribute("data-edge");
		let e = t.categories.filter((e) => e.offsetParent !== null);
		if (!ye(Z, e, (e) => ({
			size: e.scrollWidth,
			room: e.clientWidth
		}), "--_name-fit") && e.length > 1) {
			let t = getComputedStyle(Z), n = (Z.clientWidth - Number.parseFloat(t.paddingLeft) - Number.parseFloat(t.paddingRight)) / p.length;
			Z.style.setProperty("--_name-fit", "1"), Z.setAttribute("data-thinned", "");
			let r = G(e.map((e) => e.offsetWidth)), i = Math.max(Math.ceil((r + 8) / n), Math.ceil((1.5 * r + 8) / n - .5), 1);
			e.forEach((e, t) => {
				t % i && e.setAttribute("data-left-out", "");
			});
			let a = e.filter((e) => !e.hasAttribute("data-left-out")), o = a[0], s = a.at(-1), c = Z.getBoundingClientRect(), l = [o, s].map((e) => e?.getBoundingClientRect());
			if (o && l[0] && l[0].left < c.left && o.setAttribute("data-edge", "start"), s && s !== o && l[1] && l[1].right > c.right - Number.parseFloat(t.paddingRight)) {
				s.setAttribute("data-edge", "end");
				let e = a.at(-2);
				e && e.getBoundingClientRect().right + 8 > s.getBoundingClientRect().left && s.setAttribute("data-left-out", "");
			}
		}
		let r = (h === it || h === at) && An(t.figure, "data-chart-ticks", n.ticks);
		if (Z.toggleAttribute("data-ticks", r), Z.style.removeProperty("--_tick-reach"), r) {
			let e = K - Number(c.querySelector(".tablechart-rule")?.getAttribute("y1") ?? K);
			e > 0 && e < 10 * L && Z.style.setProperty("--_tick-reach", `${j(e / L)}px`);
			let n = Z.getBoundingClientRect(), r = n.width / (Z.offsetWidth || 1), i = getComputedStyle(Z), a = Number.parseFloat(i.paddingLeft), o = (Z.clientWidth - a - Number.parseFloat(i.paddingRight)) / p.length;
			t.categories.forEach((e, t) => {
				if (e.hasAttribute("data-left-out")) e.style.removeProperty("--_tick");
				else {
					let i = (e.getBoundingClientRect().left - n.left) / r - Z.clientLeft;
					e.style.setProperty("--_tick", `${j(a + (t + .5) * o - i)}px`);
				}
			});
		}
		Z.style.height = "";
	}
	let Q = b.flatMap(({ badge: e }) => {
		if (!(e instanceof HTMLElement) || !e.offsetWidth) return [];
		let t = e.offsetWidth * L, n = e.offsetHeight * L, r = Number.parseFloat(e.style.left) / 100 * T, i = Number.parseFloat(e.style.top) / 100 * K, a = getComputedStyle(e).borderTopLeftRadius, o = a.endsWith("%") ? Number.parseFloat(a) / 100 : null, s = (Number.parseFloat(a) || 0) * L;
		return [M("rect", {
			class: m,
			"data-for": "badge",
			"data-note": e.dataset.note ?? "",
			x: r - t / 2,
			y: i - n / 2,
			width: t,
			height: n,
			rx: o === null ? s : t * o,
			ry: o === null ? s : n * o,
			style: ["--after", "--step"].map((t) => e.style.getPropertyValue(t) && `${t}:${e.style.getPropertyValue(t)}`).filter(Boolean).join("; ")
		})];
	}), qe = c.querySelector(`.${w}`), Je = Array.from(c.querySelectorAll(`.${a}`)), Ye = [...qe ? [qe] : [], ...c.querySelectorAll(`:scope > .${o}`)], Xe = Jn(r, L), Ze = t.figure.getAttribute("data-animate") === "grow", Qe = v.flat().filter((e) => e.hasAttribute("data-cut")).flatMap(Xe), $e = [...le.flatMap((e) => v[e].flatMap(Xe)), ...Ze ? Qe : []];
	if (Ye.length || Je.length) {
		let e = [
			...v.flat(),
			...t.totals,
			...h.categories === "beside" ? t.categories : []
		].flatMap(Xe), n = (e) => [
			"x",
			"y",
			"width",
			"height"
		].map((t) => Number(e.getAttribute(t)));
		for (let t of Je) Dn(t, [...e, ...Q].map(n));
		for (let t of Ye) {
			let r = [...e, ...Q], i = On(t);
			t.setAttribute("d", i.map(([e, t, i, a]) => En(e, t, i, a, r.map(n))).join(""));
			for (let e of r) {
				let r = kn(i, n(e)), a = e.dataset.for === "badge" ? "badge" : "";
				r && t.after(M("path", {
					class: t.getAttribute("class") ?? "tablechart-grid",
					"data-gap": a,
					d: r,
					style: e.getAttribute("style") ?? ""
				}));
			}
		}
	}
	if (H(c, Q, 1e3, K, Array.from(c.querySelectorAll(`.${i}, .${s}`))), !Ze && (X.lineHoles.length || Qe.length)) {
		let e = Array.from(c.querySelectorAll(`.${l}`)).map((e) => {
			let t = M("g", {});
			return e.before(t), t.append(e), t;
		});
		H(c, [...X.lineHoles, ...Qe], T, K, [...e, ...c.querySelectorAll(`.${u}`)]);
	}
	let et = [
		a,
		o,
		i,
		s,
		w
	];
	U(c, [...Q, ...$e], T, K, void 0, et.map((e) => `.${e}`).join(", ")), t.figure.hasAttribute("data-animate") && !t.figure.hasAttribute("data-steps") && !t.figure.classList.contains("is-shown") && ir(c);
	let tt = (e) => e.dataset.missing !== void 0 || h.centre && p[Number(e.dataset.row) - 1]?.isTotal, nt = (e) => e.dataset.place !== "none" && !e.hasAttribute("data-left-out"), rt = (e, t) => {
		let n = Number(e.dataset.row);
		return t.some((e) => nt(e) && Number(e.dataset.row) <= n && n <= Number(e.dataset.rowEnd ?? e.dataset.row));
	};
	return t.figure.toggleAttribute("data-left-out", (h.columns ? [t.categories] : [...v, t.totals]).some((e) => e.some((t) => !tt(t) && !nt(t) && !rt(t, e)))), X.barRadius && B(c, X.barRadius), Pt(t.figure), Bt(t.figure), Vt(t.figure), !0;
}, $n = (e, t) => {
	let n = [
		...e.seriesValues.flat(),
		...e.totals,
		...e.totalCell ? [e.totalCell] : []
	];
	for (let r of e.centre ? [...n, e.centre] : n) r.dataset.missing === void 0 ? er(r, r.dataset.decimals ? Number(r.dataset.decimals) : e.decimals, t.locale) : r.textContent = r.dataset.missing;
}, er = (e, t, n) => {
	let { prefix: r = "", suffix: i = "" } = e.dataset, [a, o] = ie(Number.parseFloat(e.dataset.value || "0"), t, n);
	if (e.textContent = r + (r ? a : "") + o + i, a && !r) {
		let t = document.createElement("span");
		t.className = "tablechart-minus", t.textContent = a, e.prepend(t);
	}
}, tr = (e, t, n = !1) => {
	!t && !e.figure.hasAttribute("data-steps") && ir(e.svg), e.figure.classList.remove(b), n ? (e.figure.classList.add(y), e.figure.classList.toggle(v, t), e.figure.offsetWidth, t && ar(e.svg), e.figure.classList.toggle(b, t), requestAnimationFrame(() => e.figure.classList.remove(y))) : (e.figure.classList.toggle(v, t), t && requestAnimationFrame(() => requestAnimationFrame(() => {
		rr(e.figure, e.svg), nr(e.figure);
	})));
}, nr = (e) => {
	let t = e.getAnimations({ subtree: !0 }).map((e) => e.finished.catch(() => void 0));
	Promise.all(t).then(() => {
		e.classList.contains("is-shown") && e.classList.add(b);
	});
}, rr = (e, t) => {
	e.classList.contains("is-shown") && Array.from(t.querySelectorAll("[data-mask]")).every((e) => !e.getAnimations({ subtree: !0 }).length) && ar(t);
}, ir = (e) => {
	for (let t of e.querySelectorAll("[mask^=\"url(#tablechart-cut-\"]")) t.dataset.mask = t.getAttribute("mask") ?? "", t.removeAttribute("mask");
}, ar = (e) => {
	for (let t of e.querySelectorAll("[data-mask]")) t.setAttribute("mask", t.dataset.mask ?? ""), t.removeAttribute("data-mask");
}, or = {
	2: {
		part: 3,
		text: 4.5,
		large: 3,
		show: (e) => `${(Math.floor(e * 100) / 100).toFixed(2)}:1`,
		need: (e) => `${e}:1`,
		partRule: "WCAG 1.4.11",
		textRule: "WCAG 1.4.3"
	},
	3: {
		part: 30,
		text: 60,
		large: 45,
		show: (e) => `Lc ${Math.floor(e)}`,
		need: (e) => `Lc ${e}`,
		partRule: "APCA, WCAG 3 draft",
		textRule: "APCA, WCAG 3 draft"
	}
}, sr = (t) => {
	let n = Ft(t), r = or[Ot(t)], i = Array.from(t.querySelectorAll("table thead tr:first-child > *")).map((e) => (e.textContent ?? "").trim()), a = Array.from(t.querySelectorAll("tbody tr > :first-child")).map((e) => (e.textContent ?? "").trim()), o = [
		[
			".tablechart-series",
			"Line",
			(e) => getComputedStyle(e).stroke
		],
		[
			".tablechart-slice",
			"Slice",
			(e) => getComputedStyle(e).stroke
		],
		[
			".tablechart-bar, .tablechart-piece",
			"Bar",
			(e) => getComputedStyle(e).fill
		]
	], s = /* @__PURE__ */ new Map();
	for (let [e, c, l] of o) {
		let o = Array.from(t.querySelectorAll(`${e}:not([data-muted])`));
		for (let e of o) {
			let u = l(e), [d, f, p, m] = Et(u), h = [
				d,
				f,
				p
			].map((e, t) => e * m + n[t] * (1 - m)), g = jt(Ot(t), h, n);
			if (g >= r.part) continue;
			let _ = e.getAttribute("data-series"), v = a[Number(e.getAttribute("data-row") ?? 0) - 1] ?? "", y = c === "Slice" ? "" : _ ? i[Number(_)] : "", b = `${c}|${y}|${u}`, x = s.get(b) ?? {
				kind: c,
				column: y,
				rows: /* @__PURE__ */ new Set(),
				all: 0,
				contrast: g
			};
			x.rows.add(v), x.all = o.filter((e) => e.getAttribute("data-series") === _).length, s.set(b, x);
		}
	}
	for (let { kind: n, column: i, rows: a, all: o, contrast: c } of s.values()) {
		let s = Array.from(a).filter(Boolean).map((e) => `"${e}"`), l = s.join(", "), u = s.length > 1, d = n === "Line" ? i ? `Line "${i}" has` : "The line has" : n === "Slice" ? `${u ? "Slices" : "Slice"} ${l} ${u ? "have" : "has"}` : a.size >= o || !l ? `The bars${i ? ` of column "${i}"` : ""} have` : `${u ? "Bars" : "Bar"} ${l}${i ? ` in column "${i}"` : ""} ${u ? "have" : "has"}`;
		console.warn(`[${e}] ${d} a contrast of ${r.show(c)} with the background. It needs at least ${r.need(r.part)} (${r.partRule}).`, t);
	}
}, cr = ".tablechart-name, .tablechart-value:not([data-place='inside'], [data-place='middle']), .tablechart-categories span, .tablechart-centre, .tablechart-tick, .tablechart-quadrant-name, figcaption b, figcaption span", lr = (t) => {
	let n = 0, r = () => {
		let r = Array.from(t.querySelectorAll(".tablechart-value[data-place='inside'], .tablechart-value[data-place='middle']")).filter((e) => !e.hasAttribute("data-left-out") && !e.hidden), a = Array.from(t.querySelectorAll(cr)).filter((e) => !e.hasAttribute("data-left-out") && !e.hidden && e.style.getPropertyValue("--m") !== "1" && (e.textContent ?? "").trim() && getComputedStyle(e).visibility !== "hidden");
		if ([...r, ...a].some((e) => Et(getComputedStyle(e).color)[3] === 0 && n < 20)) {
			n++, setTimeout(i, 500);
			return;
		}
		let o = Array.from(t.querySelectorAll("tbody tr > :first-child")).map((e) => (e.textContent ?? "").trim()), s = or[Ot(t)], c = t.dataset.chart === "bar" ? "bar" : "column", l = /* @__PURE__ */ new Map();
		for (let e of r) {
			let n = It(t, e);
			if (!n) continue;
			let r = getComputedStyle(e), i = getComputedStyle(n).fill, a = jt(Ot(t), Et(r.color), Et(i)), u = Number.parseFloat(r.fontSize), d = u >= 24 || u >= 18.66 && Number(r.fontWeight) >= 700 ? s.large : s.text;
			if (a >= d) continue;
			let f = n.classList.contains("tablechart-piece") ? `${c} part` : c, p = `${r.color}|${i}`, m = l.get(p) ?? {
				what: f,
				names: [],
				contrast: a,
				needed: d
			};
			m.names.push(`"${o[Number(e.dataset.row) - 1] ?? ""}" ("${e.textContent?.trim()}")`), l.set(p, m);
		}
		let u = Ft(t), d = /* @__PURE__ */ new Map();
		for (let e of a) {
			let n = getComputedStyle(e), [r, i, a, o] = Et(n.color), c = [
				r,
				i,
				a
			].map((e, t) => e * o + u[t] * (1 - o)), l = jt(Ot(t), c, u), f = Number.parseFloat(n.fontSize), p = f >= 24 || f >= 18.66 && Number(n.fontWeight) >= 700 ? s.large : s.text;
			if (l >= p) continue;
			let m = d.get(n.color) ?? {
				names: [],
				contrast: l,
				needed: p
			};
			m.names.push(`"${e.textContent?.trim()}"`), d.set(n.color, m);
		}
		for (let { names: n, contrast: r, needed: i } of d.values()) console.warn(`[${e}] The text ${n.join(", ")} has a contrast of ${s.show(r)} with the background. Text needs at least ${s.need(i)} (${s.textRule}).`, t);
		for (let { what: n, names: r, contrast: i, needed: a } of l.values()) {
			let o = r.length > 1;
			console.warn(`[${e}] The text inside the ${n}${o ? "s" : ""} of ${r.join(", ")} has a contrast of ${s.show(i)} with ${o ? "those" : "that"} ${n}${o ? "s" : ""}. Text needs at least ${s.need(a)} (${s.textRule}).`, t);
		}
	}, i = () => requestAnimationFrame(() => requestAnimationFrame(() => {
		let e = t.getAnimations({ subtree: !0 }).map((e) => e.finished.catch(() => void 0));
		Promise.all(e).then(r);
	}));
	if (t.classList.contains("is-shown")) return void i();
	let a = new MutationObserver(() => {
		t.classList.contains("is-shown") && (a.disconnect(), i());
	});
	a.observe(t, {
		attributes: !0,
		attributeFilter: ["class"]
	});
};
[
	"bar",
	"piece",
	"up",
	"down",
	"total"
].map((e) => `--tablechart-${e}-value-color`);
var ur = (e) => e === "id" || e === "style" || e.startsWith("data-chart"), dr = /^\s*(?:Table)?:\s+/, fr = (e) => e?.tagName === "P" && dr.test(e.textContent ?? ""), pr = (e) => {
	let t = document.createElement("figcaption");
	for (let { name: n, value: r } of Array.from(e.attributes)) t.setAttribute(n, r);
	let n = e.firstChild;
	n?.nodeType === Node.TEXT_NODE && (n.textContent = (n.textContent ?? "").replace(dr, ""), n.textContent || n.remove());
	let r = Array.from(e.childNodes), i = r.findIndex((e) => e.nodeName === "BR");
	if (t.append(...i === -1 ? r : r.slice(0, i + 1)), i !== -1 && i < r.length - 1) {
		let e = document.createElement("span");
		e.append(...r.slice(i + 1)), t.append(e);
	}
	return e.remove(), t;
}, mr = /^\s*([a-z][\w-]*)((?:\s+[\w-]+=[^\s:]+)*)\s*(:\s*|$)/, hr = (e) => {
	let t = Cr(e);
	return t?.tagName === "P" ? t : e;
}, gr = (e) => {
	let t = hr(e).firstChild;
	if (t?.nodeType !== Node.TEXT_NODE) return null;
	let n = mr.exec(t.textContent ?? "");
	if (!n || !Cn.includes(n[1]) || !n[3] && t.nextSibling) return null;
	let r = n[2].trim().split(/\s+/).filter(Boolean).map((e) => e.split("="));
	return {
		name: n[1],
		options: r,
		text: t,
		length: n[0].length
	};
}, _r = (e) => {
	if (e?.tagName !== "UL" && e?.tagName !== "OL") return null;
	let t = Array.from(e.children), n = t.map((e) => e.hasAttribute("data-annotation") ? null : gr(e));
	return !t.length || t.some((e, t) => !n[t] && !e.hasAttribute("data-annotation")) ? null : (t.forEach((e, t) => {
		let r = n[t], i = hr(e);
		if (i !== e && i.replaceWith(...i.childNodes), r) {
			e.setAttribute("data-annotation", r.name);
			for (let [t, n] of r.options) e.setAttribute(`data-${t}`, n);
			r.text.textContent = (r.text.textContent ?? "").slice(r.length);
		}
		e.children.length && Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.textContent?.trim()).forEach((e, t) => {
			let n = document.createElement("span");
			t === 0 && e instanceof HTMLElement && e.matches("em, i") ? (n.className = "tablechart-caption", n.append(...e.childNodes), e.replaceWith(n)) : e.nodeType === Node.TEXT_NODE && (n.textContent = (e.textContent ?? "").trim(), e.replaceWith(n));
		});
	}), e.classList.add("chart-annotations"), e);
}, vr = (e, t) => {
	for (let { name: n, value: r } of Array.from(e.attributes)) (n === "class" || ur(n)) && (t.setAttribute(n, r), e.removeAttribute(n));
}, yr = (e) => e.map((e) => {
	let t = e.closest("p"), n = fr(t) ? t : e;
	if (n.tagName !== "TABLE" && n.tagName !== "P") return n;
	let r = document.createElement("figure");
	vr(e, r), e.classList.length || e.removeAttribute("class");
	let i = n.tagName === "TABLE" ? n : null, a = n.previousElementSibling, o = n.nextElementSibling, s = i ? fr(a) ? a : fr(o) ? o : null : n;
	i && s === o && (o = o?.nextElementSibling ?? null);
	let c = o?.classList.contains("chart-annotations") ? o : _r(o);
	return n.replaceWith(r), s && r.append(pr(s)), i && r.append(i), c && r.append(c), lt?.log?.(`A ${i ? "table" : "caption"} with chart attributes was wrapped in a figure of its own`), r;
}), br = (e, t, n, r = document.createElement("table"), i = "Note") => {
	for (let e of r.querySelectorAll(":scope > tbody, :scope > tfoot, :scope > tr")) e.remove();
	let a = e.some((e) => e.note);
	if (!r.tHead && (t.length || n || a)) {
		let e = r.createTHead().insertRow(), i = document.createElement("th");
		i.textContent = n, e.append(i);
		for (let n of t) {
			let t = document.createElement("th");
			t.textContent = n, e.append(t);
		}
	}
	let o = document.createElement("tbody");
	r.append(o);
	for (let t of e) {
		let e = o.insertRow();
		t.kind === "total" && (e.dataset.kind = "total");
		let n = document.createElement("th");
		n.textContent = String(t.label ?? ""), t.short && (n.dataset.short = t.short), e.append(n);
		for (let n of t.values ?? [t.value ?? null]) e.insertCell().textContent = n === null ? "" : String(n);
		a && (e.insertCell().textContent = t.note ?? "");
	}
	let s = r.tHead?.rows[r.tHead.rows.length - 1];
	if (a && s && !s.querySelector("[data-note]")) {
		let t = Math.max(...e.map((e) => (e.values ?? [e.value]).length));
		for (; s.cells.length < t + 1;) s.append(document.createElement("th"));
		let n = document.createElement("th");
		n.dataset.note = "", n.textContent = i, s.append(n);
	}
	return r;
}, xr = (e) => {
	if (!e || typeof e != "object") return;
	let t = Object.entries(e), n = (e) => e === null || typeof e == "string" || typeof e == "number";
	if (t.length && t.every(([, e]) => n(e) || Array.isArray(e) && e.every(n))) return t.map(([e, t]) => Array.isArray(t) ? {
		label: e,
		values: t
	} : {
		label: e,
		value: t
	});
}, Sr = async (t) => {
	await Promise.all(t.filter((e) => e.hasAttribute("data-chart-src")).map(async (t) => {
		let n = t.getAttribute("data-chart-src"), r = Array.from(t.querySelectorAll("table")).find((e) => e.tHead) ?? null;
		for (let e of t.querySelectorAll("table")) e !== r && e.remove();
		try {
			let e = await fetch(n);
			if (!e.ok) throw Error(`${e.status} ${e.statusText}`);
			let i = await e.json(), a = Array.isArray(i) ? i : i?.rows ? Array.isArray(i.rows) ? i.rows : xr(i.rows) : xr(i);
			if (!Array.isArray(a)) throw Error("no rows in it: a list of rows, an object with rows, or names with their values");
			let o = br(a, Array.isArray(i?.series) ? i.series.map(String) : [], typeof i?.label == "string" ? i.label : "", r ?? void 0, typeof i?.note == "string" ? i.note : void 0);
			if (!r) {
				let e = t.querySelector(":scope > figcaption");
				e ? e.after(o) : t.prepend(o);
			}
			o.tHead || lt?.log?.(`The table from "${n}" has no header row, so a screen reader cannot name its columns.`), lt?.log?.(`Read ${a.length} rows from "${n}"`);
		} catch (t) {
			let r = window.location.protocol === "file:";
			console.warn(`[${e}] Could not read the chart data in "${n}": ${t.message}.` + (r ? " A page opened as a file cannot fetch files; open it from a server." : ""));
		}
	}));
}, Cr = (e) => {
	let t = Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
	return t.length === 1 && t[0] instanceof HTMLElement ? t[0] : null;
}, wr = "strong, b, span.total", Tr = (e) => {
	for (let t of e) {
		for (let e of t.querySelectorAll("tbody tr")) {
			let t = e.cells[0];
			if (t?.tagName !== "TD" || e.cells.length < 2) continue;
			let n = document.createElement("th");
			for (let { name: e, value: r } of Array.from(t.attributes)) n.setAttribute(e, r);
			n.append(...t.childNodes), t.replaceWith(n);
			for (let t = Cr(n); t?.matches(wr); t = Cr(n)) e.dataset.kind = "total", t.replaceWith(...t.childNodes);
		}
		let e = Array.from(t.querySelector("thead tr:last-child")?.children ?? []);
		for (let t of e.slice(1)) for (let e = Cr(t); e?.matches(wr); e = Cr(t)) t.setAttribute("data-kind", "focus"), e.replaceWith(...e.childNodes);
	}
}, Er = "data-chart-made", Dr = (e, t) => {
	let n = Number.parseFloat(e.dataset.chartEntrance ?? ""), r = Number.isFinite(n) ? n : t.entrance;
	return Math.min(Math.max(r, 0), 1);
}, Or = !1, kr = (e) => {
	let t = e.find((e) => e.tagName !== "FIGURE");
	!Or && t && (Or = !0, console.warn(`[tablechart] A chart is a <${t.tagName.toLowerCase()}>. Use a <figure> with a <figcaption>, so the chart has a title, also for screen readers.`, t));
}, Ar = async (e, t) => {
	let n = yr(e.filter((e) => !e.hasAttribute(Er) && e.tagName !== "TH"));
	kr(n), await Sr(n), Tr(n), _t(n, t.langattribute);
	for (let e of n) e.dispatchEvent(new CustomEvent("tablechart:table", { bubbles: !0 }));
	return n;
}, jr = `${o}-name`, Mr = [
	"top left",
	"top right",
	"bottom left",
	"bottom right"
], Nr = (e, t) => {
	if (!e) return null;
	if (e === "mean") return t.length ? t.reduce((e, t) => e + t, 0) / t.length : null;
	if (e === "median") {
		let e = [...t].sort((e, t) => e - t), n = e.length / 2;
		return e.length ? e.length % 2 ? e[Math.floor(n)] : (e[n - 1] + e[n]) / 2 : null;
	}
	let n = Number.parseFloat(e);
	return Number.isFinite(n) ? n : null;
}, Pr = {
	create(t, n) {
		for (let r of t.querySelectorAll("[data-corner]")) {
			let t = (r.getAttribute("data-corner") ?? "").toLowerCase().split(/\s+/), i = `${t.find((e) => e === "top" || e === "bottom")} ${t.find((e) => e === "left" || e === "right")}`;
			if (!Mr.includes(i)) {
				console.warn(`[${e}] A quadrant has a corner "${r.getAttribute("data-corner")}". It takes ${Mr.join(", ")}.`);
				continue;
			}
			let a = document.createElement("span");
			if (a.className = jr, a.dataset.corner = i, a.inert = !0, r.childElementCount) for (let e of Array.from(r.children)) a.append(e.cloneNode(!0));
			else a.textContent = (r.textContent ?? "").trim();
			for (let { name: e, value: t } of Array.from(r.attributes)) e !== "data-corner" && a.setAttribute(e, t);
			n.append(a);
		}
		return null;
	},
	draw(t, n, r) {
		let { frame: i, x: a, y: s, rows: c, series: l, height: u, unit: d, svg: f, plot: m, categories: h } = r;
		if (!i || !a) {
			console.warn(`[${e}] A quadrant works on a scatter chart, which has an axis across and an axis up.`);
			return;
		}
		let [g, _, v, y] = i, b = l.flatMap((e, t) => e.group ? [] : [t]), x = (e) => c.flatMap((t) => t.cells[b[e]] && !t.cells[b[e]].missing ? [t.cells[b[e]].value] : []), S = Nr(t.getAttribute("data-x"), x(0)), C = Nr(t.getAttribute("data-y"), x(1)), E = S === null ? g + v / 2 : Math.min(Math.max(a(S), g), g + v), D = C === null ? _ + y / 2 : Math.min(Math.max(s(C), _), _ + y), O = f.querySelector(`:scope > .${w}`);
		if (O) {
			let e = (e, t) => Math.abs(e - t) < d / 2, t = (O.getAttribute("d") ?? "").match(/M[^M]+/g) ?? [];
			O.setAttribute("d", t.filter((t) => {
				let [, n, r, i] = t.match(/M(-?[\d.]+),(-?[\d.]+)([HV])/) ?? [];
				return !(i === "V" && e(Number(n), E)) && !(i === "H" && e(Number(r), D));
			}).join(""));
		}
		f.insertBefore(M("path", {
			class: o,
			d: `M${j(E)},${j(_)}V${j(_ + y)}M${j(g)},${j(D)}H${j(g + v)}`
		}), f.querySelector(`:scope > .${p}`));
		let k = 6 * d, A = [];
		for (let e of m.querySelectorAll(`:scope > .${jr}`)) {
			let t = e.dataset.corner ?? "", n = t.includes("right"), r = t.includes("bottom"), i = n ? g + v - k : g + k, a = r ? _ + y - k : _ + k;
			F(e, i, a, T, u);
			let o = J(e).width * d, s = J(e).height * d;
			A.push([
				n ? i - o : i,
				r ? a - s : a,
				o,
				s
			]);
		}
		r.taken.push(...A);
		for (let e of h) {
			if (e.hidden || e.hasAttribute("data-left-out") || !e.style.left) continue;
			let t = Y(e, d, T, u, [0, 0]);
			A.some((e) => ue(e, t)) && e.setAttribute("data-left-out", "");
		}
	}
}, Fr = [
	"circle",
	"triangle",
	"square",
	"diamond"
], Ir = [
	"right",
	"left",
	"above",
	"below",
	"right",
	"left",
	"right",
	"left"
], Lr = (e) => {
	let t = e.flatMap((e, t) => e.group ? [] : [t]);
	return {
		x: t[0],
		y: t[1],
		size: t[2],
		group: e.findIndex((e) => e.group)
	};
}, Rr = (e, t) => t < 0 ? [] : [...new Set(e.map((e) => e.cells[t]?.raw ?? ""))], zr = (e, t, n) => e.cells[t]?.missing || e.cells[n]?.missing ? null : `${e.cells[t]?.value} ${e.cells[n]?.value}`, Br = {
	aspect: .62,
	categories: "beside",
	columns: !0,
	axes: !0,
	numbers: !1,
	annotations: { quadrant: Pr },
	text({ figure: e, plot: t, rows: n, series: r, config: i }) {
		let { x: a, y: o, size: s, group: c } = Lr(r), l = t.querySelector(":scope > .tablechart-categories")?.children ?? [], u = /* @__PURE__ */ new Map();
		n.forEach((e, t) => {
			let n = zr(e, a, o);
			n && (u.get(n)?.push(t) ?? u.set(n, [t]));
		});
		let p = (e) => s === void 0 ? 0 : Math.abs(n[e].cells[s]?.value ?? 0);
		for (let e of u.values()) {
			if (e.length < 2) continue;
			let t = e.reduce((e, t) => p(t) > p(e) ? t : e);
			for (let n of e) {
				let r = l[n];
				n === t ? r?.setAttribute("data-more", String(e.length - 1)) : r?.setAttribute("data-same", "");
			}
		}
		let m = Rr(n, c);
		if (m.length < 2 && s === void 0) return;
		let h = document.createElement("div");
		h.className = f, h.setAttribute("aria-hidden", "true"), h.inert = !0;
		let g = Array.from(e.querySelectorAll(`tbody tr > td:nth-of-type(${c + 1})`)), _ = (e, t) => {
			let n = P(d, h);
			return n.dataset.place = "legend", n.dataset.line = "none", n.textContent = e, t && i.langattribute && n.setAttribute(i.langattribute, t), n;
		};
		m.length > 1 && m.forEach((e, t) => {
			let n = i.langattribute ? g.find((t) => t.textContent?.trim() === e)?.getAttribute(i.langattribute) : null, r = _(e, n);
			r.dataset.marker = Fr[t % Fr.length], r.style.setProperty("--n", String(t)), r.style.setProperty("--palette", `var(--tablechart-color-${t + 1})`);
		}), s !== void 0 && (_(r[s].name, r[s].key).dataset.marker = "size"), t.after(h);
	},
	draw(e) {
		let { rows: t, series: n, x: r, y: i, frame: a, unit: o, svg: s, categories: c, height: l, config: u, plot: d } = e;
		if (!r || !a) return;
		let f = Lr(n), m = Rr(t, f.group), h = m.length > 1, g = (e.length("--tablechart-marker-size", "10px") ?? 10 * o) / 2, _ = (e.length("--tablechart-bubble-max", "24px") ?? 24 * o) / 2, v = (e.length("--tablechart-bubble-min", "") ?? g * 1.2) / 2, y = (e) => f.size === void 0 ? void 0 : e.cells[f.size], b = G(t.map((e) => Math.abs(y(e)?.value ?? 0))), x = t.flatMap((e, t) => {
			let n = e.cells[f.x], a = e.cells[f.y];
			if (!n || !a || n.missing || a.missing) return [];
			let o = y(e), s = o && !o.missing && b > 0 ? Math.max(v, Math.sqrt(Math.abs(o.value) / b) * _) : g, c = h ? m.indexOf(e.cells[f.group]?.raw ?? "") : -1;
			return [{
				i: t,
				px: r(n.value),
				py: i(a.value),
				r: s,
				g: c
			}];
		}), S = Math.min(x.length - 1, 6);
		d.style.setProperty("--count", String(S + 1));
		let C = new Map([...x].sort((e, t) => e.px - t.px || e.i - t.i).map((e, t) => [e.i, S ? j(t * S / (x.length - 1)) : 0])), w = [...x].sort((e, t) => t.r - e.r || e.i - t.i);
		for (let e of w) {
			let t = h ? Fr[e.g % Fr.length] : "circle";
			s.appendChild(Z(t, e.px, e.py, e.r, {
				class: p,
				"data-row": e.i + 1,
				"data-marker": t,
				style: `--i:${C.get(e.i)}; ${h ? `--n:${e.g}; --palette:var(--tablechart-color-${e.g + 1})` : ""}`
			}));
		}
		let E = d.parentElement?.getAttribute("data-chart-names"), D = E == null ? u.names : E !== "false", O = 4 * o, k = [
			a[0] + 1.5 * O,
			a[1],
			a[2] - 1.5 * O,
			a[3] - 1.5 * O
		], [A, M, N, P] = k, I = w.map(({ i: e, px: t, py: n, r }) => {
			if (c[e].hasAttribute("data-same")) return [];
			let { width: i, height: a } = J(c[e]), s = i * o, l = a * o, u = l * .1, d = r * .7 + O / 2, f = (e, t) => [
				Math.max(A, Math.min(e, A + N - s)),
				Math.max(M, Math.min(t, M + P - l)) + u,
				s,
				l - 2 * u
			];
			return [
				f(t + r + O, n - l / 2),
				f(t - r - O - s, n - l / 2),
				f(t - s / 2, n - r - O - l),
				f(t - s / 2, n + r + O),
				f(t + d, n - d - l),
				f(t - d - s, n - d - l),
				f(t + d, n + d),
				f(t - d - s, n + d)
			];
		}), L = D ? fe(I, x.map(({ px: e, py: t, r: n }) => [
			e - n,
			t - n,
			2 * n,
			2 * n
		]), k) : w.map(() => null);
		for (let e of c) e.hidden = !0, e.dataset.missing = "";
		w.forEach((e, t) => {
			let n = c[e.i], r = L[t];
			if (n.hidden = !1, delete n.dataset.missing, n.style.setProperty("--i", String(C.get(e.i))), n.toggleAttribute("data-left-out", r === null), r === null) return;
			n.dataset.side = Ir[r];
			let [i, a, , s] = I[t][r];
			F(n, i, a - (J(n).height * o - s) / 2, T, l);
		}), e.rowAt = (e, t) => {
			let n = null, r = 6 * o;
			for (let i of x) {
				let a = Math.max(Math.hypot(i.px - e * o, i.py - t * o) - i.r, 0);
				(a < r || a === r && n && i.r < n.r) && (r = a, n = i);
			}
			return n ? n.i : null;
		};
	},
	tooltip(e, t) {
		let { x: n, y: r } = Lr(e.series), i = zr(e.rows[t], n, r), a = e.rows.flatMap((e, a) => a === t || i !== null && zr(e, n, r) === i ? [a] : []), o = a.filter((t) => e.categories[t]?.hasAttribute("data-more"));
		return [...o, ...a.filter((e) => !o.includes(e))].map((t) => ({
			name: e.categories[t]?.textContent ?? "",
			value: ""
		}));
	}
}, Vr = Object.defineProperty, Hr = (e, t) => {
	let n = {};
	for (var r in e) Vr(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || Vr(n, Symbol.toStringTag, { value: "Module" }), n;
}, Ur = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, Wr = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), Gr = (...e) => {
	let t = {};
	for (let n of e) if (Ur(n)) for (let e of Object.keys(n)) {
		if (Wr.has(e)) continue;
		let r = n[e];
		t[e] = Ur(r) ? Gr(t[e], r) : r;
	}
	return t;
}, Kr = [
	".js",
	".min.js",
	".mjs"
], qr = (() => {
	let e = import.meta;
	if (typeof e?.url == "string" && e.url !== "") return e.url;
	let t = typeof document < "u" ? document.currentScript : null;
	return t && "src" in t && t.src ? t.src : "";
})(), Jr = (e) => {
	let t = e.lastIndexOf("/");
	return t === -1 ? "" : e.slice(0, t + 1);
}, Yr = (e) => {
	let t = e.split(/[?#]/)[0];
	return t.slice(t.lastIndexOf("/") + 1);
}, Xr = (e, t) => Kr.some((n) => e === `${t}${n}`), Zr = [
	/\/@fs\//,
	/\/@id\//,
	/\/\.vite\/deps\//,
	/[?&][vt]=/
], Qr = (e) => Zr.some((t) => t.test(e)), $r = (e) => {
	if (typeof document < "u") {
		let t = Kr.map((t) => `script[src$="${e}${t}"]`).join(", "), n = document.querySelector(t)?.getAttribute("src");
		if (n) return { directory: Jr(n) };
	}
	return qr && !Qr(qr) && Xr(Yr(qr), e) ? { directory: Jr(qr) } : { directory: null };
}, ei = (e) => $r(e).directory !== null, ti = /* @__PURE__ */ new Map(), ni = (e = "") => {
	let t = ti.get(e);
	if (t) return t;
	let n = typeof window < "u", r = typeof document < "u", i = import.meta, a = !1;
	try {
		a = typeof module < "u" && !!module?.hot;
	} catch {}
	let o = !1;
	try {
		o = !!i?.hot;
	} catch {}
	let s = a || o, c = !1;
	try {
		c = i?.env?.DEV === !0;
	} catch {}
	let l = e !== "" && ei(e), u = {
		hasResolvableSource: l,
		hasWindow: n,
		hasDocument: r,
		isBundled: !l,
		isDevelopment: s || c,
		hasHMR: s,
		isViteDev: c
	};
	return ti.set(e, u), u;
}, ri = class {
	defaultConfig;
	pluginInit;
	pluginId;
	mergedConfig = null;
	userConfigData = null;
	data = {};
	constructor(e, t, n) {
		typeof e == "string" ? (this.pluginId = e, this.pluginInit = t, this.defaultConfig = n || {}) : (this.pluginId = e.id, this.pluginInit = e.init, this.defaultConfig = e.defaultConfig || {});
	}
	initializeConfig(e) {
		let t = this.defaultConfig, n = e.getConfig()[this.pluginId] || {};
		this.userConfigData = n, this.mergedConfig = Gr(t, n);
	}
	getCurrentConfig() {
		if (!this.mergedConfig) throw Error("Plugin configuration has not been initialized");
		return this.mergedConfig;
	}
	getData() {
		return Object.keys(this.data).length > 0 ? this.data : void 0;
	}
	get userConfig() {
		return this.userConfigData || {};
	}
	getEnvironmentInfo = () => ni(this.pluginId);
	init(e) {
		if (this.initializeConfig(e), this.pluginInit) return this.pluginInit(this, e, this.getCurrentConfig());
	}
	createInterface(e = {}) {
		return {
			id: this.pluginId,
			init: (e) => this.init(e),
			getConfig: () => this.getCurrentConfig(),
			getData: () => this.getData(),
			...e
		};
	}
}, ii = "data-css-id", ai = (e, t) => new Promise((n, r) => {
	let i = document.createElement("link");
	i.rel = "stylesheet", i.href = t, i.setAttribute(ii, e);
	let a = setTimeout(() => {
		i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Timeout loading CSS from: ${t}`));
	}, 5e3);
	i.onload = () => {
		clearTimeout(a), n();
	}, i.onerror = () => {
		clearTimeout(a), i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Failed to load CSS from: ${t}`));
	}, document.head.appendChild(i);
}), oi = (e) => document.querySelectorAll(`[${ii}="${e}"]`).length > 0, si = 1e4, ci = (e) => new Promise((t) => {
	if (li(e)) return t(!0);
	if (typeof MutationObserver > "u") return t(!1);
	let n = !1, r = (e) => {
		n || (n = !0, i.disconnect(), clearTimeout(o), window.removeEventListener("load", a), t(e));
	}, i = new MutationObserver(() => {
		li(e) && r(!0);
	});
	i.observe(document.documentElement, {
		childList: !0,
		subtree: !0,
		attributeFilter: ["href", "rel"]
	});
	let a = () => requestAnimationFrame(() => r(li(e)));
	document.readyState === "complete" ? a() : window.addEventListener("load", a, { once: !0 });
	let o = setTimeout(() => r(li(e)), si);
}), li = (e) => {
	if (oi(e)) return !0;
	try {
		return window.getComputedStyle(document.documentElement).getPropertyValue(`--cssimported-${e}`).trim() !== "";
	} catch {
		return !1;
	}
}, ui = ((e) => new Proxy(e, { get: (e, t) => {
	if (t in e) return e[t];
	let n = t.toString();
	if (typeof console[n] == "function") return (...t) => {
		e.debugLog(n, ...t);
	};
} }))(new class {
	debugMode = !1;
	label = "DEBUG";
	groupDepth = 0;
	pending = null;
	emit(e, t) {
		if (this.pending) {
			this.pending.push([e, t]);
			return;
		}
		let n = typeof e == "function" ? e : console[e];
		typeof n == "function" && n.call(console, ...t);
	}
	flush() {
		let e = this.pending;
		if (this.pending = null, e) for (let [t, n] of e) this.emit(t, n);
	}
	initialize(e, t = "DEBUG") {
		this.debugMode = e, this.label = t;
	}
	group = (...e) => {
		this.debugMode && this.groupDepth === 0 && !this.pending && (this.pending = []), this.debugLog("group", ...e), this.groupDepth++;
	};
	groupCollapsed = (...e) => {
		this.debugMode && this.groupDepth === 0 && !this.pending && (this.pending = []), this.debugLog("groupCollapsed", ...e), this.groupDepth++;
	};
	groupEnd = () => {
		this.groupDepth > 0 && (this.groupDepth--, this.debugLog("groupEnd"), this.groupDepth === 0 && this.flush());
	};
	error = (...e) => {
		let t = this.debugMode;
		this.debugMode = !0, this.formatAndLog(console.error, e), this.debugMode = t;
	};
	table = (e, t, n) => {
		if (this.debugMode) try {
			typeof e == "string" && t !== void 0 && typeof t != "string" ? (this.groupDepth === 0 ? this.emit("log", [`[${this.label}]: ${e}`]) : this.emit("log", [e]), n ? this.emit("table", [t, n]) : this.emit("table", [t])) : (this.groupDepth === 0 && this.emit("log", [`[${this.label}]: Table data`]), typeof t == "object" && Array.isArray(t) ? this.emit("table", [e, t]) : this.emit("table", [e]));
		} catch (t) {
			this.emit("error", [`[${this.label}]: Error showing table:`, t]), this.emit("log", [`[${this.label}]: Raw data:`, e]);
		}
	};
	formatAndLog = (e, t) => {
		if (this.debugMode) try {
			this.groupDepth > 0 ? this.emit(e, t) : t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]);
		} catch (e) {
			this.emit("error", [`[${this.label}]: Error in logging:`, e]), this.emit("log", [`[${this.label}]: Original log data:`, ...t]);
		}
	};
	debugLog(e, ...t) {
		let n = console[e];
		!this.debugMode && e !== "error" || typeof n != "function" || (e === "group" || e === "groupCollapsed" ? t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]) : e === "groupEnd" ? this.emit(e, []) : e === "table" ? t.length === 1 ? this.table(t[0]) : t.length === 2 ? (t[0], this.table(t[0], t[1])) : t.length >= 3 && this.table(t[0], t[1], t[2]) : this.groupDepth > 0 ? this.emit(e, t) : t.length > 0 && typeof t[0] == "string" ? this.emit(e, [`[${this.label}]: ${t[0]}`, ...t.slice(1)]) : this.emit(e, [`[${this.label}]:`, ...t]));
	}
}()), di = /* @__PURE__ */ new Set(), fi = (e, t) => {
	let n = `${e}::${t}`;
	di.has(n) || (di.add(n), console.warn(`[${e}] ${t}`));
}, pi = (e) => [`dist/plugin/${e}/${e}.css`, `plugin/${e}/${e}.css`], mi = (e) => typeof e == "string" && e.trim() !== "", hi = async (e, t) => {
	let { cssautoload: n, csspath: r, debug: i = !1 } = t;
	if (n === !1 || r === !1) return i && console.log(`[${e}] CSS loading is switched off`), { status: "skipped" };
	if (mi(r)) {
		let t = r.trim(), n = li(e), a = n && !!document.querySelector(`[data-css-id="${e}"]`);
		try {
			return await ai(e, t), i && console.log(`[${e}] CSS loaded from: ${t}`), n && fi(e, `Loaded CSS from ${t}, but a stylesheet for this plugin was already on the page (${a ? "a tagged <link>" : "an import or inline <style>"}) — csspath adds one, it cannot remove one. Both are live and the cascade decides. Remove the other import or <link>, or drop csspath.`), {
				status: "loaded",
				path: t
			};
		} catch {
			return console.warn(`[${e}] Could not load CSS from: ${t}`), {
				status: "failed",
				path: t
			};
		}
	}
	if (li(e)) return i && console.log(`[${e}] CSS is already imported, skipping`), { status: "present" };
	let { directory: a } = $r(e);
	if (a !== null || n === !0) {
		let t = [...a === null ? [] : [`${a}${e}.css`], ...pi(e)].filter((e, t, n) => n.indexOf(e) === t);
		for (let n of t) try {
			return await ai(e, n), i && console.log(`[${e}] CSS loaded from: ${n}`), {
				status: "loaded",
				path: n
			};
		} catch {
			i && console.log(`[${e}] No CSS at: ${n}`);
		}
		return console.warn(`[${e}] Could not load CSS. Tried: ${t.join(", ")}. Import the stylesheet yourself, or set csspath to where it is.`), { status: "failed" };
	}
	return ci(e).then((t) => {
		t || fi(e, `CSS could not be autoloaded here, because the plugin is part of a bundle. Import it once in your own code: import 'reveal.js-${e}/${e}.css'`);
	}), { status: "advised" };
};
async function gi(e, t) {
	if ("getEnvironmentInfo" in e && t) {
		let n = e, r = n.userConfig, i = "cssautoload" in r && r.cssautoload !== "auto" ? t.cssautoload : void 0;
		return hi(n.pluginId, {
			...t,
			cssautoload: i
		});
	}
	let { id: n, cssautoload: r, csspath: i, debug: a } = e;
	return hi(n, {
		cssautoload: r === "auto" ? void 0 : r,
		csspath: i,
		debug: a
	});
}
var _i = /* @__PURE__ */ Hr({
	ENTRANCE_ATTRIBUTE: () => bi,
	IN_EVENT: () => yi,
	SHOWN_EVENT: () => vi,
	announce: () => Oi,
	markPending: () => Di,
	pendingAround: () => Ai,
	reset: () => ki,
	stateOf: () => wi,
	whenShown: () => ji
}), vi = "entranceshown", yi = "entrancein", bi = "data-entrance", xi = {
	pending: 0,
	shown: 1,
	in: 2
}, Si = Symbol.for("reveal.js-plugintoolkit.entranceTimers"), Ci = () => typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function wi(e) {
	let t = e.getAttribute(bi);
	return t === "pending" || t === "shown" || t === "in" ? t : null;
}
function Ti(e, t) {
	if (e.setAttribute(bi, t), t === "pending") return;
	let n = {
		element: e,
		state: t
	};
	e.dispatchEvent(new CustomEvent(t === "shown" ? vi : yi, {
		bubbles: !0,
		detail: n
	}));
}
function Ei(e) {
	for (let t of e[Si] ?? []) window.clearTimeout(t);
	delete e[Si];
}
function Di(e) {
	Ei(e), Ti(e, "pending");
}
function Oi(e, t) {
	Ei(e);
	let n = Math.max(0, t.delay ?? 0), r = Math.max(0, t.duration), i = Number.parseFloat(e.dataset.entranceAt ?? ""), a = Number.isFinite(i) ? Math.min(1, Math.max(0, i)) : .5;
	Ti(e, "pending"), e[Si] = [window.setTimeout(() => Ti(e, "shown"), n + r * a), window.setTimeout(() => {
		wi(e) === "pending" && Ti(e, "shown"), Ti(e, "in"), delete e[Si];
	}, n + r)];
}
function ki(e) {
	Di(e);
}
function Ai(e, t = "shown") {
	let n = [];
	for (let r = e; r && r.tagName !== "SECTION"; r = r.parentElement) {
		let e = wi(r);
		e && xi[e] < xi[t] && n.push(r);
	}
	return n;
}
function ji(e, t = "shown", n) {
	if (n?.aborted) return Promise.resolve(!1);
	if (Ci()) return Promise.resolve(!0);
	let r = Ai(e, t);
	return r.length ? new Promise((i) => {
		let a = () => {
			Ai(e, t).length || (s(), i(!0));
		}, o = () => {
			s(), i(!1);
		}, s = () => {
			for (let e of r) e.removeEventListener(vi, a), e.removeEventListener(yi, a);
			n?.removeEventListener("abort", o);
		};
		for (let e of r) e.addEventListener(vi, a), e.addEventListener(yi, a);
		n?.addEventListener("abort", o);
	}) : Promise.resolve(!0);
}
// src/plugin/js/config.ts
var Mi = "tablechart", Ni = "tablechart-steps", Pi = [
	"together",
	"delay",
	"after"
], Fi = {
	...E,
	controls: !1,
	replay: !0,
	sequence: "together",
	sequencedelay: 0,
	buildonload: !0,
	cssautoload: !0,
	csspath: ""
}, Ii = "em, i, .fragment", Li = (e, t) => {
	e.setAttribute("data-fragment", "");
	let n = t.getAttribute("data-fragment-index");
	n !== null && e.setAttribute("data-fragment-index", n), t.classList.remove("fragment"), t.removeAttribute("data-fragment-index"), t.classList.length || t.removeAttribute("class");
}, Ri = (e) => {
	let t = Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
	return t.length === 1 && t[0] instanceof Element ? t[0] : null;
}, zi = (e) => {
	let t = [...Array.from(e.querySelectorAll("tbody tr")).map((e) => ({
		owner: e,
		cells: Array.from(e.children)
	})), ...Array.from(e.querySelector("thead tr:last-child")?.children ?? []).slice(1).map((e) => ({
		owner: e,
		cells: [e]
	}))];
	for (let { owner: e, cells: n } of t) {
		for (let t of n) t.classList.contains("fragment") && Li(e, t);
		let t = n[0];
		if (t) for (let n = Ri(t); n?.matches(Ii); n = Ri(t)) Li(e, n), n.replaceWith(...n.childNodes);
	}
}, Bi = (e, t) => {
	if (!t.length) return;
	let n = document.createElement("span");
	n.className = Ni, n.setAttribute("aria-hidden", "true");
	for (let e of t) {
		let t = document.createElement("span");
		t.className = "fragment", e !== null && t.setAttribute("data-fragment-index", e), n.appendChild(t);
	}
	e.appendChild(n);
}, Vi = (e) => {
	let t = e.querySelectorAll(`:scope > .${Ni} > .fragment`);
	if (!t.length) return null;
	let n = 0;
	for (let e of t) e.classList.contains("visible") && n++;
	return n;
}, Hi = "tablechart-measuring", { pendingAround: Ui, whenShown: Wi } = _i;
xn("scatter", Br);
var Gi = (e) => {
	for (let t = e.parentElement; t && t.tagName !== "SECTION"; t = t.parentElement) if (t.dataset.entrance) return !0;
	return !1;
}, Ki = (e) => Math.max(0, ...getComputedStyle(e ?? document.body).transitionDuration.split(",").map((e) => Number.parseFloat(e) * 1e3 || 0)), qi = async (e, t, n) => {
	let r = t.getConfig(), i = r.view === "print" || /print-pdf/gi.test(window.location.search);
	ui && (n.debug || r.debug) && (ui.initialize(!0, Mi), ui.log("Tablechart debugging enabled."));
	let a = t.getViewportElement() ?? document.body, o = Array.from(a.querySelectorAll(n.selector));
	if (n.tooltipparent ??= a.querySelector(".slides"), !o.length) return;
	n.langattribute = r.internation?.langattribute || n.langattribute;
	let s = /* @__PURE__ */ new Map();
	for (let e of o) {
		let t = e.closest("section") ?? a;
		s.set(t, [...s.get(t) ?? [], e]);
	}
	let c = (await Promise.all([...s.values()].map((e) => Ar(e, n)))).flat();
	for (let e of c) getComputedStyle(e).getPropertyValue("--tablechart-tooltip-surface").trim() || e.style.setProperty("--tablechart-tooltip-surface", "oklch(from var(--tablechart-surface, var(--_surface, Canvas)) calc(l + 0.06) c h)");
	let l = n.animate && !i;
	if (l) for (let e of c) zi(e);
	let u = c.map((e) => zn(e, l ? n : {
		...n,
		animate: !1
	})).filter((e) => e !== null);
	for (let e of u) e.plan && Bi(e.figure, e.plan.indexes);
	for (let { figure: e } of u) {
		let t = e.querySelector(":scope > figcaption");
		if (!t?.id || t.dataset.name) continue;
		let n = t.parentElement?.closest("[id], [data-name]"), r = n?.dataset.name || n?.id;
		r && (t.dataset.name = r);
	}
	await gi(e, n);
	let d = () => {
		a.classList.add(Hi), t.layout(), a.classList.remove(Hi);
	};
	window.addEventListener("load", d, { once: !0 });
	let f = !1;
	t.on("ready", () => {
		f = !0;
	});
	let p = !1, m = !1, h = () => {
		f && !p && (y ? (p = !0, requestAnimationFrame(() => {
			p = !1, d();
		})) : m = !0);
	}, g = (e) => {
		if (!e.figure.closest("section")?.classList.contains("present")) return !1;
		let t = e.figure.closest(".fragment");
		return !t || t.classList.contains("visible");
	}, _ = /* @__PURE__ */ new WeakMap(), y = !0, b = !0, S = window.matchMedia("(prefers-reduced-motion: reduce)"), C = (e) => {
		let t = e.figure.closest("[data-chart-sequence]"), r = t?.dataset.chartSequence, i = n.sequence;
		r && Pi.includes(r) ? i = r : r && console.warn(`Tablechart: data-chart-sequence="${r}" is not one of ${Pi.join(", ")}.`);
		let a = Number.parseFloat(t?.dataset.chartDelay ?? "");
		return {
			group: t ?? e.figure.closest("section"),
			mode: S.matches ? "together" : i,
			delay: Number.isFinite(a) ? a : n.sequencedelay
		};
	}, w = /* @__PURE__ */ new Map(), T = (e) => new Promise((t) => setTimeout(t, e)), E = async (e) => {
		await new Promise(requestAnimationFrame), await Promise.allSettled(e.getAnimations({ subtree: !0 }).map((e) => e.finished));
	}, D = async (e) => {
		if (S.matches) return;
		if (Ui(e.figure, "shown").length) {
			await Wi(e.figure, "shown");
			return;
		}
		await new Promise(requestAnimationFrame);
		let t = e.figure.getAnimations().filter((e) => e instanceof CSSAnimation);
		for (let n = e.figure.parentElement; n && n.tagName !== "SECTION"; n = n.parentElement) t.push(...n.getAnimations());
		let r = 0;
		for (let i of t) {
			let t = i.effect?.getComputedTiming(), a = Number(t?.activeDuration ?? 0);
			if (!t || !Number.isFinite(a)) continue;
			let o = Number(t.delay ?? 0) + a * Dr(e.figure, n);
			r = Math.max(r, o - Number(i.currentTime ?? 0));
		}
		r > 0 && await T(r);
	}, O = async (e, t, n) => {
		let r = { live: !0 };
		for (let t of e) w.set(t, r);
		if (!(t !== "together" && e.some((e) => Gi(e.figure)) && (await Promise.all(e.map((e) => Wi(e.figure, "in"))), !r.live))) for (let [i, a] of e.entries()) {
			if (i > 0 && (t === "after" && await E(e[i - 1].figure), n && await T(n)), await D(a), !r.live) return;
			a.figure.classList.remove(x), tr(a, !0);
		}
	}, k = () => {
		let e = /* @__PURE__ */ new Map();
		for (let t of u) {
			let r = Vi(t.figure);
			if (r !== null && Kt(t, r), !(_.has(t) && g(t))) {
				let e = t.figure.classList.contains(v);
				if (e && !n.replay && !t.plan) continue;
				let r = w.get(t);
				r && (r.live = !1), w.delete(t), tr(t, !1, e && !t.figure.closest("section")?.classList.contains("present")), t.figure.classList.toggle(x, C(t).mode !== "together" && !Gi(t.figure));
				continue;
			}
			if (t.figure.classList.contains("is-shown") || w.has(t)) continue;
			if (b && !n.buildonload && !Gi(t.figure)) {
				t.figure.classList.remove(x), tr(t, !0, !0);
				continue;
			}
			let { group: i, mode: a, delay: o } = C(t);
			if (a === "together" || !i) {
				t.figure.classList.remove(x), O([t], "together", 0);
				continue;
			}
			Gi(t.figure) || t.figure.classList.add(x);
			let s = e.get(i) ?? {
				mode: a,
				delay: o,
				charts: []
			};
			s.charts.push(t), e.set(i, s);
		}
		for (let { mode: t, delay: n, charts: r } of e.values()) O(r, t, n);
	}, A = !1, j = () => {
		A || (A = !0, requestAnimationFrame(() => {
			A = !1, k();
		}));
	}, M = (e) => {
		let t = e.plot.clientWidth;
		if (!t || t === _.get(e)) return;
		let r = !_.has(e), a = e.figure.offsetHeight;
		Qn(e, n) && (_.set(e, t), r && (sr(e.figure), lr(e.figure)), e.figure.offsetHeight !== a && h(), i && tr(e, !0), r && n.animate && y && j());
	};
	for (let e of u) {
		M(e);
		let t = !1, n = e.figure.offsetHeight;
		new ResizeObserver(() => {
			t || (t = !0, requestAnimationFrame(() => {
				t = !1, M(e), e.figure.offsetHeight !== n && (n = e.figure.offsetHeight, h());
			}));
		}).observe(e.figure);
	}
	if (new MutationObserver(() => {
		for (let e of u) $n(e, n);
		requestAnimationFrame(() => requestAnimationFrame(() => {
			for (let e of u) _.delete(e), M(e);
		}));
	}).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["lang"]
	}), n.animate) {
		let e, n = () => {
			clearTimeout(e), y = !0, m && (m = !1, h()), k();
		};
		t.on("slidetransitionend", async () => {
			let e = t.getCurrentSlide(), r = [e, e?.parentElement?.matches("section.stack") ? e.parentElement : null].flatMap((e) => e ? e.getAnimations() : []).filter((e) => e.playState === "running");
			await Promise.all(r.map((e) => e.finished.catch(() => void 0))), t.getCurrentSlide() === e && n();
		}), t.on("slidechanged", () => {
			f && (b = !1), y = !1, clearTimeout(e), e = setTimeout(n, Ki(t.getCurrentSlide()) + 50);
		}), t.on("ready", n);
		let r = () => {
			b = !1, k();
		};
		t.on("fragmentshown", r), t.on("fragmenthidden", r), k();
	}
	ui?.log?.(`Tablechart started ${u.length} chart(s).`);
}, Ji = () => new ri(Mi, qi, Fi).createInterface();
export { Ji as default };
