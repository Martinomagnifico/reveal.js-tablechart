 /*****************************************************************
 *
 * reveal.js-tablechart for Reveal.js 
 * Version 2.0.2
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
var e = "tablechart", t = [
	"bordercolor",
	"linehalos",
	"markerhalos",
	"texthalos",
	"textcolor"
], n = "tablechart-sr", r = "tablechart-caption", i = "is-shown", a = "is-built", o = "tablechart-controls", s = "tablechart-crop", c = "Showing the last {shown} of {rows} rows. The table still contains all rows.", l = 1e3, u = {
	selector: "[data-chart]",
	aspect: .38,
	barfill: .58,
	ringfill: .42,
	animate: !0,
	entrance: .5,
	namesEntrance: "together",
	labels: "outside",
	values: "auto",
	ticks: !0,
	shape: "straight",
	legend: !1,
	legendPlace: "below",
	axis: !1,
	grid: !1,
	names: !0,
	autocontrast: !0,
	checks: !0,
	patterns: !1,
	tooltip: "auto",
	tooltipparent: null,
	touchdrag: !0,
	table: "never",
	tablelimit: 15,
	lines: null,
	summary: "auto",
	totallabel: "Total",
	keyslabel: "Chart. The arrow keys show the values of each row; the table has all values.",
	croptext: c,
	controls: !0,
	previouslabel: "Previous",
	nextlabel: "Next",
	stephint: "step of the chart",
	threshold: .5,
	replay: !1,
	watch: !0,
	langattribute: "data-i18n",
	transforms: {},
	transform: null,
	loaderror: "The data for this chart could not be loaded.",
	menu: !1,
	menulabels: {}
}, d = (e) => {
	for (let t = e.firstElementChild; t; t = t.nextElementSibling) if (t.tagName === "TABLE") return t;
	return Array.from(e.querySelectorAll("table")).find((e) => !e.closest(".chart-summary")) ?? null;
}, f = (e) => {
	let t = 0;
	for (let n of Array.from(e?.tBodies ?? [])) t += n.rows.length;
	return t;
}, p = (e) => {
	let t = 0;
	for (let n = e?.firstElementChild; n; n = n.nextElementSibling) n.tagName === "TD" && t++;
	return t;
}, m = {
	enabled: !1,
	log(...e) {
		m.enabled && console.log("[tablechart]", ...e);
	},
	timed(t, n, r) {
		if (!m.enabled) return r();
		let i = performance.now(), a = r(), o = performance.now() - i, s = d(n)?.querySelectorAll("tbody tr").length ?? 0;
		return o > 50 ? console.warn(`[${e}] ${t} took ${o.toFixed(1)} ms for ${s} rows, more than 50 ms.`, n) : m.log(`${t} took ${o.toFixed(1)} ms for ${s} rows.`, n), a;
	}
}, h = [], g = /^(.*?)(-?\d+(?:[.,]\d+)?)(.*)$/, _ = (e) => {
	let t = e.length;
	if (!t) return !1;
	let n = +(e.charCodeAt(0) === 45);
	if (n >= t) return !1;
	let r = !1, i = !1;
	for (; n < t; n++) {
		let a = e.charCodeAt(n);
		if (a >= 48 && a <= 57) r = !0;
		else if (a === 46 && !i && r && n + 1 < t) i = !0, r = !1;
		else return !1;
	}
	return r;
}, v = (e) => {
	if (_(e)) return {
		raw: e,
		number: e,
		prefix: "",
		suffix: "",
		missing: !1,
		value: Number(e)
	};
	let t = g.exec(e);
	return {
		raw: e,
		number: t?.[2] ?? "",
		prefix: t?.[1] ?? "",
		suffix: t?.[3] ?? "",
		missing: !t,
		value: t ? Number.parseFloat(t[2].replace(",", ".")) : 0
	};
}, y = (e) => v((e?.textContent || "").trim()), b = (e) => Array.from(d(e)?.querySelector("thead tr:last-child")?.children ?? []).slice(1).flatMap((e, t) => e.hasAttribute("data-note") ? [t] : []), x = (e) => Math.max(1, p(d(e)?.tBodies[0]?.rows[0]) - b(e).length), S = (e, t) => {
	let n = b(e), r = d(e)?.querySelectorAll("tbody tr")[t]?.querySelectorAll("td") ?? [];
	return n.map((e) => r[e]).find((e) => e?.textContent?.trim()) ?? null;
}, C = (e, t = "data-i18n") => {
	let n = d(e);
	if (!n) return [];
	let r = b(e), i = r.length ? new Set(r) : null, a = [], o = 0;
	for (let e = 0; e < n.tBodies.length; e++) {
		let r = n.tBodies[e].rows;
		for (let e = 0; e < r.length; e++) {
			let n = r[e], s = null, c = null, l = null, u = [], d = 0;
			for (let e = n.firstElementChild; e; e = e.nextElementSibling) {
				let t = e.tagName;
				t === "TH" ? s ||= e : t === "TD" && (c ||= e, i?.has(d) ? !l && e.textContent?.trim() && (l = e) : u.push(y(e)), d++);
			}
			u.length || u.push(y(null));
			let f = n.hasAttributes(), p = f && n.getAttribute("data-kind") === "total", m = s !== null && s.hasAttributes(), g = u[0];
			a.push({
				raw: g.raw,
				number: g.number,
				prefix: g.prefix,
				suffix: g.suffix,
				missing: g.missing,
				value: g.value,
				label: (s?.textContent || "").trim(),
				note: l ? l.textContent.trim() : null,
				noteKey: t && l?.getAttribute(t) || null,
				short: m && s.getAttribute("data-short") || null,
				pinned: f && n.getAttribute("data-value") === "show",
				key: t && m && s.getAttribute(t) || null,
				cells: u,
				classes: n.className ? Array.from(n.classList) : h,
				isTotal: p,
				sums: p && !!c && (c.hasAttribute("data-chart-total") || c.textContent?.trim() === "{total}"),
				slot: o++
			});
		}
	}
	return a;
}, w = (e) => Array.from(d(e)?.querySelector("thead tr:last-child")?.children ?? []).slice(1).filter((e) => !e.hasAttribute("data-note")), T = (e) => e === "dashed" || e === "dotted" || e === "dash-dot" ? e : null, E = (e) => e === "left" || e === "middle" ? e : "right", D = (e, t, n = "data-i18n") => {
	let r = w(e);
	return Array.from({ length: Math.max(1, t) }, (e, t) => {
		let i = r[t];
		return {
			name: (i?.textContent || "").trim(),
			key: n && i?.getAttribute(n) || null,
			focus: i?.getAttribute("data-kind") === "focus",
			marker: i?.getAttribute("data-marker") ?? null,
			pattern: i?.getAttribute("data-pattern") ?? null,
			line: T(i?.getAttribute("data-line")),
			group: !!i?.hasAttribute("data-group"),
			chart: i?.getAttribute("data-chart") === "line" ? "line" : null,
			axis: i?.getAttribute("data-axis") === "right" ? "right" : "left",
			side: E(i?.getAttribute("data-side"))
		};
	});
}, O = (t, n) => {
	if (!n) return;
	let r = /* @__PURE__ */ new Map();
	for (let i of t) {
		let t = i.getAttribute("data-chart-keys") || null;
		if (!t) continue;
		if (r.has(t)) {
			let n = r.get(t) + 1;
			r.set(t, n), console.warn(`[${e}] Two charts have data-chart-keys="${t}", so this one uses "${t}-${n}" to keep their translations apart.`), t = `${t}-${n}`;
		} else r.set(t, 1);
		d(i)?.querySelectorAll("tbody th").forEach((e, r) => {
			e.getAttribute(n) || e.setAttribute(n, `${t}-row${r + 1}`);
		});
		let a = w(i);
		a.length > 1 && a.forEach((e, r) => {
			e.getAttribute(n) || e.setAttribute(n, `${t}-col${r + 1}`);
		}), a.forEach((e, r) => {
			if (!e.hasAttribute("data-group")) return;
			let a = [];
			d(i)?.querySelectorAll(`tbody tr > td:nth-of-type(${r + 1})`).forEach((e) => {
				let r = (e.textContent || "").trim();
				a.includes(r) || a.push(r), e.getAttribute(n) || e.setAttribute(n, `${t}-group${a.indexOf(r) + 1}`);
			});
		});
		let o = b(i);
		d(i)?.querySelectorAll("tbody tr").forEach((e, r) => {
			let i = e.querySelectorAll("td");
			for (let e of o) {
				let a = i[e];
				a?.textContent?.trim() && !a.getAttribute(n) && a.setAttribute(n, `${t}-note${r + 1}`);
			}
		}), m?.log?.(`Keys for "${t}" written onto ${d(i)?.querySelectorAll("tbody th").length ?? 0} rows`);
	}
}, k = (e) => e === null || typeof e == "string" || typeof e == "number", A = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let t = Object.entries(e), n = t.every(([, e]) => k(e) || Array.isArray(e) && e.every(k));
	if (t.length && n) return t.map(([e, t]) => Array.isArray(t) ? {
		label: e,
		values: t
	} : {
		label: e,
		value: t
	});
}, j = (e) => {
	let t = e && typeof e == "object" && !Array.isArray(e) ? e : null, n;
	return n = Array.isArray(e) ? e : t?.rows ? Array.isArray(t.rows) ? t.rows : A(t.rows) : A(e), Array.isArray(n) ? {
		rows: n,
		series: Array.isArray(t?.series) ? t.series.map(String) : [],
		label: typeof t?.label == "string" ? t.label : "",
		note: typeof t?.note == "string" ? t.note : void 0
	} : null;
}, M = (e) => e.values ?? [e.value ?? null], ee = (e, t, n) => {
	let r = n?.tHead?.rows[n.tHead.rows.length - 1], i = r ? r.cells.length - 1 - r.querySelectorAll("[data-note]").length : 0;
	return i > 0 ? i : t.length ? t.length : M(e[0]).length;
}, te = (e) => e === null || typeof e == "string" || typeof e == "number", ne = (e, t, n) => {
	if (!e.length) return "it has no rows";
	let r = ee(e, t, n);
	for (let [t, n] of e.entries()) {
		let e = `row ${t + 1}`;
		if (!n || typeof n != "object") return `${e} is not a row with a label and a value`;
		if (!String(n.label ?? "").trim()) return `${e} has no name in "label"`;
		let i = M(n);
		if (i.length !== r) return `${e} ("${n.label}") has ${i.length} values, where the columns ask for ${r}`;
		let a = i.findIndex((e) => !te(e));
		if (a >= 0) return `value ${a + 1} of ${e} ("${n.label}") is not a number, a text or null`;
	}
	return null;
}, re = "tablechart-load-error", N = "tablechart-load-error", ie = (t, n, r, i, a) => {
	t.querySelector(`:scope > .${re}`)?.remove();
	let o = document.createElement("p");
	o.className = re, o.setAttribute("role", "status"), o.textContent = n.loaderror, n.langattribute && o.setAttribute(n.langattribute, N);
	let s = t.querySelector(":scope > figcaption");
	s ? s.after(o) : t.prepend(o);
	let c = window.location.protocol === "file:" && i === "fetch";
	console.warn(`[${e}] The chart data in "${r}" could not be loaded, at the ${i} step: ${a}.` + (c ? " A page opened as a file cannot fetch files; open it from a server." : ""), t);
}, ae = (e, t, n) => {
	let r = e.createTHead().insertRow(), i = document.createElement("th");
	i.textContent = n, r.append(i);
	for (let e of t) {
		let t = document.createElement("th");
		t.textContent = e, r.append(t);
	}
}, oe = (e, t, n) => {
	let r = e.tHead?.rows[e.tHead.rows.length - 1];
	if (!r || r.querySelector("[data-note]")) return;
	let i = Math.max(...t.map((e) => M(e).length));
	for (; r.cells.length < i + 1;) r.append(document.createElement("th"));
	let a = document.createElement("th");
	a.dataset.note = "", a.textContent = n, r.append(a);
}, se = (e, t, n, r = document.createElement("table"), i = "Note") => {
	for (let e of r.querySelectorAll(":scope > tbody, :scope > tfoot, :scope > tr")) e.remove();
	let a = e.some((e) => e.note);
	!r.tHead && (t.length || n || a) && ae(r, t, n);
	let o = document.createElement("tbody");
	r.append(o);
	for (let t of e) {
		let e = o.insertRow();
		t.kind === "total" && (e.dataset.kind = "total");
		let n = document.createElement("th");
		n.textContent = String(t.label ?? ""), t.short && (n.dataset.short = t.short), e.append(n);
		for (let n of M(t)) e.insertCell().textContent = n === null ? "" : String(n);
		a && (e.insertCell().textContent = t.note ?? "");
	}
	return a && oe(r, e, i), r;
}, ce = (e, t) => {
	let n = e.getAttribute("data-chart-transform") ?? t.transform ?? "none";
	if (n === "none" || n === "") return { name: null };
	let r = t.transforms?.[n];
	return typeof r == "function" ? {
		name: n,
		run: r
	} : { missing: n };
}, P = class extends Error {
	constructor(e, t) {
		super(t), this.step = e;
	}
}, le = async (e) => {
	let t;
	try {
		t = await fetch(e);
	} catch (e) {
		throw new P("fetch", e.message);
	}
	if (!t.ok) throw new P("fetch", `${t.status} ${t.statusText}`.trim());
	try {
		return await t.json();
	} catch {
		throw new P("parse", "the response is not valid JSON");
	}
}, ue = (e, t, n) => {
	let r = ce(e, t);
	if ("missing" in r) throw new P("transform", `no transform named "${r.missing}" is registered in the transforms option`);
	if (!r.name) return n;
	try {
		return r.run(n);
	} catch (e) {
		throw new P("transform", `the transform "${r.name}" threw: ${e.message}`);
	}
}, F = async (e, t) => {
	let n = e.getAttribute("data-chart-src");
	e.querySelector(`:scope > .${re}`)?.remove();
	let r = Array.from(e.querySelectorAll("table")).filter((e) => !e.closest(".chart-summary")), i = r.find((e) => e.tHead) ?? null;
	try {
		let a = j(ue(e, t, await le(n)));
		if (!a) throw new P("check", "it is not a list of rows, an object with rows, or names with their values");
		let o = ne(a.rows, a.series, i);
		if (o) throw new P("check", o);
		for (let e of r) e !== i && e.remove();
		let s = se(a.rows, a.series, a.label, i ?? void 0, a.note);
		if (!i) {
			let t = e.querySelector(":scope > figcaption");
			t ? t.after(s) : e.prepend(s);
		}
		return s.tHead || m?.log?.(`The table from "${n}" has no header row, so a screen reader cannot name its columns.`), m?.log?.(`Read ${a.rows.length} rows from "${n}"`), !0;
	} catch (r) {
		let i = r instanceof P ? r : new P("check", r.message);
		return ie(e, t, n, i.step, i.message), !1;
	}
}, I = async (e, t = u) => {
	let n = /* @__PURE__ */ new Set(), r = e.filter((e) => e.hasAttribute("data-chart-src"));
	return await Promise.all(r.map(async (e) => {
		await F(e, t) || n.add(e);
	})), n;
}, de = [
	"axis-break",
	"trend",
	"bracket",
	"reference",
	"note",
	"quadrant"
], fe = (e) => e === "id" || e === "style" || e.startsWith("data-chart"), pe = /^\s*(?:Table)?:\s+/, me = (e) => e?.tagName === "P" && pe.test(e.textContent ?? ""), he = (e) => {
	let t = document.createElement("figcaption");
	for (let { name: n, value: r } of Array.from(e.attributes)) t.setAttribute(n, r);
	let n = e.firstChild;
	n?.nodeType === Node.TEXT_NODE && (n.textContent = (n.textContent ?? "").replace(pe, ""), n.textContent || n.remove());
	let r = Array.from(e.childNodes), i = r.findIndex((e) => e.nodeName === "BR");
	if (t.append(...i === -1 ? r : r.slice(0, i + 1)), i !== -1 && i < r.length - 1) {
		let e = document.createElement("span");
		e.append(...r.slice(i + 1)), t.append(e);
	}
	return e.remove(), t;
}, ge = /^\s*([a-z][\w-]*)((?:\s+[\w-]+=[^\s:]+)*)\s*(:\s*|$)/, _e = (e) => {
	let t = Se(e);
	return t?.tagName === "P" ? t : e;
}, ve = (e) => {
	let t = _e(e).firstChild;
	if (t?.nodeType !== Node.TEXT_NODE) return null;
	let n = ge.exec(t.textContent ?? "");
	if (!n || !de.includes(n[1]) || !n[3] && t.nextSibling) return null;
	let r = n[2].trim().split(/\s+/).filter(Boolean).map((e) => e.split("="));
	return {
		name: n[1],
		options: r,
		text: t,
		length: n[0].length
	};
}, ye = (e) => {
	if (e?.tagName !== "UL" && e?.tagName !== "OL") return null;
	let t = Array.from(e.children), n = t.map((e) => e.hasAttribute("data-annotation") ? null : ve(e));
	return !t.length || t.some((e, t) => !n[t] && !e.hasAttribute("data-annotation")) ? null : (t.forEach((e, t) => {
		let i = n[t], a = _e(e);
		if (a !== e && a.replaceWith(...a.childNodes), i) {
			e.setAttribute("data-annotation", i.name);
			for (let [t, n] of i.options) e.setAttribute(`data-${t}`, n);
			i.text.textContent = (i.text.textContent ?? "").slice(i.length);
		}
		e.children.length && Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.textContent?.trim()).forEach((e, t) => {
			let n = document.createElement("span");
			t === 0 && e instanceof HTMLElement && e.matches("em, i") ? (n.className = r, n.append(...e.childNodes), e.replaceWith(n)) : e.nodeType === Node.TEXT_NODE && (n.textContent = (e.textContent ?? "").trim(), e.replaceWith(n));
		});
	}), e.classList.add("chart-annotations"), e);
}, be = (e, t) => {
	for (let { name: n, value: r } of Array.from(e.attributes)) (n === "class" || fe(n)) && (t.setAttribute(n, r), e.removeAttribute(n));
}, xe = (e) => e.map((e) => {
	let t = e.closest("p"), n = me(t) ? t : e;
	if (n.tagName !== "TABLE" && n.tagName !== "P") return n;
	let r = document.createElement("figure");
	be(e, r), e.classList.length || e.removeAttribute("class");
	let i = n.tagName === "TABLE" ? n : null, a = n.previousElementSibling, o = n.nextElementSibling, s = i ? me(a) ? a : me(o) ? o : null : n;
	i && s === o && (o = o?.nextElementSibling ?? null);
	let c = o?.classList.contains("chart-annotations") ? o : ye(o);
	return n.replaceWith(r), s && r.append(he(s)), i && r.append(i), c && r.append(c), m?.log?.(`A ${i ? "table" : "caption"} with chart attributes was wrapped in a new figure`), r;
}), Se = (e) => {
	let t = Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
	return t.length === 1 && t[0] instanceof HTMLElement ? t[0] : null;
}, Ce = "strong, b, span.total", we = (e) => {
	for (let t of e) {
		let e = d(t);
		if (!e) continue;
		for (let t = 0; t < e.tBodies.length; t++) {
			let n = e.tBodies[t].rows;
			for (let e = 0; e < n.length; e++) {
				let t = n[e], r = t.firstElementChild;
				if (!r || r.tagName !== "TD" || !r.nextElementSibling) continue;
				let i = document.createElement("th");
				for (let { name: e, value: t } of Array.from(r.attributes)) i.setAttribute(e, t);
				i.append(...r.childNodes), r.replaceWith(i);
				for (let e = Se(i); e?.matches(Ce); e = Se(i)) t.dataset.kind = "total", e.replaceWith(...e.childNodes);
			}
		}
		let n = Array.from(e.querySelector("thead tr:last-child")?.children ?? []);
		for (let e of n.slice(1)) for (let t = Se(e); t?.matches(Ce); t = Se(e)) e.setAttribute("data-kind", "focus"), t.replaceWith(...t.childNodes);
	}
}, L = (e) => {
	let t = -Infinity;
	for (let n of e) t = Math.max(t, n);
	return t;
}, Te = (e) => {
	let t = e.indexOf("."), n = t >= 0 ? t : e.indexOf(",");
	return n >= 0 ? e.length - n - 1 : 0;
}, Ee = (e) => Number.parseFloat((e.match(/-?[\d.,]+/) || ["NaN"])[0].replace(",", ".")), De = (e) => Number(e.toPrecision(12)), Oe = (e, t) => {
	let n = e / Math.max(1, t) || 1, r = 10 ** Math.floor(Math.log10(n)), i = n / r;
	return De((i < 1.42 ? 1 : i < 3.17 ? 2 : i < 7.08 ? 5 : 10) * r);
}, ke = (e, t, n) => {
	let r = [];
	for (let i = Math.ceil(e / n - 1e-9); i * n <= t + n * 1e-9; i++) r.push(De(i * n));
	return r;
}, Ae = (e, t = e) => {
	do {
		let t = Math.round(e / 10 ** Math.floor(Math.log10(e) + 1e-9));
		e = De(e * (t === 2 ? 2.5 : 2));
	} while (Math.abs(e / t - Math.round(e / t)) > 1e-9);
	return e;
}, je = (e) => {
	let t = (e ?? "").trim().split(/\s+/).map(Number.parseFloat);
	return t.length > 1 && t.every(Number.isFinite) ? t.sort((e, t) => e - t) : null;
}, Me = (e, t, n) => {
	if (n && n.length > 2) return {
		min: n[0],
		max: n[n.length - 1],
		step: 0,
		ticks: n
	};
	let r = n?.[0] ?? -L(e.map((e) => -e)), i = n?.[1] ?? L(e);
	if (!n) {
		let e = (i - r || Math.abs(i) || 1) * .05;
		r -= e, i += e;
	}
	let a = Oe(i - r, t);
	return {
		min: r,
		max: i,
		step: a,
		ticks: ke(r, i, a)
	};
}, Ne = (e, t) => {
	let { step: n, ticks: r } = e;
	for (; n && r.length > 2 && !t(r);) n = Ae(n, e.step), r = ke(e.min, e.max, n);
	return {
		...e,
		step: n,
		ticks: r
	};
}, R = (e, t) => ({
	value: e.values.find((e) => e[t] !== null)?.[t] ?? 0,
	total: e.values[2]?.[t] !== null && e.values[2]?.[t] !== void 0
}), Pe = (e, t, n) => {
	let r = e.names.length, i = 0, a = e.names.map((a, o) => {
		let { value: s, total: c } = R(e, o), l = i;
		i = c ? s : i + s;
		let u = t.empty || !!t.waiting?.(0, o), d = c && o > 0 && o === r - 1, f = c ? d ? l : n : l;
		return u ? {
			from: f,
			to: f
		} : c ? {
			from: n,
			to: s
		} : {
			from: l,
			to: i
		};
	});
	return e.values.map((e) => e.map((e, t) => e === null ? {
		from: n,
		to: n
	} : a[t]));
}, Fe = (e, t, n = 0) => {
	if (e.waterfall) return Pe(e, t, typeof n == "number" ? n : n(0));
	if (e.stack) return e.stack.levels(e, t);
	let r = e.names.map(() => 0), i = e.names.map(() => 0);
	return e.values.map((e, a) => e.map((e, o) => {
		let s = t.empty || t.off.has(a) || !!t.waiting?.(a, o) || !!t.lines?.has(a), c = typeof n == "number" ? n : n(a);
		if (!t.stacked) return {
			from: c,
			to: s || e === null ? c : e
		};
		let l = (e ?? 0) < 0 ? i : r, u = l[o];
		return l[o] += s ? 0 : e ?? 0, {
			from: u,
			to: l[o]
		};
	}));
}, Ie = (e, t, n) => {
	let r = e.waiting;
	return !!r && Array.from({ length: t }, (e, t) => r(t, n)).every(Boolean);
}, Le = (e, t, n) => e.namesInSequence && (e.empty || Ie(e, t, n)) ? 0 : 1, Re = 4, ze = (e, t) => {
	let n = Fe(e, {
		...t,
		empty: !1,
		waiting: void 0
	}), r = Infinity, i = -Infinity;
	for (let a = 0; a < n.length; a++) {
		if (t.off.has(a)) continue;
		let o = n[a], s = e.values[a];
		for (let e = 0; e < o.length; e++) {
			if (t.floats && s[e] === null) continue;
			let { from: n, to: a } = o[e];
			a < r && (r = a), a > i && (i = a), t.floats || (n < r && (r = n), n > i && (i = n));
		}
	}
	if (t.lines) for (let n of t.lines) {
		if (t.off.has(n)) continue;
		let a = e.values[n];
		for (let e = 0; e < a.length; e++) {
			let t = a[e];
			t !== null && (t < r && (r = t), t > i && (i = t));
		}
	}
	if (t.reach) for (let e = 0; e < t.reach.length; e++) {
		let n = t.reach[e];
		n < r && (r = n), n > i && (i = n);
	}
	let a = Math.max(Math.abs(r), Math.abs(i));
	if (e.stack) return [-a, a];
	if (!t.floats) return [Math.min(0, r), Math.max(0, i)];
	let o = Oe(i - r || Math.abs(i) || 1, Re), s = Math.floor(r / o - .5) * o;
	return [r >= 0 ? Math.max(0, s) : s, i];
}, Be = .58, Ve = .7, He = .15, z = (e, t, n, r, i = Be) => {
	let a = n ? 1 : Math.max(t, 1), o = Math.min(a === 1 ? e * i : e * Ve / (a + (a - 1) * He), r), s = a * o + (a - 1) * o * He;
	return {
		size: o,
		gap: a > 1 ? o * He : 0,
		at: (t) => (e - s) / 2 + t * o * 1.15
	};
}, Ue, We = /* @__PURE__ */ new WeakMap(), Ge = (e) => {
	let t = We.get(e);
	if (t) return t;
	let n = getComputedStyle(e), r = `${n.fontWeight} ${n.fontSize} ${n.fontFamily}`;
	return We.set(e, r), queueMicrotask(() => We.delete(e)), r;
}, Ke = /* @__PURE__ */ new WeakMap(), B = (e, t) => {
	let n = Ke.get(e) ?? /* @__PURE__ */ new Map();
	Ke.set(e, n);
	let r = n.get(t);
	return r || (r = document.createElement("span"), r.className = `${t} tablechart-probe`, r.setAttribute("aria-hidden", "true"), e.append(r), n.set(t, r)), r;
}, qe = (e, t) => Number.parseFloat(getComputedStyle(B(e, t)).fontSize), V = (e, t) => qe(e, t) * 1.25, Je = (e, t) => {
	let n = getComputedStyle(B(e, t)).strokeDasharray;
	return !n || n === "none" ? [] : n.split(/[\s,]+/).map(Number.parseFloat).filter(Number.isFinite);
}, Ye = /* @__PURE__ */ new Map(), Xe = 200, Ze = (e) => {
	let t = document.createElement("canvas");
	t.width = Xe, t.height = 400;
	let n = t.getContext("2d", { willReadFrequently: !0 });
	if (!n) return 0;
	n.font = e, n.fillText("0", 0, Xe);
	let r = Math.round(Xe - n.measureText("0").actualBoundingBoxAscent / 2), i = n.getImageData(0, r, Xe, 1).data, a = (e) => i[4 * e + 3] >= 128, o = 0;
	for (; o < Xe && !a(o);) o++;
	for (; o < Xe && a(o);) o++;
	let s = o;
	for (; o < Xe && !a(o);) o++;
	return o < Xe ? (o - s) / 2 / Xe : 0;
}, Qe = (e, t) => {
	let n = getComputedStyle(B(e, t));
	if (!n.fontFamily) return 0;
	let r = `${n.fontStyle} ${n.fontWeight} ${Xe}px ${n.fontFamily}`, i = Ye.get(r);
	if (i !== void 0) return i;
	let a = Ze(r);
	return document.fonts.check(r, "0") && Ye.set(r, a), a;
}, $e = /* @__PURE__ */ new Map(), H = (e, t, n) => {
	if (Ue ??= document.createElement("canvas").getContext("2d"), !Ue) return e.length * 8;
	let r = Ge(B(t, n)), i = `${r}|${e}`, a = $e.get(i);
	if (a !== void 0) return a;
	Ue.font = r;
	let o = Ue.measureText(e).width;
	return $e.set(i, o), o;
}, et = /* @__PURE__ */ new Map(), tt = /* @__PURE__ */ new WeakMap(), nt = (e, t, n, r) => {
	let i = tt.get(e);
	return i || (i = document.createElement("div"), i.setAttribute("aria-hidden", "true"), e.append(i), tt.set(e, i)), i.className = `${t} tablechart-probe`, i.style.setProperty("--_wrap", `${r}px`), i.style.removeProperty("--_break"), i.textContent = n, i;
}, rt = (e, t, n, r) => {
	let i = `${Ge(B(t, n))}|${Math.round(r)}|${e}`, a = et.get(i);
	if (a !== void 0) return a;
	let o = nt(t, n, e, r).getBoundingClientRect().height / ot(t);
	return et.set(i, o), o;
}, it = (e, t, n, r) => {
	let i = nt(t, n, e, r);
	return i.style.setProperty("--_break", "normal"), i.scrollWidth <= r + .5;
}, at = /* @__PURE__ */ new WeakMap(), ot = (e) => {
	for (let t = e; t instanceof HTMLElement; t = t.parentElement) if (t.offsetWidth > 0) return t.getBoundingClientRect().width / t.offsetWidth || 1;
	return 1;
}, st = (e, t, n = "reference", r = !1) => {
	let i = at.get(t);
	i?.isConnected || (i = document.createElement("div"), i.className = "tablechart-badge tablechart-probe", t.append(i), at.set(t, i)), i.dataset.kind = n, i.toggleAttribute("data-key", r), i.innerHTML = e;
	let a = i.getBoundingClientRect(), o = ot(t);
	return [a.width / o, a.height / o];
}, ct = (e) => [e.offsetWidth, e.offsetHeight], lt = (e) => Number.parseFloat(getComputedStyle(e).fontSize) * 1.3, ut = .2, dt = .7, ft = (e, t) => e.split(/\s+/).reduce((e, n) => Math.max(e, H(n, t, "tablechart-name")), 0), pt = (e, t, n, r) => {
	let i = t - qe(n, "tablechart-name") * ut, a = e.filter((e) => H(e, n, "tablechart-name") > i);
	if (!a.length || i <= 0) return null;
	let o = Math.min(1, ...a.map((e) => i / ft(e, n)));
	if (o < r && !a.every((e) => it(e, n, "tablechart-name", i / r))) return null;
	let s = Math.max(o, r);
	return {
		room: i,
		scale: s,
		tallest: a.reduce((e, t) => Math.max(e, rt(t, n, "tablechart-name", i / s)), 0) * s
	};
}, mt = (e, t) => new Set(e.names.flatMap((n, r) => e.values.some((e, n) => t.has(n) && e[r] !== null) ? [r] : [])), ht = (e, t = /* @__PURE__ */ new Set()) => {
	let n = [], r = 0;
	for (let i = 0; i < e; i++) n.push(r), t.has(i) || r++;
	return {
		count: Math.max(r, 1),
		isOn: (e) => !t.has(e),
		at: (e) => n[e]
	};
}, gt = (e, t, n, r) => t.boxes ? r ? "A stacked chart has a colour per part, so data-group does nothing." : e.series.length > 1 ? "A chart with several series has a colour per series, so data-group does nothing." : null : `A ${n} chart has no colour per group, so data-group does nothing.`, _t = "var(--tablechart-series-color, var(--tablechart-series-color-start, var(--tablechart-bar-color, currentColor)))", vt = (e, t, n, r, i) => {
	let { rowGroups: a } = t;
	if (!a) return {
		data: t,
		groups: null
	};
	let o = gt(t, n, r, i);
	o && console.warn(`[tablechart] ${o}`, e);
	let s = [...new Set(a.filter(Boolean))];
	if (o || s.length < 2) return {
		data: t,
		groups: null
	};
	let c = a.every(Boolean) ? s : [...s, ""], [l, u] = [t.series[0], t.values[0]];
	return c.length > s.length && e.style.setProperty(`--tablechart-color-${c.length}`, _t), {
		groups: s.length,
		data: {
			...t,
			grouped: !0,
			series: c.map((e) => ({
				...l,
				name: e,
				key: null,
				focus: !1
			})),
			values: c.map((e) => u.map((t, n) => a[n] === e ? t : null)),
			formats: c.map(() => t.formats[0])
		}
	};
}, yt = /* @__PURE__ */ new Map(), bt = (e) => {
	let t = document.documentElement.lang || void 0, n = `${t}|${e}`, r = yt.get(n);
	if (r) return r;
	let i = new Intl.NumberFormat(t, {
		minimumFractionDigits: e,
		maximumFractionDigits: e
	});
	return yt.set(n, i), i;
}, xt = (e) => {
	let t = e.filter((e) => !e.missing);
	return {
		prefix: t[0]?.prefix ?? "",
		suffix: t[0]?.suffix ?? "",
		decimals: t.reduce((e, t) => Math.max(e, Te(t.number)), 0)
	};
}, U = (e, t, n = t.decimals) => t.prefix + bt(n).format(e) + t.suffix, St = (e) => Number(e.toPrecision(12)), Ct = (e, t, n) => {
	let r = St(Math.floor(e / n + 1e-9) * n), i = Math.max(St(Math.ceil(t / n - 1e-9) * n), St(r + n));
	return {
		min: r,
		max: i,
		step: n,
		ticks: ke(r, i, n)
	};
}, wt = (e, t, n, r) => Ct(e, t, Oe(t - e || Math.abs(t) || 1, Math.max(n / r, 2))), Tt = (e, t, n, r) => {
	let [i, a] = [e[0], e[e.length - 1]], o = e.length > 2 ? 0 : Oe(a - i || Math.abs(a) || 1, r);
	return {
		min: Math.min(i, t),
		max: Math.max(a, n),
		step: o,
		ticks: o ? ke(i, a, o) : e
	};
}, Et = (e) => {
	let t = 10 ** Math.floor(Math.log10(e) + 1e-9), n = Math.round(e / t);
	return St((n === 1 ? 2 : n === 2 ? 5 : 10) * t);
}, Dt = (e, t, n) => {
	if (!e.step) return e.ticks;
	let r = (r, i) => (i - r) / (e.max - e.min) * t >= (n(r) + n(i)) / 2, { step: i, ticks: a } = e;
	for (; a.length > 2 && !a.every((e, t) => !t || r(a[t - 1], e));) i = Et(i), a = ke(e.ticks[0] ?? e.min, e.ticks[e.ticks.length - 1] ?? e.max, i);
	return a;
}, Ot = (e, t, n, r, i) => {
	let a = n;
	for (;;) {
		let n = Dt(a, r, i), o = n.length > 1 ? St(n[1] - n[0]) : a.step;
		if (o <= a.step) return {
			...a,
			ticks: n
		};
		a = Ct(e, t, o);
	}
}, kt = (e, t, n) => {
	let r = Oe(e.max - e.min, Math.max(t / n, 2)), i = (e) => Math.abs(e / r - Math.round(e / r)) < 1e-9;
	return r > e.step && i(e.min) && i(e.max) ? {
		...e,
		step: r,
		ticks: ke(e.min, e.max, r)
	} : e;
}, At = 1e-9, jt = (e) => {
	let t = 10 ** Math.floor(Math.log10(e) + At), n = Math.round(e / t * 10) / 10;
	return Number(((n < 2 ? 2 : n < 2.5 ? 2.5 : n < 5 ? 5 : 10) * t).toPrecision(12));
}, Mt = (e, t) => [Math.max(0, Math.ceil(-Math.min(0, ...e) / t - At)), Math.max(0, Math.ceil(Math.max(0, ...e) / t - At))], Nt = (e, t, n) => {
	let r = Number((-e * n).toPrecision(12)), i = Number((t * n).toPrecision(12));
	return {
		min: r,
		max: i,
		step: n,
		ticks: ke(r, i, n)
	};
}, Pt = (e, t) => {
	let n = Math.max(2, e.ticks.length - 1), r = Oe(Math.max(0, ...t) - Math.min(0, ...t) || 1, n), [i, a] = Mt(t, r);
	return Nt(i, Math.max(a, 1), r);
}, Ft = (e, t) => {
	let n = t.length ? t : [0, 1], r = -e.min / e.step, i = e.max / e.step, a = (e) => Math.abs(e - Math.round(e)) < 1e-6;
	if (!e.step || e.min > 0 || e.max < 0 || !a(r) || !a(i)) return {
		left: e,
		right: Pt(e, n),
		aligned: !1
	};
	let [o, s] = [Math.round(r), Math.round(i)], c = Math.max(1, o + s), l = Oe(Math.max(0, ...n) - Math.min(0, ...n) || 1, c);
	for (let t = 0; t < 40; t++) {
		let [t, r] = Mt(n, l), i = Math.max(o, t), a = Math.max(s, r, 1);
		if (i + a <= c + 1) return {
			left: Nt(i, a, e.step),
			right: Nt(i, a, l),
			aligned: !0
		};
		l = jt(l);
	}
	return {
		left: e,
		right: Pt(e, n),
		aligned: !1
	};
}, It = (e) => {
	let t = e / 10 ** Math.floor(Math.log10(e) + At);
	return [
		1,
		2,
		2.5,
		4,
		5,
		10
	].some((e) => Math.abs(t - e) < 1e-6);
}, Lt = (e, t) => {
	let n = [];
	for (let r = 1; r <= 20; r++) {
		let i = Number(((e.max - e.min) / r).toPrecision(12)), a = Number(((t.max - t.min) / r).toPrecision(12)), o = Math.abs(e.min / i - Math.round(e.min / i)) < 1e-6;
		It(i) && It(a) && o && n.push(r);
	}
	return n;
}, Rt = (e, t) => {
	if (e.min !== 0 || t.some((e) => e < 0)) return null;
	let n = Math.max(0, ...t) || 1, r = Oe(n, 5);
	return {
		left: e,
		right: Nt(0, Math.max(1, Math.ceil(n / r - At)), r)
	};
}, zt = (e, t, n) => {
	let r = [];
	for (let n of [
		5,
		4,
		6,
		3
	]) {
		let i = e(n), a = Ft(i, t);
		if (!a.aligned) continue;
		r.push(a);
		let o = Rt(i, t);
		o && r.push(o);
	}
	if (!r.length) return Ft(e(5), t);
	let i = (e) => Lt(e.left, e.right).filter((e) => e >= 2 && e <= 10).length, a = r.reduce((e, t) => i(t) > i(e) ? t : e), o = Math.max(1, Math.floor(n + At)), s = Lt(a.left, a.right).filter((e) => e <= o).at(-1) ?? 1, c = Number(((a.left.max - a.left.min) / s).toPrecision(12)), l = Number(((a.right.max - a.right.min) / s).toPrecision(12));
	return {
		left: {
			...a.left,
			step: c,
			ticks: ke(a.left.min, a.left.max, c)
		},
		right: {
			...a.right,
			step: l,
			ticks: ke(a.right.min, a.right.max, l)
		},
		aligned: !0
	};
}, Bt = (e, t) => e.right?.has(t) ?? !1, Vt = (e, t, n) => e.series.flatMap((e, r) => Bt(t, r) === n && !t.off.has(r) ? [r] : []), Ht = (e, t, n) => ({
	...t,
	off: new Set(e.series.flatMap((e, r) => t.off.has(r) || Bt(t, r) !== n ? [r] : []))
}), Ut = (e, t) => t.flatMap((t) => e.values[t].flatMap((e) => e === null ? [] : [e])), Wt = (e) => {
	let t = e.some((e) => e < 0), n = e.some((e) => e > 0) || !t;
	return (e) => (e >= 0 || t) && (e <= 0 || n);
}, Gt = (e, t, n, r, i) => {
	let [a, o] = ze(e, Ht(e, t, !1)), s = (e) => Ct(a, o, Oe(o - a || Math.abs(o) || 1, e)), c = Ut(e, Vt(e, t, !0)), { left: l, right: u, aligned: d } = t.scale ? Ft(Tt(t.scale, a, o, n), c) : zt(s, c, n), f = Dt(l, r, i);
	return {
		left: l,
		right: u,
		leftTicks: f,
		rightTicks: d ? u.ticks.filter((e, t) => f.includes(l.ticks[t])) : Dt(u, r, i)
	};
}, Kt = /* @__PURE__ */ new WeakMap(), qt = (e) => Kt.get(e), Jt = (e, t) => {
	t === null ? Kt.delete(e) : Kt.set(e, t);
}, W = (e, t) => (e instanceof Element ? getComputedStyle(e) : e).getPropertyValue(t).trim(), G = (e, t, n, r) => {
	let i = getComputedStyle(e), a = (W(i, n) || r).match(/^(\d+(?:\.\d+)?)(px|%|em|rem)$/);
	if (!a) return null;
	let o = Number(a[1]);
	return a[2] === "%" ? o / 100 * l : o * (a[2] === "em" ? Number.parseFloat(i.fontSize) : a[2] === "rem" ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) : 1) * t;
}, Yt = (e, t) => {
	let n = G(e, t, "--tablechart-height", "none");
	if (n !== null) return [n, n];
	let r = G(e, t, "--tablechart-min-height", "200px") ?? 0, i = G(e, t, "--tablechart-max-height", "none") ?? Infinity, a = qt(e);
	if (a === void 0) return [r, i];
	let o = Math.min(i, a * t);
	return [Math.min(r, o), o];
}, Xt = (e, t, n) => G(e, t, getComputedStyle(e).getPropertyValue(n).trim() ? n : "--tablechart-corner-radius", "0px") ?? 0, Zt = (e, t, n) => {
	let r = e.getAttribute(t);
	return r === null ? !!n : r !== "false";
}, Qt = [
	"straight",
	"step",
	"smooth"
], $t = (e, t) => {
	let n = e.dataset.chartShape;
	return n && Qt.includes(n) ? n : Qt.includes(t.shape) ? t.shape : "straight";
}, en = (e, t) => {
	let n = e.getAttribute("data-chart-animate");
	return n === "false" ? !1 : n === "grow" || n === "sweep" || n === "changes" ? n : t.animate;
}, tn = (e, t) => !!t.animate && e.getAttribute("data-chart-animate") !== "false", nn = (e, t) => tn(e, t) && en(e, t) !== "changes", rn = [
	"static",
	"relative",
	"sticky"
], an = (e, t = 1) => e.getBoundingClientRect().bottom + Number.parseFloat(getComputedStyle(e).marginBottom) * t, on = (e) => {
	let t = getComputedStyle(e);
	return t.display !== "none" && rn.includes(t.position);
}, sn = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ new WeakMap(), dn = (e) => e instanceof HTMLElement ? cn.get(e) : void 0, fn = 20, pn = 4, mn = (e, t) => {
	sn.set(e, t);
}, hn = (e) => {
	let t = getComputedStyle(e), n = e.getBoundingClientRect(), r = e.offsetHeight ? n.height / e.offsetHeight : 1, i = n.bottom - (Number.parseFloat(t.borderBottomWidth) + Number.parseFloat(t.paddingBottom)) * r, a = Array.from(e.children).filter(on);
	return a.length ? (Math.max(...a.map((e) => an(e, r))) - i) / r : 0;
}, gn = (e) => {
	let t = getComputedStyle(e);
	return e.clientWidth - Number.parseFloat(t.paddingLeft) - Number.parseFloat(t.paddingRight);
}, _n = (e, t, n) => {
	let r = gn(e), i = (ln.get(e) ?? r) - t.plot.clientWidth * (1 - (n ?? 1));
	if (n === null || i >= r - 1) {
		if (!ln.has(e) && qt(e) === void 0) return;
		ln.delete(e), e.removeAttribute("data-fitted"), e.style.removeProperty("--_fit-width"), Jt(e, null);
	} else ln.set(e, i), e.setAttribute("data-fitted", ""), e.style.setProperty("--_fit-width", `${i}px`), Jt(e, Math.max(fn, t.plotHeight() * n));
	t.again();
}, vn = (e, t) => {
	for (let n = 0; n < pn; n++) {
		let n = hn(e);
		if (Math.abs(n) <= 1) return;
		cn.set(e, Math.max(fn, (cn.get(e) ?? t.plotHeight()) - n)), t.again();
	}
}, yn = (e, t) => {
	let n = `${e.clientWidth}x${e.clientHeight}`;
	if (un.get(e) === n) return;
	un.delete(e);
	for (let n = 0; n < pn; n++) {
		let n = hn(e);
		if (n <= 1 && (n >= -1 || !ln.has(e))) break;
		let r = t.plotHeight();
		if (!r) return;
		let i = t.plot.offsetHeight;
		if (_n(e, t, Math.max(fn, r - n) / r), n > 1 && t.plot.offsetHeight === i) {
			_n(e, t, null);
			break;
		}
	}
	let r = hn(e);
	r > 1 && un.set(e, n), m.enabled && r > 1 && console.warn(`[tablechart] This chart cannot get small enough for its figure: ${Math.round(r)}px too high.`, e);
}, bn = (e) => {
	let t = sn.get(e);
	if (t && t.plot.clientWidth && !W(e, "--tablechart-height")) {
		if (e.getAttribute("data-chart-fit") === "fill") return _n(e, t, null), vn(e, t);
		cn.delete(e), yn(e, t);
	}
}, xn = /* @__PURE__ */ new Set(), Sn = /* @__PURE__ */ new WeakSet(), Cn = /* @__PURE__ */ new WeakMap(), wn = /* @__PURE__ */ new Set(), Tn = (e) => {
	xn.has(e) || (xn.add(e), requestAnimationFrame(() => {
		xn.delete(e), e.isConnected && bn(e);
	}));
}, En = null, Dn = !1, On = (e) => {
	e.hasAttribute("data-chart-fit") && (En ??= new ResizeObserver((e) => {
		for (let { target: t, contentRect: n } of e) Cn.get(t) !== n.height && (Cn.set(t, n.height), Tn(t));
	}), Sn.has(e) || (Sn.add(e), wn.add(e), En.observe(e)), Dn || (Dn = !0, document.fonts?.ready.then(() => wn.forEach((e) => e.isConnected && Tn(e)))), Tn(e));
}, kn = {
	heights: [200, Infinity],
	nameMax: { share: .4 },
	pointRadius: 3,
	barMax: 60,
	stackGap: 1,
	barRadius: 0,
	legendInset: 8,
	sliceGap: 4,
	sliceRadius: 0,
	scatter: {
		radius: 5,
		least: 3,
		most: 12,
		ease: ""
	}
}, An = (e) => {
	let t = W(e, "--tablechart-name-max");
	if (/^\d+(\.\d+)?%$/.test(t)) return { share: Number.parseFloat(t) / 100 };
	let n = t ? G(e, 1, "--tablechart-name-max", "40%") : null;
	return n === null ? kn.nameMax : { pixels: n };
}, jn = (e) => {
	let t = W(e, "--tablechart-slice-gap");
	return t ? Number.parseFloat(t) || 0 : kn.sliceGap;
}, Mn = (e) => {
	let t = (G(e, 1, "--tablechart-marker-size", "10px") ?? 10) / 2;
	return {
		radius: t,
		least: (G(e, 1, "--tablechart-bubble-min", "") ?? t * 1.2) / 2,
		most: (G(e, 1, "--tablechart-bubble-max", "24px") ?? 24) / 2,
		ease: W(e, "--tablechart-animation-marker-ease")
	};
}, Nn = (e) => {
	let t = W(e, "--tablechart-height").match(/^(\d+(?:\.\d+)?)%$/);
	return t ? Number(t[1]) / 100 : void 0;
}, Pn = (e) => ({
	room: Nn(e) ?? (Number.parseFloat(W(e, "--_room")) || void 0),
	heights: Nn(e) === void 0 ? Yt(e, 1) : [0, Infinity],
	ownMost: Nn(e) === void 0 ? G(e, 1, "--tablechart-height", "none") ?? G(e, 1, "--tablechart-max-height", "none") ?? void 0 : void 0,
	fill: dn(e),
	nameMax: An(e),
	nameGap: G(e, 1, "--tablechart-name-gap", "") ?? void 0,
	tickLength: G(e, 1, "--tablechart-tick-length", "") ?? void 0,
	pointRadius: (G(e, 1, "--tablechart-marker-size", "6px") ?? 6) / 2,
	barMax: G(e, 1, "--tablechart-bar-max", "60px") || Infinity,
	stackGap: G(e, 1, "--tablechart-stack-gap", "1px") || 0,
	barRadius: Xt(e, 1, "--tablechart-bar-radius"),
	legendInset: G(e, 1, "--tablechart-legend-inset", "8px") ?? 8,
	sliceGap: jn(e),
	sliceRadius: Xt(e, 1, "--tablechart-slice-radius"),
	scatter: Mn(e)
}), Fn = (e, t, n, r, i) => {
	if (!r) return e / t * n;
	let { lo: a, hi: o, gap: s, share: c } = r, l = n * c, u = (n - l - i) / (a + (t - o)), d = l / (o - a);
	return e <= a ? e * u : e <= s ? a * u + (e - a) * d : e <= o ? a * u + (e - a) * d + i : a * u + l + i + (e - o) * u;
}, In = (e) => {
	let { from: t, to: n, size: r, ceiling: i, extent: a, depth: o, breakable: s, segments: c } = e, l = [];
	if (t === null && n === null) return {
		squeeze: null,
		problems: l
	};
	let u = t ?? 0, d = n ?? i, f = n === null ? u : t === null ? d : (u + d) / 2, p = r?.match(/^\s*(\d+(?:\.\d+)?)\s*%\s*$/);
	r !== null && !p && l.push(`data-size="${r}" is not a percentage, such as 30%. Using the default.`);
	let m = Math.min(Math.max(p ? Number(p[1]) / 100 : n === null ? .22 : .3, .05), .8), h = (e) => e.kind === "up" || e.kind === "down", g = (e) => Math.max(e.from, e.to) > u && Math.min(e.from, e.to) < d, _ = c.some((e) => h(e) && g(e));
	if (!s) l.push("This kind of chart cannot break its scale.");
	else if (o < 0) l.push("A chart with values below zero cannot break its scale.");
	else if (u < 0 || d <= u || d > i || u === 0 && d === i) l.push(`A break from ${u} to ${d} does not fit a scale that runs from 0 to ${a}.`);
	else if (_) l.push(`A break from ${u} to ${d} would cut a step that floats. Keep it below or above the steps.`);
	else return {
		squeeze: {
			lo: u,
			hi: d,
			gap: f,
			share: m
		},
		problems: l
	};
	return {
		squeeze: null,
		problems: l
	};
}, Ln = .013, Rn = 8, zn = /* @__PURE__ */ new Set(), Bn = (e, t, n, r) => {
	let i = e.cut;
	if (!i || i.from === null && i.to === null) return null;
	let { squeeze: a, problems: o } = In({
		from: i.from,
		to: i.to,
		size: i.size,
		ceiling: t,
		extent: r,
		depth: n,
		breakable: !0,
		segments: []
	});
	for (let e of o) zn.has(e) || (zn.add(e), console.warn(`[tablechart] ${e}`));
	let s = i.gap, c = s ? "share" in s ? e.width * s.share : s.pixels : Math.max(e.width * Ln, Rn);
	return a && {
		squeeze: a,
		gap: c
	};
}, Vn = ({ squeeze: e, gap: t }, n, r, i, a) => (o) => r + a * Fn(o, n, i, e, t), Hn = (e, t) => !e || t <= e.squeeze.lo || t >= e.squeeze.hi, Un = (e, t) => ["tablechart-value", ...e.classes[t] ?? []].join(" "), Wn = (e, t, n) => V(n, Un(e, t)), Gn = (e, t, n, r, i) => H(U(r, e.formats[t]), i, Un(e, n)), Kn = (e) => e.names.flatMap((t, n) => e.classes[n]?.length ? [n] : []), qn = (e, t) => Kn(e).reduce((n, r) => Math.max(n, Wn(e, r, t)), 0), Jn = (e, t, n) => Kn(e).reduce((r, i) => {
	let a = e.values.map((e) => e[i] ?? 0), o = t ? a.reduce((e, t) => e + Math.max(t, 0), 0) : 0, s = a.map((t, r) => Gn(e, r, i, t, n));
	return Math.max(r, o ? Gn(e, 0, i, o, n) : 0, ...s);
}, 0), Yn = .38, Xn = 2, Zn = ({ fill: e, room: t, heights: n }, r, i = Yn) => {
	if (e !== void 0) return [e, e];
	let a = t || i, [o, s] = n, c = o === s ? s : Math.min(r * a, s);
	return [Math.min(Math.max(r * a, o), s), c];
}, Qn = 3 / 1.3, $n = 9 / 1.3, er = (e, t, n = 0, r = !1) => {
	let i = e.formats[n] ?? {
		prefix: "",
		suffix: "",
		decimals: 0
	}, a = r ? e.formats.reduce((e, t) => Math.max(e, t.decimals), 0) : 0, o = t.reduce((e, t) => Math.max(e, Te(String(t))), a);
	return (t) => U(e.stack ? Math.abs(t) : t, i, o);
}, tr = (e, t, n, r) => e.filter(n).reduce((e, n) => Math.max(e, H(t(n), r, "tablechart-tick")), 0) + 8, nr = (e, t, n) => {
	let r = (t - n) / (e.max - e.min);
	return (n) => t - (n - e.min) * r;
}, rr = (e, t, n) => ({
	min: e * n,
	max: t * n || 1,
	step: 0,
	ticks: []
}), ir = .9, ar = (e, t) => {
	let [n, r] = ze(e, t);
	return t.agreed ? [Math.min(n, t.agreed.low), Math.max(r, t.agreed.high)] : [n, r];
}, or = (e, t, n, r, i, a) => {
	let [o, s] = ar(e, t);
	if (t.scale) {
		let n = Ut(e, e.series.flatMap((e, n) => t.off.has(n) ? [] : [n])), c = t.openFoot ? n.reduce((e, t) => Math.min(e, t), Infinity) : o, l = Tt(t.scale, c, s, Math.max(r / (a * Qn), 2));
		return {
			...l,
			ticks: Dt(l, i, () => a * ir)
		};
	}
	if (!n && !t.grid && !t.floats) return rr(o, s, 1.02);
	let c = wt(o, s, r, a * Qn);
	return n || t.grid ? Ot(o, s, c, i, () => a * 1.2) : c;
}, sr = (e, t, n, r, i, a) => {
	let o = Vt(e, t, !0), s = er(e, n.rightTicks, o[0]), c = Wt(Ut(e, o)), l = (n) => e.series.flatMap((e, r) => Bt(t, r) === n ? [e.name] : []).join(", "), u = tr(n.rightTicks, s, c, a);
	return {
		at: nr(n.right, r, i),
		low: n.right.min,
		high: n.right.max,
		ticks: n.rightTicks,
		tickText: s,
		numbered: c,
		room: u,
		titles: [l(!1), l(!0)]
	};
}, cr = (e, t) => {
	let [n, r] = ze(e, t);
	return {
		low: n,
		high: r
	};
}, lr = (e, t, n) => {
	let r = lt(n), [i, a] = Zn(t.css ?? kn, t.width, t.aspect), o = Math.max(i, t.agreed?.plot ?? 0), s = t.css?.nameGap ?? 7, c = o + s + V(n, "tablechart-name"), l = (t.right?.size ?? 0) > 0, [u, d] = [Vt(e, t, !1), Vt(e, t, !0)], f = l && u.length > 0 && d.length > 0, p = l ? u.length || !d.length ? "left" : "right" : t.axis, m = !t.floats && ze(e, t)[0] < 0 ? V(n, "tablechart-value") + 4 : 0, h = f ? V(n, "tablechart-axis-title") + 4 : 0, g = {
		...cr(e, t),
		plot: i,
		above: (t.unnumbered ? r / 2 : Math.max(r * 1.4, t.headroom ?? 0, qn(e, n) + 4)) + h + (t.outerRoom ?? 0) + (t.noteRoom ?? 0),
		below: Xn + m + (t.footroom ?? 0)
	}, [_, v] = [o - Math.max(g.below, t.agreed?.below ?? 0), Math.max(g.above, t.agreed?.above ?? 0)], y = f ? Gt(e, t, Math.max(a / (r * Qn), 2), _ - v, () => r * 1.2) : null, b = y?.left ?? or(e, l ? {
		...Ht(e, t, p === "right"),
		scale: p === "right" ? void 0 : t.scale
	} : t, !!p, c, _ - v, r), x = y || b.min !== 0 ? null : Bn(t, b.max, ...ze(e, t)), S = (y?.leftTicks ?? b.ticks).filter((e) => Hn(x, e)), C = er(e, S, l ? (p === "right" ? d : u)[0] ?? 0 : 0, t.floats), w = f ? Wt(Ut(e, u)) : () => !0, T = y && sr(e, t, y, _, v, n), E = p ? tr(S, C, w, n) : 0, [D, O] = p === "right" ? [0, t.width - E] : [E, t.width - (T?.room ?? t.endRoom ?? 0)], k = x ? Vn(x, b.max, _, _ - v, -1) : nr(b, _, v), A = (e) => T && Bt(t, e) ? T.at : k, j = S.filter((e) => Hn(x, e)), M = e.names.some((t, n) => n > 0 && t === e.names[n - 1]) ? null : pt(e.names, (O - D) / ht(e.names.length, t.hidden).count, n, dt), ee = Math.max(V(n, "tablechart-name"), M?.tallest ?? 0);
	return {
		width: t.width,
		height: o + s + ee,
		line: r,
		nameRow: ee,
		start: _,
		end: v,
		low: b.min,
		high: b.max,
		at: k,
		left: D,
		right: O,
		top: v,
		bottom: _ + (t.footroom ?? 0),
		ticks: S,
		grid: j,
		tickText: C,
		axis: p,
		numbered: w,
		atOf: A,
		second: T,
		across: !1,
		needs: f || x ? void 0 : g,
		cut: x
	};
}, ur = .5, dr = (e, t, n, r) => {
	let i = V(n, "tablechart-value") * 1.1, a = e.grouped ? 1 : e.series.length, o = a > 1 && !t.stacked ? i * (a + .15 * (a - 1)) / .7 : t.stacked ? i / (t.barFill ?? .58) : i;
	return Math.max(o, V(n, "tablechart-name") * 1.2, r * 1.1);
}, fr = (e, t, n, r, i = 0, a = ur) => {
	let o = lt(n), s = t.css?.fill ?? Math.max(Zn(t.css ?? kn, t.width, a)[0], e.names.length * dr(e, t, n, i)), c = s + (t.axis ? o * 1.4 : 0), [l, u] = ar(e, t), d = e.formats[0] ?? {
		prefix: "",
		suffix: "",
		decimals: 0
	}, f = Math.max(H(U(u, d), n, "tablechart-value"), Jn(e, !!t.stacked, n)) + o, p = t.width - f - (t.outerRoom ?? 0), m = wt(l, u, t.width, o * $n), h = e.stack ? kt(m, t.width, o * $n) : m, g = er(e, t.scale && t.scale.length > 2 ? t.scale : h.ticks), _ = (e) => H(g(e), n, "tablechart-tick") + 8, v = (e) => {
		if (!t.scale) return y(e);
		let n = Tt(t.scale, l, u, Math.max(t.width / (o * $n), 2));
		return {
			...n,
			ticks: Dt(n, p - e, _)
		};
	}, y = (e) => t.axis || t.grid ? Ot(l, u, h, p - e, _) : rr(l, u, 1), b = l < 0 && !e.stack ? H(U(l, d), n, "tablechart-value") + 12 : 0, x = (e) => (l - e.min) / (e.max - e.min), S = ((e) => Math.max(r, (b + r - x(e) * p) / (1 - x(e))))(v(r)), C = v(S), w = C.min === 0 ? Bn(t, C.max, l, u) : null, T = C.ticks.filter((e) => Hn(w, e)), E = (p - S) / (C.max - C.min), D = w ? Vn(w, C.max, S, p - S, 1) : (e) => S + (e - C.min) * E, O = T;
	return {
		width: t.width,
		height: c,
		line: o,
		start: S,
		end: p,
		low: C.min,
		high: C.max,
		at: D,
		left: S,
		right: p,
		top: 0,
		bottom: s,
		ticks: T,
		grid: O,
		tickText: g,
		axis: t.axis,
		numbered: () => !0,
		atOf: () => D,
		second: null,
		across: !0,
		needs: w ? void 0 : {
			...cr(e, t),
			plot: s,
			above: 0,
			below: 0
		},
		cut: w
	};
}, pr = (e) => e.data?.place === "inside", mr = (e, t) => t.some((e) => e.length) ? {
	...e,
	marks: e.marks.map((e) => {
		let n = e.class.split(" "), r = (t[e.source?.row ?? -1] ?? []).filter((e) => !n.includes(e));
		return r.length ? {
			...e,
			class: `${e.class} ${r.join(" ")}`
		} : e;
	})
} : e, hr = (e, t) => e[0] < t[0] + t[2] && t[0] < e[0] + e[2] && e[1] < t[1] + t[3] && t[1] < e[1] + e[3], gr = (e, t) => e[0] >= t[0] && e[1] >= t[1] && e[0] + e[2] <= t[0] + t[2] && e[1] + e[3] <= t[1] + t[3], _r = (e, t, n) => {
	if (e.length > 400) return e.map(() => null);
	let r = 1;
	for (let t of e) for (let [, , e, n] of t) r = Math.max(r, e, n);
	let i = /* @__PURE__ */ new Map(), a = ([e, t, n, i]) => {
		let a = [];
		for (let o = Math.floor(e / r); o <= Math.floor((e + n) / r); o++) for (let e = Math.floor(t / r); e <= Math.floor((t + i) / r); e++) a.push(`${o} ${e}`);
		return a;
	}, o = (e) => {
		for (let t of a(e)) i.get(t)?.push(e) ?? i.set(t, [e]);
	}, s = (e) => gr(e, n) && a(e).every((t) => !i.get(t)?.some((t) => hr(e, t)));
	return t.forEach(o), e.map((e) => {
		let t = e.findIndex(s);
		return t < 0 ? null : (o(e[t]), t);
	});
}, vr = [
	1,
	.95,
	.9,
	.85,
	.8,
	.75,
	.7,
	.65,
	.6
], yr = (e, t, n) => vr.find((r) => {
	let i = e(r);
	return i.length <= 400 && _r(i.map((e) => [e]), t, n).every((e) => e !== null);
}) ?? null, br = (e, t, n, r) => [
	e - n / 2,
	t - r / 2,
	n,
	r
], xr = (e) => ({
	...e,
	opacity: 0
}), Sr = (e, t, n) => e[0] + e[2] + n <= t[0] || t[0] + t[2] + n <= e[0] || e[1] + e[3] <= t[1] || t[1] + t[3] <= e[1], Cr = (e, t = 0, n = 4) => {
	let r = (t) => {
		let r = e.flatMap((r, i) => i >= t && i % t === 0 ? [!Sr(e[i - t], r, n)] : []);
		return r.length ? r.filter(Boolean).length / r.length : 0;
	}, i = 1;
	for (; i < e.length && r(i) > t;) i++;
	return i;
}, wr = (e, t, n) => {
	let r = Cr(e.map((e) => br(e.x, e.y, t(e), n)));
	return e.map((e, t) => t % r ? xr(e) : e);
}, Tr = (e, t, n) => {
	let r = e.reduce((e, n) => Math.min(e, t / n), 1);
	return r >= n ? r : 0;
}, K = (e) => `--n:${e}; --m: var(--_muted-${e + 1}, 0); --palette: var(--tablechart-color-${e + 1});`, Er = (e) => e < 12 ? "" : K(e), Dr = (e, t) => {
	let n = e.keys?.[t];
	return n && e.keyAttribute ? { translation: [e.keyAttribute, n] } : {};
}, Or = (e, t) => {
	let n = e.series[t]?.key;
	return n && e.keyAttribute ? { translation: [e.keyAttribute, n] } : {};
}, kr = (e, t, n, r, i, a, o = "") => ({
	kind: "text",
	key: e,
	class: e.startsWith("name") ? "tablechart-name" : "tablechart-value",
	style: o,
	row: t,
	x: n,
	y: r,
	text: i,
	opacity: a,
	frame: e.startsWith("name")
}), Ar = .3, jr = (e) => {
	let t = [];
	return e.forEach((n, r) => {
		let i = t.at(-1);
		i && n && e[i.row] === n ? i.length++ : t.push({
			row: r,
			length: 1
		});
	}), t;
}, Mr = (e) => {
	let t = e.reduce((e, { length: t }) => Math.max(e, t), 1);
	return e.length <= 2 ? e : e.filter(({ length: n }, r) => r > 0 && r < e.length - 1 || n >= t / 2);
}, Nr = (e, t, n, r, i, a, o = 0, s = V(a, "tablechart-name")) => {
	let c = V(a, "tablechart-name"), l = r - s, u = ht(e.names.length, t.hidden), d = o + n * u.count, f = e.names.flatMap((e, t) => u.isOn(t) ? [{
		name: e,
		row: t
	}] : []), p = Mr(jr(f.map(({ name: e }) => e)).map(({ row: e, length: t }) => ({
		row: f[e].row,
		length: t
	}))), m = qe(a, "tablechart-name"), h = p.map(({ row: t }) => H(e.names[t], a, "tablechart-name")), g = p.every(({ length: e }) => e === 1) ? pt(p.map(({ row: t }) => e.names[t]), n, a, dt) : null, _ = (e) => !!g && h[e] * g.scale > g.room, v = g ? g.scale : Tr(p.map(({ length: e }, t) => (h[t] + m * ut) / e), n, dt), y = v || 1, b = p.map(({ row: r, length: i }, s) => {
		let f = g && _(s) ? g.room : h[s] * y, p = g && _(s) ? rt(e.names[r], a, "tablechart-name", g.room / g.scale) * g.scale : c * y, v = g && _(s) ? `--_wrap: ${Math.round(g.room * 100) / 100}px; --_align: center; --_break: normal;` : "", b = l + p / 2, x = f / 2, S = o + (u.at(r) + .5) * n + (i > 1 ? m * Ar + x : 0), C = Math.min(Math.max(S, o + x), d - x);
		return {
			...kr(`name|${r}`, r, C, b, e.names[r], Le(t, e.series.length, r), v),
			fit: y < 1 ? y : void 0,
			source: { row: r },
			...Dr(e, r)
		};
	}), x = e.names.flatMap((t, r) => u.isOn(r) ? [] : [{
		...kr(`name|${r}`, r, o + u.at(r) * n, l + c / 2, t, 0),
		source: { row: r },
		...Dr(e, r)
	}]);
	return [...v ? b : wr(b, (e) => H(e.text, a, "tablechart-name"), i), ...x];
}, Pr = (e, t, n, r = kn) => {
	let { nameMax: i } = r, a = "pixels" in i ? i.pixels : t * i.share, o = e.names.reduce((e, t) => Math.max(e, H(t, n, "tablechart-name")), 0), s = Math.min(o, a), c = r.nameGap ?? 8;
	return {
		gutter: s + c + 4,
		widest: s,
		gap: c
	};
}, Fr = (e, t, n, r, i) => {
	let a = ht(e.names.length, t.hidden), o = V(i, "tablechart-name") * 1.1, s = n >= o ? 1 : Math.ceil(o / n);
	return e.names.map((o, c) => {
		let l = (a.at(c) + (a.isOn(c) ? .5 : 0)) * n, u = H(o, i, "tablechart-name"), d = u > r.widest + .5, f = d ? r.widest : u, p = d ? `--_wrap: ${Math.round(r.widest * 100) / 100}px;` : "", m = !!Le(t, e.series.length, c) && a.isOn(c) && a.at(c) % s === 0;
		return {
			...kr(`name|${c}`, c, r.gutter - r.gap - f / 2, l, o, +!!m, p),
			source: { row: c },
			...Dr(e, c)
		};
	});
}, Ir = (e, t, n) => e.names.reduce((e, r) => H(r, n, "tablechart-name") > t.widest + .5 ? Math.max(e, rt(r, n, "tablechart-name", t.widest)) : e, 0), Lr = 2e3, Rr = 2, zr = (e, t, n) => {
	let r = Math.floor(Lr / Math.max(t, 1)), i = Math.floor(n / Rr);
	return Math.ceil(e / Math.max(1, Math.min(r, i)));
}, Br = (e) => e === null ? -1 : Math.abs(e), Vr = (e, t, n) => {
	if (n <= 1) return e;
	let r = e.names.length, i = e.values.length, a = Math.ceil(r / n), o = Array(a);
	for (let t = 0; t < a; t++) o[t] = e.names[t * n];
	if (t.stacked || e.grouped) {
		let s = Array(a), c = [];
		for (let n = 0; n < i; n++) (e.grouped || !t.off.has(n)) && c.push(n);
		for (let t = 0; t < a; t++) {
			let i = t * n, a = Math.min(i + n, r), o = i, l = -Infinity;
			for (let t = i; t < a; t++) {
				let n = e.grouped ? -1 : 0;
				for (let r = 0; r < c.length; r++) {
					let i = e.values[c[r]][t];
					if (e.grouped) {
						let e = Br(i);
						e > n && (n = e);
					} else i !== null && (n += Math.abs(i));
				}
				n > l && (l = n, o = t);
			}
			s[t] = o;
		}
		let l = e.values.map((e) => {
			let t = Array(a);
			for (let n = 0; n < a; n++) t[n] = e[s[n]];
			return t;
		});
		return {
			...e,
			pinned: void 0,
			names: o,
			values: l
		};
	}
	let s = e.values.map((e) => {
		let t = Array(a);
		for (let i = 0; i < a; i++) {
			let a = i * n, o = Math.min(a + n, r), s = a, c = Br(e[a]);
			for (let t = a + 1; t < o; t++) {
				let n = Br(e[t]);
				n > c && (c = n, s = t);
			}
			t[i] = e[s];
		}
		return t;
	});
	return {
		...e,
		pinned: void 0,
		names: o,
		values: s
	};
}, Hr = 1, Ur = (e, t) => {
	let n = Math.max(1, Math.floor(t / Hr));
	return e > n * 2 ? Math.ceil(e / n) : 1;
}, Wr = (e, t, n) => {
	if (n <= 1) return e;
	let r = e.names.length, i = e.values.length, a = Math.ceil(r / n), o = a * 2, s = Array(o);
	for (let t = 0; t < a; t++) {
		let i = t * n, a = Math.min(i + n, r) - 1;
		s[t * 2] = e.names[i], s[t * 2 + 1] = e.names[a];
	}
	if (t.stacked) {
		let c = Array(o), l = [];
		for (let e = 0; e < i; e++) t.off.has(e) || l.push(e);
		for (let t = 0; t < a; t++) {
			let i = t * n, a = Math.min(i + n, r), o = i, s = i, u = Infinity, d = -Infinity;
			for (let t = i; t < a; t++) {
				let n = 0;
				for (let r = 0; r < l.length; r++) n += e.values[l[r]][t] ?? 0;
				n < u && (u = n, o = t), n > d && (d = n, s = t);
			}
			c[t * 2] = o < s ? o : s, c[t * 2 + 1] = o < s ? s : o;
		}
		let u = e.values.map((e) => {
			let t = Array(o);
			for (let n = 0; n < o; n++) t[n] = e[c[n]];
			return t;
		});
		return {
			...e,
			pinned: void 0,
			names: s,
			values: u
		};
	}
	let c = e.values.map((e) => {
		let t = Array(o);
		for (let i = 0; i < a; i++) {
			let a = i * n, o = Math.min(a + n, r), s = -1, c = -1, l = Infinity, u = -Infinity;
			for (let t = a; t < o; t++) {
				let n = e[t];
				n !== null && (n < l && (l = n, s = t), n > u && (u = n, c = t));
			}
			if (s < 0) t[i * 2] = e[a], t[i * 2 + 1] = e[a];
			else {
				let n = s < c ? s : c, r = s < c ? c : s;
				t[i * 2] = e[n], t[i * 2 + 1] = e[r];
			}
		}
		return t;
	});
	return {
		...e,
		pinned: void 0,
		names: s,
		values: c
	};
};
function Gr(e, t) {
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
var Kr = 64, qr = .0625, Jr = (e, t, n, r, i, a) => {
	let o = i - n, s = a - r, c = o * o + s * s;
	if (!c) return (e - n) ** 2 + (t - r) ** 2;
	let l = s * (e - n) - o * (t - r);
	return l * l / c;
}, Yr = (e, t, n) => {
	let r = e.length;
	if (r <= Kr) return e;
	let i = new Uint8Array(r);
	i[0] = 1, i[r - 1] = 1;
	let a = [[0, r - 1]];
	for (; a.length;) {
		let [r, o] = a.pop(), [s, c] = [e[r], e[o]], [l, u, d, f] = [
			t[s],
			n[s],
			t[c],
			n[c]
		], p = 0, m = -1;
		for (let i = r + 1; i < o; i++) {
			let r = e[i], a = Jr(t[r], n[r], l, u, d, f);
			a <= p || (p = a, m = i);
		}
		p > qr && m >= 0 && (i[m] = 1, a.push([r, m], [m, o]));
	}
	return e.filter((e, t) => i[t]);
}, q = (e) => String(Math.round(e * 1e3) / 1e3), Xr = (e, t, n) => e + (t - e) * n, Zr = (e, t) => {
	let [n, r, i, a] = e, o = (e, n) => [Xr(e[0], n[0], t), Xr(e[1], n[1], t)], [s, c, l] = [
		o(n, r),
		o(r, i),
		o(i, a)
	], [u, d] = [o(s, c), o(c, l)];
	return [
		n,
		s,
		u,
		o(u, d)
	];
}, Qr = ([e, t]) => `${q(e)},${q(t)}`, $r = (e, t, n, r = Infinity) => {
	let i = n ? Gr(e, t) : null, a = "";
	for (let n = 1; n < e.length; n++) {
		let [o, s] = [e[n], t[n]], [c, l] = [e[n - 1], t[n - 1]];
		if (c >= r) break;
		let u = o > r ? (r - c) / (o - c) : 1;
		if (!i) {
			a += `L${q(Xr(c, o, u))},${q(Xr(l, s, u))}`;
			continue;
		}
		let d = (o - c) / 3, f = [
			[c, l],
			[c + d, l + i[n - 1] * d],
			[o - d, s - i[n] * d],
			[o, s]
		], [, p, m, h] = u < 1 ? Zr(f, u) : f;
		a += `C${Qr(p)} ${Qr(m)} ${Qr(h)}`;
	}
	return a;
}, ei = (e) => {
	let t = [[]];
	return e.xs.forEach((n, r) => {
		e.gaps[r] ? t[t.length - 1].length && t.push([]) : t[t.length - 1].push(r);
	}), t.filter((e) => e.length > 1);
}, ti = 2, ni = (e, t) => {
	if (e.length <= 2) return e;
	let n = [e[0]], r = Math.round(t[e[0]] * ti);
	for (let i = 1; i < e.length - 1; i++) {
		let a = Math.round(t[e[i]] * ti);
		a !== r && (n.push(e[i]), r = a);
	}
	return n.push(e[e.length - 1]), n;
}, ri = (e) => e.reveal === void 0 || e.reveal >= 1 || e.bottoms ? Infinity : Xr(e.xs[0] ?? 0, e.xs[e.xs.length - 1] ?? 0, e.reveal), ii = (e, t) => {
	let n = e.flat ? t : ni(t, e.xs), r = !e.flat && !e.smooth, i = r ? Yr(n, e.xs, e.tops) : n, a = i.map((t) => e.xs[t]), o = i.map((t) => e.tops[t]), s = ri(e);
	if (a[0] > s) return "";
	let c = `M${q(a[0])},${q(o[0])}${$r(a, o, e.smooth, s)}`;
	if (!e.bottoms) return c;
	let l = (r ? Yr(n, e.xs, e.bottoms) : n).slice().reverse(), u = l.map((t) => e.xs[t]), d = l.map((t) => e.bottoms?.[t] ?? 0);
	return `${c}L${q(u[0])},${q(d[0])}${$r(u, d, e.smooth)}Z`;
}, ai = .35, oi = 1e-6, si = (e, t, n) => {
	let r = Math.min(e - t, 1);
	return r <= oi ? {
		up: 0,
		across: 0
	} : n ? {
		up: Math.min(r / ai, 1),
		across: Math.max((r - ai) / .65, 0)
	} : {
		up: 1,
		across: r
	};
}, ci = (e) => e.xs.length / 2 * Math.min(e.reveal ?? 1, 1), li = (e, t) => {
	let n = ci(e), r = "";
	for (let i = 0; i + 1 < t.length; i += 2) {
		let [a, o] = [t[i], t[i + 1]], [s, c] = [e.tops[a], i ? e.tops[t[i - 1]] : e.tops[a]], { up: l, across: u } = si(n, a / 2, s !== c);
		if (!l || (r += `${i ? "L" : "M"}${q(e.xs[a])},${q(Xr(c, s, l))}`, !u)) break;
		r += `L${q(Xr(e.xs[a], e.xs[o], u))},${q(s)}`;
	}
	return r;
}, ui = (e) => {
	if (!e.flat || e.reveal === void 0 || e.reveal >= 1) return e.reveal;
	let t = ci(e), n = Math.floor(t + oi);
	return (n + si(t, n, n > 0 && n < e.tops.length / 2 && e.tops[n * 2] !== e.tops[n * 2 - 1]).across) / (e.xs.length / 2);
}, di = (e) => ei(e).map((t) => e.flat && !e.bottoms ? li(e, t) : ii(e, t)).join(""), fi = 2 * Math.PI, pi = (e, t, n, r) => `${q(e + Math.sin(r) * n)},${q(t - Math.cos(r) * n)}`, mi = ({ cx: e, cy: t, inner: n, outer: r, start: i, span: a }) => {
	if (a <= 0) return "";
	if (a >= fi - 1e-6) return mi({
		cx: e,
		cy: t,
		inner: n,
		outer: r,
		start: i,
		span: fi / 2
	}) + mi({
		cx: e,
		cy: t,
		inner: n,
		outer: r,
		start: i + fi / 2,
		span: fi / 2
	});
	let o = i + a, s = +(a > Math.PI), c = `M${pi(e, t, r, i)}A${q(r)},${q(r)} 0 ${s} 1 ${pi(e, t, r, o)}`;
	return n <= 0 ? `${c}L${q(e)},${q(t)}Z` : `${c}L${pi(e, t, n, o)}A${q(n)},${q(n)} 0 ${s} 0 ${pi(e, t, n, i)}Z`;
}, hi = 4, gi = (e) => e < 0 ? -1 : 1, _i = ({ x1: e, y1: t, y2: n }, { x: r, y: i, bend: a, upright: o }) => {
	if (o) {
		let t = gi(e - r), o = Math.max(0, Math.min(hi, Math.abs(e - r) / 2, a - i, n - a));
		return `M${q(e)},${q(n)}V${q(a + o)}Q${q(e)},${q(a)} ${q(e - t * o)},${q(a)}H${q(r + t * o)}Q${q(r)},${q(a)} ${q(r)},${q(a - o)}V${q(i)}`;
	}
	let s = gi(i - t), c = Math.max(0, Math.min(hi, Math.abs(i - t) / 2, a - e, r - a));
	return `M${q(e)},${q(t)}H${q(a - c)}Q${q(a)},${q(t)} ${q(a)},${q(t + s * c)}V${q(i - s * c)}Q${q(a)},${q(i)} ${q(a + c)},${q(i)}H${q(r)}`;
}, vi = ({ x: e, y: t, width: n, height: r, radius: i = 0, base: a = "bottom" }) => {
	let [o, s] = a === "left" || a === "right" ? [Math.max(r, 0), Math.max(n, 0)] : [Math.max(n, 0), Math.max(r, 0)], c = Math.max(0, Math.min(i, o / 2, (s + i) / 2)), l = (i, o) => a === "bottom" ? `${q(e + i)},${q(t + r - o)}` : a === "top" ? `${q(e + i)},${q(t + o)}` : a === "left" ? `${q(e + o)},${q(t + i)}` : `${q(e + n - o)},${q(t + i)}`, u = +(a === "bottom" || a === "left"), d = s - c, f = d >= 0 ? 0 : c - Math.sqrt(Math.max(c * c - d * d, 0)), p = (e, t) => `A${q(c)},${q(c)} 0 0 ${u} ${l(e, t)}`, [m, h] = d >= 0 ? [`L${l(0, d)}`, `L${l(o, 0)}`] : ["", ""];
	return `M${l(f, 0)}${m}${p(c, s)}L${l(o - c, s)}${p(o - f, Math.max(d, 0))}${h}`;
}, yi = 2 * Math.PI, bi = (e) => String(Math.round(e * 100) / 100), xi = ([e, t]) => `${bi(e)},${bi(t)}`, Si = (e, t, { angle: n, side: r }, i, a) => [e + Math.sin(n) * i + Math.cos(n) * a * r, t - Math.cos(n) * i + Math.sin(n) * a * r], Ci = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]) > 0, wi = (e, t, n, r, i, a, o) => {
	let s = o ? i - a : i + a, c = Math.sqrt(s ** 2 - (r + a) ** 2);
	if (!(c > 0)) return null;
	let l = Si(e, t, n, c, r + a), u = [e + (l[0] - e) * i / s, t + (l[1] - t) * i / s];
	return [
		Si(e, t, n, c, r),
		u,
		l
	];
}, Ti = (e, t, [n, r]) => Math.atan2(n - e, t - r), Ei = (e, t) => {
	let n = ((t - e) % yi + yi) % yi;
	return n > yi - 1e-6 ? 0 : n;
}, Di = (e, t, n, r) => `A${bi(e)},${bi(e)} 0 ${+(n > Math.PI)} ${+!!r} ${xi(t)}`, Oi = (e, t, n, r) => e > 0 ? `A${bi(e)},${bi(e)} 0 0 ${+!!Ci(t, n, r)} ${xi(r)}` : "", ki = (e, t, n, r, i, a) => {
	if (a < Math.PI) {
		let r = n.angle + a / 2, o = i / Math.sin(a / 2);
		return [[e + Math.sin(r) * o, t - Math.cos(r) * o]];
	}
	return [Si(e, t, r, 0, i), Si(e, t, n, 0, i)];
}, Ai = (e) => {
	let { cx: t, cy: n, inner: r, outer: i, start: a, span: o } = e, s = (e.gap ?? 0) / 2;
	if (o <= 0) return "";
	if (o >= yi - 1e-6 || !s && !e.corner) return mi(e);
	let c = {
		angle: a,
		side: 1
	}, l = {
		angle: a + o,
		side: -1
	}, u = Math.sin(Math.min(o / 2, Math.PI / 2)), d = (i * u - s) / (1 + u), f = r > s && u < 1 ? (r * u - s) / (1 - u) : Infinity, p = e.corner ?? 0, m = Math.max(0, Math.min(p, (i - r) / 2, d)), h = Math.max(0, Math.min(p * r / i, (i - r) / 2, f)), g = wi(t, n, c, s, i, m, !0), _ = wi(t, n, l, s, i, m, !0);
	if (!g || !_) return "";
	let v = Ei(Ti(t, n, g[1]), Ti(t, n, _[1]));
	if (v > o) return "";
	let y = `M${xi(g[1])}${Di(i, _[1], v, !0)}${Oi(m, _[2], _[1], _[0])}`, b = r > s ? wi(t, n, l, s, r, h, !1) : null, x = r > s ? wi(t, n, c, s, r, h, !1) : null, S = b && x ? Ei(Ti(t, n, x[1]), Ti(t, n, b[1])) : Infinity;
	if (b && x && S <= o) y += `L${xi(b[0])}${Oi(h, b[2], b[0], b[1])}${Di(r, x[1], S, !1)}`, y += `${Oi(h, x[2], x[1], x[0])}`;
	else {
		let e = ki(t, n, c, l, s, o);
		if (o < Math.PI && Math.hypot(e[0][0] - t, e[0][1] - n) >= i - m) return "";
		y += e.map((e) => `L${xi(e)}`).join("");
	}
	return `${y}L${xi(g[0])}${Oi(m, g[2], g[0], g[1])}Z`;
}, J = (e) => String(Math.round(e * 10) / 10), ji = (e) => e < 0 ? -1 : 1, Mi = 5, Ni = ({ x1: e, y1: t, x2: n, y2: r }, { at: i, across: a }) => {
	if (a) {
		let [a, o, s] = [
			ji(i - e),
			ji(n - i),
			ji(r - t)
		], c = Math.max(0, Math.min(Mi, Math.abs(i - e), Math.abs(n - i), Math.abs(r - t) / 2));
		return `M${J(e)},${J(t)}H${J(i - a * c)}Q${J(i)},${J(t)} ${J(i)},${J(t + s * c)}V${J(r - s * c)}Q${J(i)},${J(r)} ${J(i + o * c)},${J(r)}H${J(n)}`;
	}
	let [o, s, c] = [
		ji(i - t),
		ji(r - i),
		ji(n - e)
	], l = Math.max(0, Math.min(Mi, Math.abs(i - t), Math.abs(r - i), Math.abs(n - e) / 2));
	return `M${J(e)},${J(t)}V${J(i - o * l)}Q${J(e)},${J(i)} ${J(e + c * l)},${J(i)}H${J(n - c * l)}Q${J(n)},${J(i)} ${J(n)},${J(i + s * l)}V${J(r)}`;
}, Pi = ({ x1: e, y1: t, x2: n, y2: r }, i) => {
	let a = Math.hypot(n - e, r - t) || 1, [o, s] = [-(r - t) / a, (n - e) / a];
	return `M${J(n)},${J(r)}L${J(e + o * i)},${J(t + s * i)}L${J(e - o * i)},${J(t - s * i)}Z`;
}, Fi = ([e, t], [n, r], [i, a], o, s) => {
	let c = (e, t, n) => [e + i * n, t + a * n];
	if (!o) return [c(e, t, s), c(n, r, s)];
	let l = Math.hypot(n - e, r - t) * .08;
	return [
		0,
		1,
		2,
		3
	].map((i) => c(e + (n - e) * i / 3, t + (r - t) * i / 3, s + (i % 2 ? -l : l)));
}, Ii = (e) => e.map(([e, t], n) => `${n ? "L" : "M"}${J(e)},${J(t)}`).join(""), Li = ({ x1: e, y1: t, x2: n, y2: r }, { gap: i, zigzag: a, band: o, inline: s }) => {
	if (s) return Ri([e, t], [n, r], i / 2, o);
	let c = Math.abs(n - e) >= Math.abs(r - t) ? [0, ji(n - e)] : [-ji(r - t), 0], l = Fi([e, t], [n, r], c, a, -i / 2), u = Fi([e, t], [n, r], c, a, i / 2);
	return o ? `${Ii([...l, ...u.reverse()])}Z` : Ii(l) + Ii(u);
}, Ri = ([e, t], [n, r], i, a) => {
	let o = Math.hypot(n - e, r - t) || 1, [s, c] = [-(r - t) / o, (n - e) / o], l = (i, a) => [e + (n - e) * i + s * a, t + (r - t) * i + c * a];
	return a ? `${Ii([
		l(0, -i),
		l(1, -i),
		l(1, i),
		l(0, i)
	])}Z` : Ii([
		l(0, 0),
		l(.25, i),
		l(.75, -i),
		l(1, 0)
	]);
}, zi = "http://www.w3.org/2000/svg", Bi = {
	box: "rect",
	run: "path",
	point: "circle",
	segment: "path",
	arc: "path",
	text: "div"
}, Vi = (e) => e.kind === "box" && e.radius !== void 0 ? "path" : e.kind === "point" && e.shape !== "circle" ? e.shape === "square" ? "rect" : "path" : Bi[e.kind], Hi = /* @__PURE__ */ new WeakMap(), Ui = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), Gi = 0, Ki = /* @__PURE__ */ new WeakMap(), qi = /* @__PURE__ */ new WeakMap(), Ji = 0, Yi = 1e5, Xi = (e, t) => {
	let n = qi.get(e) ?? /* @__PURE__ */ new Map();
	qi.set(e, n);
	let r = n.get(t);
	return r || (r = document.createElementNS(zi, "mask"), Qi(r, {
		id: `tf-mask-${++Ji}`,
		maskUnits: "userSpaceOnUse",
		x: -1e5,
		y: -1e5,
		width: 2 * Yi,
		height: 2 * Yi
	}), e.prepend(r), n.set(t, r)), r;
}, Zi = (e) => {
	let t = e.kind === "text" ? document.createElement("div") : document.createElementNS(zi, Vi(e)), { series: n, row: r } = e.source ?? {};
	return n !== void 0 && t.setAttribute("data-series", String(n + 1)), r !== void 0 && t.setAttribute("data-row", String(r + 1)), t;
}, Y = (e) => Math.round(e * 1e3) / 1e3, Qi = (e, t) => {
	for (let [n, r] of Object.entries(t)) {
		let t = typeof r == "number" ? String(Y(r)) : r;
		e.getAttribute(n) !== t && e.setAttribute(n, t);
	}
}, $i = (e, t, n) => {
	e.getPropertyValue(t) !== n && (n ? e.setProperty(t, n) : e.removeProperty(t));
}, ea = ({ x: e, y: t, clip: n, size: r, hang: i }) => {
	let [[a, o, s, c], [l, u]] = [n ?? [
		0,
		0,
		0,
		0
	], r ?? [0, 0]], d = [
		o - (t - u / 2),
		e + l / 2 - (a + s),
		t + u / 2 - (o + c),
		a - (e - l / 2)
	].map(Y);
	return i && ([d[1], d[3]] = [-l, -l]), d.some((e) => e > 0) ? `inset(${d.map((e) => `${e}px`).join(" ")})` : "";
}, ta = ([e, t, n, r = 1]) => `rgb(${[
	e,
	t,
	n
].map(Math.round).join(" ")} / ${Y(r)})`, na = ({ x: e, y: t, size: n, shape: r }) => {
	if (r === "circle") return {
		cx: e,
		cy: t,
		r: n
	};
	if (r === "square") return {
		x: e - n * .88,
		y: t - n * .88,
		width: n * 1.76,
		height: n * 1.76
	};
	if (r === "triangle") {
		let [r, i] = [n * 1.3 * .87, n * 1.3 * .75];
		return { d: `M${Y(e)},${Y(t - i)}L${Y(e + r)},${Y(t + i)}L${Y(e - r)},${Y(t + i)}Z` };
	}
	let i = n * 1.2;
	return { d: `M${Y(e)},${Y(t - i)}L${Y(e + i)},${Y(t)}L${Y(e)},${Y(t + i)}L${Y(e - i)},${Y(t)}Z` };
}, ra = (e) => e.kind === "box" ? e.radius === void 0 ? {
	x: e.x,
	y: e.y,
	width: Math.max(e.width, 0),
	height: Math.max(e.height, 0)
} : { d: vi(e) } : e.kind === "run" ? { d: di(e) || "M0,0" } : e.kind === "arc" ? { d: Ai(e) || "M0,0" } : e.kind === "segment" && e.elbow ? { d: _i(e, e.elbow) } : e.kind === "segment" && e.bracket ? { d: Ni(e, e.bracket) } : e.kind === "segment" && e.arrow ? { d: Pi(e, e.arrow) } : e.kind === "segment" && e.cut ? { d: Li(e, e.cut) } : e.kind === "segment" ? { d: `M${Y(e.x1)},${Y(e.y1)}L${Y(e.x2)},${Y(e.y2)}` } : na(e), ia = (e, t) => {
	if (t === void 0 && !e.clipPath) return;
	let n = t ?? 1, r = n <= 0 ? 10 : n >= 1 ? -10 : 0;
	$i(e, "clip-path", `inset(-10px calc(${Y((1 - n) * 100)}% + ${r}px) -10px -10px)`);
}, aa = (e, t, n, r) => {
	if (n.fade === void 0) return;
	let i = Wi.get(t);
	i || (i = document.createElementNS(zi, "linearGradient"), Qi(i, {
		id: `tf-fade-${++Gi}`,
		x1: 0,
		x2: 0,
		y1: 0,
		y2: 1
	}), e.prepend(i), Wi.set(t, i)), $i(t.style, "fill", `url("#${i.id}")`);
	let a = n.source?.series;
	if (a !== void 0 && Qi(i, { "data-series": a + 1 }), i.getAttribute("style") !== ca(n) && i.setAttribute("style", ca(n)), r?.kind === "run" && r.fade === n.fade && i.firstChild) return;
	let o = [
		...n.fade > 0 ? [[0, !1]] : [],
		[n.fade, !0],
		...n.fade < 1 ? [[1, !1]] : []
	];
	i.innerHTML = o.map(([e, t]) => `<stop class="tablechart-area-stop" offset="${Y(e)}"${t ? " data-faded" : ""}/>`).join("");
}, oa = (e, { over: t, overInk: n }) => {
	$i(e, "--_over", t && n ? String(Y(t)) : ""), $i(e, "--_over-ink", t && n ? ta(n.ink) : ""), $i(e, "--_over-through", t && n ? ta(n.through) : "");
}, sa = (e, t, n) => {
	for (let r of Object.keys(n?.data ?? {})) t.data?.[r] === void 0 && e.removeAttribute(`data-${r}`);
	for (let [n, r] of Object.entries(t.data ?? {})) e.getAttribute(`data-${n}`) !== r && e.setAttribute(`data-${n}`, r);
}, ca = ({ style: e, source: t }) => {
	let n = t?.series;
	return n === void 0 ? e : e.replace(K(n), Er(n)).trim();
}, la = (e, t, n) => {
	t.getAttribute("class") !== n.class && t.setAttribute("class", n.class), sa(t, n, Ui.get(t)), Ki.get(t) !== n.style && (t.setAttribute("style", ca(n)), Ki.set(t, n.style));
	let r = t.style, i = Y(n.opacity);
	$i(r, "opacity", i > 0 && i < 1 ? String(i) : ""), t.hasAttribute("data-hidden") !== !i && t.toggleAttribute("data-hidden", !i), n.kind === "segment" && n.ink && $i(r, "--_border", ta(n.ink)), n.mask ? Qi(t, { mask: `url(#${Xi(e, n.mask).id})` }) : t.hasAttribute("mask") && t.removeAttribute("mask"), n.kind === "segment" && da(r, n), n.kind === "run" && aa(e, t, n, Ui.get(t)), n.kind === "text" ? (n.markup ? ha(t, n) : n.hang && fa.test(n.text) ? pa(t, n.text) : (t.textContent !== n.text || t.firstElementChild) && (t.textContent = n.text), n.translation && t.getAttribute(n.translation[0]) !== n.translation[1] && t.setAttribute(...n.translation), $i(r, "--_text-size", n.fit && n.fit !== 1 ? String(Math.round(n.fit * 1e3) / 1e3) : ""), $i(r, "--_halo", n.halo ? String(Y(n.halo)) : ""), oa(r, n), $i(r, "--_x", String(Y(n.x))), $i(r, "--_y", String(Y(n.y))), $i(r, "clip-path", n.clip && n.size ? ea(n) : "")) : (Qi(t, ra(n)), n.kind === "run" && n.bottoms && ia(r, ui(n)));
}, ua = ({ x1: e, y1: t, x2: n, y2: r, bracket: i }) => i ? i.across ? Math.abs(i.at - e) + Math.abs(r - t) + Math.abs(n - i.at) : Math.abs(i.at - t) + Math.abs(n - e) + Math.abs(r - i.at) : Math.hypot(n - e, r - t), da = (e, t) => {
	if (t.draw === void 0) {
		e.strokeDasharray &&= "";
		return;
	}
	let n = Math.ceil(ua(t)) + 2;
	$i(e, "stroke-dasharray", `${Y(t.draw * n)}px ${n}px`);
}, fa = /^[-\u2212](?=\d)/, pa = (e, t) => {
	if (e.textContent === t && e.firstElementChild) return;
	let n = document.createElement("span");
	n.className = "tablechart-hang", n.textContent = t[0], e.replaceChildren(n, t.slice(1));
}, ma = /* @__PURE__ */ new WeakMap(), ha = (e, { text: t, bracket: n, open: r = 1 }) => {
	let i = n ? `${n[0]}<span class="tablechart-bracket">${n[1]}</span>${n[2]}` : t, a = e.style;
	ma.get(e) !== i && (e.innerHTML = i, ma.set(e, i)), $i(a, "--_bracket", n ? `${Y(n[3])}px` : ""), $i(a, "--_open", n && r !== 1 ? String(Y(r)) : "");
}, ga = (e, t, n) => {
	let r = !0, i = [];
	for (let a = 0; a < t.length; a++) {
		let o = n.get(t[a].key);
		o && (o.parentNode === e && (r = !1), i.push(o));
	}
	if (r && i.length > 1) {
		let t = document.createDocumentFragment();
		for (let e = 0; e < i.length; e++) t.append(i[e]);
		e.append(t);
		return;
	}
	let a = null;
	for (let t = i.length - 1; t >= 0; t--) {
		let n = i[t];
		(n.parentNode !== e || n.nextSibling !== a) && e.insertBefore(n, a), a = n;
	}
}, _a = (e, t) => {
	let n = Hi.get(e.svg) ?? /* @__PURE__ */ new Map();
	Hi.set(e.svg, n), (e.svg.getAttribute("width") !== String(t.width) || e.svg.getAttribute("height") !== String(t.height)) && (Qi(e.svg, {
		viewBox: `0 0 ${t.width} ${t.height}`,
		width: t.width,
		height: t.height
	}), e.layer.style.setProperty("--_w", String(t.width)), e.layer.style.setProperty("--_h", String(t.height)));
	let r = /* @__PURE__ */ new Set(), i = !1;
	for (let a of t.marks) {
		r.add(a.key);
		let t = n.get(a.key);
		(t || a.opacity) && (t || (t = Zi(a), n.set(a.key, t), i = !0), Ui.get(t) !== a && (la(e.svg, t, a), Ui.set(t, a)));
	}
	for (let [e, t] of n) r.has(e) || (t.remove(), Wi.get(t)?.remove(), n.delete(e));
	if (i) {
		ga(e.layer, t.marks.filter((e) => e.kind === "text"), n), ga(e.svg, t.marks.filter((e) => e.kind !== "text" && !e.into), n);
		for (let r of new Set(t.marks.flatMap((e) => e.into ? [e.into] : []))) ga(Xi(e.svg, r), t.marks.filter((e) => e.into === r), n);
	}
}, va = null, ya = (e) => {
	if (va ??= document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }), !va) return [
		0,
		0,
		0,
		1
	];
	va.clearRect(0, 0, 1, 1), va.fillStyle = e, va.fillRect(0, 0, 1, 1);
	let [t, n, r, i] = va.getImageData(0, 0, 1, 1).data;
	return [
		t,
		n,
		r,
		i / 255
	];
}, ba = (e, t) => {
	let n = document.createElement("span");
	n.style.color = t, e.append(n);
	let r = ya(getComputedStyle(n).color);
	return n.remove(), r;
}, xa = ([e, t, n, r = 1], i) => [
	e,
	t,
	n
].map((e, t) => e * r + i[t] * (1 - r)), Sa = (e) => `rgb(${e.slice(0, 3).join(" ")})`, Ca = [
	"start",
	"end",
	"tip",
	"base"
], wa = (e, t, n) => {
	let r = n === "from" ? "to" : "from";
	return t.find((t) => t !== e && t.row === e.row && t.place === e.place && Math.abs(t.to - t.from) > .5 && Math.abs(t[r] - e[n]) < .5);
}, Ta = (e, t) => t.some((t) => t.series > e.series && t.row === e.row && t.place === e.place && Math.abs(t.from - e.to) < .5), Ea = (e, t) => t.some((t) => t !== e && t.row === e.row && t.place === e.place && Math.abs(t.to - e.from) < .5), Da = (e) => !!e && e.opacity > 0 && Math.abs(e.to - e.from) > .5, Oa = (e, t, n, r, i, [a, o, s, c]) => {
	let [l, u, d, f] = i ? [
		a,
		o,
		s,
		c
	] : [
		o,
		a,
		c,
		s
	];
	return {
		kind: "segment",
		key: e,
		class: "tablechart-border",
		style: "",
		ink: t,
		row: n,
		opacity: r,
		x1: l,
		y1: u,
		x2: d,
		y2: f
	};
}, ka = (e, t, n, r, i, a) => {
	let o = (e) => xa(n, r.fills?.[e] ?? [
		0,
		0,
		0
	]), [s, c] = [o(e.series), o(t?.series ?? e.series)], l = s.slice(0, 3).map((e, t) => (e + c[t]) / 2), u = Da(e) && Da(t) ? e.opacity : 0;
	return i.map((t, n) => Oa(`border|${e.series}|${e.row}|bridge${n}`, l, e.row, u, r.across, [
		a,
		t,
		e.to,
		t
	]));
}, Aa = (e, t) => e.flatMap((n) => {
	let r = t.outline !== void 0, i = r ? t.outline : t.inks[n.series], [a, o] = [wa(n, e, "from"), wa(n, e, "to")], s = Math.sign(n.to - n.from) || -1, c = t.width / 2, l = Da(n) ? n.opacity : 0, u = [n.place + t.width, n.place + n.thickness - t.width];
	if (!i) return [];
	let d = n.to - s * n.cut, [f, p] = [n.place + c, n.place + n.thickness - c], m = {
		start: [
			n.from,
			f,
			d,
			f
		],
		end: [
			n.from,
			p,
			d,
			p
		],
		tip: [
			d - s * c,
			u[0],
			d - s * c,
			u[1]
		],
		base: [
			n.from + s * c,
			u[0],
			n.from + s * c,
			u[1]
		]
	}, h = (t) => t === "base" && r ? n.floats && !Ea(n, e) ? n.opacity : 0 : t === "base" ? n.floats || Da(a) ? l : 0 : r ? t === "tip" && Ta(n, e) ? 0 : n.opacity : l, g = Ca.map((e) => Oa(`border|${n.series}|${n.row}|${e}`, i, n.row, h(e), t.across, m[e]));
	return r ? [...g, ...ka(n, o, i, t, [f, p], d)] : g;
}), X = {
	mainTRC: 2.4,
	get mainTRCencode() {
		return 1 / this.mainTRC;
	},
	sRco: .2126729,
	sGco: .7151522,
	sBco: .072175,
	normBG: .56,
	normTXT: .57,
	revTXT: .62,
	revBG: .65,
	blkThrs: .022,
	blkClmp: 1.414,
	scaleBoW: 1.14,
	scaleWoB: 1.14,
	loBoWoffset: .027,
	loWoBoffset: .027,
	deltaYmin: 5e-4,
	loClip: .1,
	mFactor: 1.9468554433171,
	get mFactInv() {
		return 1 / this.mFactor;
	},
	mOffsetIn: .0387393816571401,
	mExpAdj: .283343396420869,
	get mExp() {
		return this.mExpAdj / this.blkClmp;
	},
	mOffsetOut: .312865795870758
};
function ja(e, t, n = -1) {
	let r = [0, 1.1];
	if (isNaN(e) || isNaN(t) || Math.min(e, t) < r[0] || Math.max(e, t) > r[1]) return 0;
	let i = 0, a = 0, o = "BoW";
	return e = e > X.blkThrs ? e : e + (X.blkThrs - e) ** +X.blkClmp, t = t > X.blkThrs ? t : t + (X.blkThrs - t) ** +X.blkClmp, Math.abs(t - e) < X.deltaYmin ? 0 : (t > e ? (i = (t ** +X.normBG - e ** +X.normTXT) * X.scaleBoW, a = i < X.loClip ? 0 : i - X.loBoWoffset) : (o = "WoB", i = (t ** +X.revBG - e ** +X.revTXT) * X.scaleWoB, a = i > -X.loClip ? 0 : i + X.loWoBoffset), n < 0 ? a * 100 : n == 0 ? Math.round(Math.abs(a) * 100) + "<sub>" + o + "</sub>" : Number.isInteger(n) ? (a * 100).toFixed(n) : 0);
}
function Ma(e = [
	0,
	0,
	0
]) {
	function t(e) {
		return (e / 255) ** X.mainTRC;
	}
	return X.sRco * t(e[0]) + X.sGco * t(e[1]) + X.sBco * t(e[2]);
}
var Na = ([e, t, n]) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * r(e) + .7152 * r(t) + .0722 * r(n);
}, Pa = {
	measure: (e, t) => {
		let [n, r] = [Na(e), Na(t)].sort((e, t) => t - e);
		return (n + .05) / (r + .05);
	},
	part: 3,
	thin: 4.5,
	text: 4.5,
	large: 3,
	goal: 5,
	isLarge: (e, t) => e >= 24 || e >= 18.66 && t >= 700
}, Fa = {
	measure: (e, t) => ja(Ma(e), Ma(t)),
	part: 30,
	thin: 45,
	text: 60,
	large: 45,
	goal: 60,
	isLarge: (e, t) => e >= 36 || e >= 24 && t >= 700
}, Z = (e, t, n) => Math.abs(e.measure(t, n)), Ia = (e) => getComputedStyle(e).getPropertyValue("--tablechart-contrast-wcag").trim() === "3" ? Fa : Pa, La = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, Ra = (e) => {
	let t = e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055;
	return Math.round(Math.min(Math.max(t, 0), 1) * 255);
}, za = ([e, t, n]) => {
	let [r, i, a] = [
		e,
		t,
		n
	].map(La), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}, Ba = ([e, t, n]) => {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return [
		4.0767416621 * r - 3.3077115913 * i + .2309699292 * a,
		-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a,
		-.0041960863 * r - .7034186147 * i + 1.707614701 * a
	].map(Ra);
}, Va = (e) => {
	let t = e.map(za);
	return [
		0,
		1,
		2
	].map((e) => t.reduce((t, n) => t + n[e], 0) / t.length);
}, Ha = (e, t, n, r) => {
	let [, i, a] = Va(e), o = Ba([
		za(t)[0],
		i,
		a
	]);
	for (let t = 1; t <= 20; t++) {
		let i = t / 20;
		if (e.every((e) => Z(r, xa([...o, i], e), n) >= r.part)) return [...o, i];
	}
	return [...o, 1];
}, Ua = (e, t, n, r, i, a, o = 0) => {
	let s = Math.sign(t(r) - t(n)), [c, l] = [t(n), t(r) - s * Math.min(o, Math.abs(t(r) - t(n)) / 2)], [u, d] = [Math.min(c, l), Math.abs(l - c)];
	return e ? {
		x: u,
		y: i,
		width: d,
		height: a
	} : {
		x: i,
		y: u,
		width: a,
		height: d
	};
}, Wa = (e, t, n, r) => {
	let [i, a] = t ? [n, r] : [r, n], [o, s] = [i(e.x), a(e.y)];
	return {
		x: o,
		y: s,
		width: Math.max(0, i(e.x + e.width) - o),
		height: Math.max(0, a(e.y + e.height) - s)
	};
}, Ga = (e, t, n, r, i, a, o) => {
	let [s, c] = a ? [e.x, e.x + e.width] : [e.y, e.y + e.height], l = i >= r ? c : s, [u, d] = a ? [e.y, e.height] : [e.x, e.width];
	return {
		series: t,
		row: n,
		from: r,
		to: i,
		cut: Math.abs(i - l),
		place: u,
		thickness: d,
		opacity: o
	};
}, Ka = (e, t, n) => {
	let r = t.filter((e) => n[e]);
	if (!e?.method || !r.length) return null;
	let i = r.find((e) => n[e]?.length === 3);
	return i === void 0 ? Ha(t.map((t) => e.fills[t]), e.text, e.surface, e.method) : n[i];
}, qa = (e) => {
	let t = e.length, n = e.reduce((e, t) => e + t.x, 0) / t, r = e.reduce((e, t) => e + t.y, 0) / t, i = e.reduce((e, t) => e + (t.x - n) ** 2, 0), a = i ? e.reduce((e, t) => e + (t.x - n) * (t.y - r), 0) / i : 0, o = (e) => r + a * (e - n), s = t > 2 ? Math.sqrt(e.reduce((e, t) => e + (t.y - o(t.x)) ** 2, 0) / (t - 2)) : 0, c = i ? s / Math.sqrt(i) : 0;
	return {
		at: o,
		spread: s,
		tValue: c ? a / c : a ? Infinity : 0,
		count: t
	};
}, Ja = [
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
], Ya = (e) => Ja[e - 1] ?? (e < 30 ? 2.1 : 2), Xa = (e) => {
	let t = e.map((e) => e.y), n = Math.min(...t), r = Math.max(...t), i = n < 0 && r > 0, a = r - n || 1;
	return {
		mean: t.reduce((e, t) => e + t, 0) / t.length,
		share: (e, t) => e / (i ? a : Math.abs(t) || a) * 100
	};
}, Za = (e, t = 5, n = 25) => {
	if (e.length < 4) return null;
	let { mean: r, share: i } = Xa(e), a = (t) => e.filter((e) => Math.abs(i(e.y - t(e.x), t(e.x))) > n), o = (t) => t.length <= e.length / 5, s = qa(e), c = a(s.at);
	c.length && o(c) && (s = qa(e.filter((e) => !c.includes(e))), c = a(s.at)), o(c) || (s = qa(e), c = []);
	let l = s.at, u = e[0], d = e[e.length - 1], f = i(l(d.x) - l(u.x), r), p = Math.abs(s.tValue) >= Ya(s.count - 2), m = Math.abs(i(s.spread, r)) < t, h = Math.abs(f) < t ? "flat" : f > 0 ? "up" : "down", g = h === "flat" ? m ? "flat" : "unclear" : p ? h : "unclear";
	return {
		course: g,
		line: l,
		outside: g === "unclear" ? [] : c
	};
}, Qa = (e) => e.flatMap((e, t) => e === null ? [] : [t]), $a = (e, t, n = []) => {
	let r = Qa(e);
	if (!r.length) return [];
	let i = (t) => e[t] ?? 0, a = (e) => r.reduce((t, n) => e(n, t) ? n : t), o = {
		last: () => r.slice(-1),
		first: () => r.slice(0, 1),
		highest: () => [a((e, t) => i(e) > i(t))],
		lowest: () => [a((e, t) => i(e) < i(t))],
		outliers: () => Za(r.map((e) => ({
			x: e,
			y: i(e)
		})))?.outside.map((e) => e.x) ?? []
	}, s = [
		"last",
		"first",
		"highest",
		"lowest",
		"outliers"
	];
	return [...r.filter((e) => n[e]), ...s.filter((e) => t.includes(e)).flatMap((e) => o[e]())];
}, eo = (e) => new Map([...new Set(e)].map((e, t) => [e, t])), to = (e, t, n) => eo($a(e, t, n)), no = (e, t, n) => {
	let r = (t) => Math.abs(e[t] ?? 0), i = Qa(e).sort((e, t) => r(t) - r(e) || e - t);
	return eo([...$a(e, t ? [
		"highest",
		"lowest",
		"outliers"
	] : ["highest", "lowest"], n), ...i]);
}, ro = (e, t, n) => t.flatMap((t) => e.values[t].flatMap((r) => r === null ? [] : [H(U(r, e.formats[t]), n, "tablechart-value")])), io = (e, t, n) => Math.max(0, ...ro(e, t, n)), ao = (e, t, n, r) => ro(e, t, n).every((e) => e <= r - 4), oo = (e, t, n, r, i, a, o) => {
	let s = r ? -1 : 1;
	return e ? [t(n) + (6 + a / 2) * s, i] : [i, t(n) - (4 + o / 2) * s];
}, so = (e, t, n) => {
	let r = n.inks?.[e]?.[t], i = r && (e >= 12 || r !== n.plainInks?.[e]) ? ` --_ink: ${r};` : "";
	return {
		style: `${K(e)}${i}`,
		data: n.patterns?.[e] && n.halos ? {
			place: "inside",
			"on-pattern": ""
		} : { place: "inside" }
	};
}, co = (e, t, n, r, i) => {
	let a = {
		x: e,
		y: (t + n) / 2,
		anchor: [e, n]
	};
	if (Math.abs(n - t) < r * 1.6) return [a];
	let o = (4 + r / 2) * Math.sign(t - n), [s, c] = [{
		x: e,
		y: n + o,
		anchor: [e, n]
	}, {
		x: e,
		y: t - o,
		anchor: [e, t]
	}];
	return i === "start" ? [c, s] : i === "center" ? [
		a,
		s,
		c
	] : [s, c];
}, lo = (e, t, n, r, i = "center") => co(e, t, n, r, i).map((e) => ({
	...e,
	anchor: [e.x, e.y]
})), uo = .56, [fo, po] = [6, 8], mo = ({ across: e, foot: t, end: n, thickness: r, width: i, height: a, widest: o, align: s }) => {
	if (s === "center") return (t + n) / 2;
	let c = e ? i : a * uo, l = e ? fo : po, u = e ? (r - a) / 2 : (r - o) / 2, d = Math.max((Math.abs(n - t) - c) / 2, 0), f = Math.min(Math.max(u, l), d) + c / 2;
	return s === "start" ? t + Math.sign(n - t) * f : n - Math.sign(n - t) * f;
}, ho = (e, t, n, r) => {
	let [i, a] = [Math.min(n, r), Math.max(n, r)];
	if (!e || i > e.squeeze.lo || a < e.squeeze.hi) return [t(n), t(r)];
	let o = [t(i), t(e.squeeze.lo)], s = [t(e.squeeze.hi), t(a)];
	return Math.abs(o[1] - o[0]) > Math.abs(s[1] - s[0]) ? o : s;
}, go = (e, { series: t, row: n, value: r, from: i, to: a, at: o, box: s, middle: c, size: l }) => {
	let { within: u, widest: d, shows: f, important: p, data: m, ask: h, layer: g, across: _, fit: v, underLine: y } = e, b = U(r ?? 0, m.formats[t]), x = Un(m, n), S = H(b, g, x) * v, C = m.classes[n]?.length ? V(g, x) : e.height, w = Math.abs(o(a) - o(i)), T = e.inside && (h.stacked || w >= C * 1.6), [E, D] = [Math.round(S), Math.round(C)], O = u && !h.stacked && !T && r !== null && (_ ? w >= E * 1.5 && D <= l : w >= D * 1.6 && E <= l - 4), k = !h.stacked || (_ ? w >= E * 1.5 && D <= l : w >= D * 1.6 && E <= l - 4), A = r !== null && !h.off.has(t) && !h.empty && !h.waiting?.(t, n) && k && f.parts(n), j = T ? co(c, o(i), o(a), C, h.valueAlign) : h.stacked && y ? lo(c, o(i), o(a), C, h.valueAlign) : void 0, [M, ee] = ho(e.cut, o, i, a), te = mo({
		across: _,
		foot: M,
		end: ee,
		thickness: l,
		width: S,
		height: C * v,
		widest: d,
		align: h.stacked || m.waterfall ? h.valueAlign ?? "center" : h.valueAlign
	}), ne = _ ? [te, c] : [c, te], [re, N] = h.stacked || O ? ne : j ? [j[0].x, j[0].y] : oo(_, o, a, (r ?? 0) < 0, c, S, C * v), ie = h.stacked || O ? [re, N] : _ ? [o(a), c] : j?.[0].anchor ?? [c, o(a)], ae = j ? {
		places: j,
		rank: 2,
		...T && (!h.valueAlign || h.valueAlign === "end") ? { lineUp: "inside" } : {}
	} : {}, oe = h.stacked || T || O ? so(t, n, h) : {}, se = {
		...kr(`value|${t}|${n}`, n, re, N, b, +!!A),
		class: x,
		hang: !_,
		...oe,
		anchor: ie,
		source: {
			series: t,
			row: n
		},
		...ae,
		importance: j || O ? void 0 : p[t]?.get(n)
	}, ce = h.stacked || T || O ? {
		clip: [
			s.x,
			s.y,
			s.width,
			s.height
		],
		size: [S, C]
	} : {};
	return {
		...se,
		...ce,
		...v < 1 ? { fit: v } : {}
	};
}, _o = ({ shows: e, data: t, ask: n, layer: r, across: i, height: a }, { on: o, levels: s, at: c, middleOf: l }) => {
	let u = no(t.names.map((e, n) => o.reduce((e, r) => e + (t.values[r][n] ?? 0), 0)), !!n.ordered, t.pinned);
	return t.names.map((d, f) => {
		let p = Math.max(0, ...o.map((e) => s[e][f].to)), m = o.reduce((e, n) => Math.max(e, t.formats[n].decimals), 0), h = U(t.stack?.total(t, f, o) ?? o.reduce((e, n) => e + (t.values[n][f] ?? 0), 0), t.formats[o[0] ?? 0], m), g = l(f), _ = Un(t, f), v = t.classes[f]?.length ? V(r, _) : a, [y, b] = oo(i, c, p, p < 0, g, H(h, r, _), v), x = i ? [c(p), g] : [g, c(p)], S = o.some((e) => n.waiting?.(e, f));
		return {
			...kr(`total|${f}`, f, y, b, h, n.empty || S || !e.totals || !o.length ? 0 : 1),
			class: _,
			hang: !i,
			anchor: x,
			source: { row: f },
			importance: u.get(f)
		};
	});
}, vo = [
	"first",
	"last",
	"highest",
	"lowest",
	"outliers"
], yo = [
	"auto",
	"all",
	"parts",
	"total",
	"none"
], bo = {
	mode: "auto",
	keys: vo,
	stack: "auto"
}, xo = (e, t) => {
	let n = (e.getAttribute("data-chart-values") ?? t.values).trim().toLowerCase().split(/\s+/).filter(Boolean), r = [...yo, ...vo], i = n.filter((e) => !r.includes(e));
	i.length && console.warn(`[tablechart] data-chart-values knows no "${i[0]}". It takes ${r.join(", ")}.`, e);
	let a = vo.filter((e) => n.includes(e)), o = yo.find((e) => n.includes(e)) ?? "auto";
	return n.includes("all") ? {
		mode: "all",
		keys: a,
		stack: o
	} : n.includes("none") ? {
		mode: "set",
		keys: [],
		stack: o
	} : n.includes("auto") || !a.length ? {
		mode: "auto",
		keys: a.length ? a : vo,
		stack: o
	} : {
		mode: "set",
		keys: a,
		stack: o
	};
}, So = (e) => e.length > 1 && e.every((t) => Math.abs(t - e[0]) < 1e-9 * Math.max(1, Math.abs(e[0]))), Co = (e, t, n) => {
	if (n !== "auto") return {
		parts: () => n === "all" || n === "parts",
		totals: n === "all" || n === "total"
	};
	let r = (n) => e.stack?.total(e, n, t) ?? t.reduce((t, r) => t + (e.values[r][n] ?? 0), 0), i = !So(e.names.map((e, t) => r(t)));
	return {
		parts: (n) => !i || t.filter((t) => e.values[t][n]).length > 1,
		totals: i
	};
}, wo = [
	"circle",
	"square",
	"diamond"
], To = (e, t) => {
	let n = e[t]?.marker?.toLowerCase().split(/\s+/) ?? [];
	if (n.includes("none")) return {
		shape: "none",
		open: !1
	};
	let r = wo.find((e) => n.includes(e));
	return {
		shape: r ?? wo[Math.floor(t / 2) % wo.length],
		open: n.includes("open") || !n.includes("filled") && !r && t % 2 == 1
	};
}, Eo = 4, Do = (e) => {
	let t = [[]];
	return e.xs.forEach((n, r) => {
		e.gaps[r] ? t[t.length - 1].length && t.push([]) : t[t.length - 1].push(r);
	}), t.filter((e) => e.length > 0);
}, Oo = (e, t, n, r) => {
	let [i, a, o, s] = [
		e[r],
		t[r],
		e[r + 1],
		t[r + 1]
	], c = (o - i) / 3, [l, u] = [a + n[r] * c, s - n[r + 1] * c], d = Math.max(2, Math.ceil((o - i) / Eo));
	return Array.from({ length: d }, (e, t) => {
		let n = t / d, r = 1 - n;
		return [i + (o - i) * n, r * r * r * a + 3 * r * r * n * l + 3 * r * n * n * u + n * n * n * s];
	});
}, ko = (e, t) => Do(e).map((n) => {
	let [r, i] = [n.map((t) => e.xs[t]), n.map((t) => e.tops[t])];
	if (!t || n.length < 3) return {
		xs: r,
		tops: i,
		gaps: r.map(() => !1),
		series: e.series
	};
	let a = Gr(r, i), o = [...r.slice(1).flatMap((e, t) => Oo(r, i, a, t)), [r[r.length - 1], i[i.length - 1]]];
	return {
		xs: o.map(([e]) => e),
		tops: o.map(([, e]) => e),
		gaps: o.map(() => !1),
		series: e.series
	};
}), Ao = ({ xs: e, tops: t }, n) => {
	let r = Math.max(0, e.findIndex((e) => e >= n) - 1), [i, a, o, s] = [
		e[r],
		e[r + 1] ?? e[r],
		t[r],
		t[r + 1] ?? t[r]
	];
	return a === i ? o : o + (s - o) * (n - i) / (a - i);
}, jo = (e, t, n) => {
	let r = e.find(({ xs: e }) => t >= e[0] - .5 && t <= e[e.length - 1] + .5);
	if (!r) return {};
	let [i, a] = [r.xs[0], r.xs[r.xs.length - 1]], o = (e) => [e, Ao(r, e)];
	return {
		before: i < t - .5 ? o(Math.max(t - n, i)) : void 0,
		after: a > t + .5 ? o(Math.min(t + n, a)) : void 0
	};
}, Mo = (e, t) => {
	let n = (e) => e.flatMap((e) => [e, e]);
	return {
		...e,
		flat: !0,
		xs: e.xs.flatMap((e) => [e - t / 2, e + t / 2]),
		tops: n(e.tops),
		bottoms: e.bottoms && n(e.bottoms),
		gaps: n(e.gaps)
	};
}, No = (e) => {
	let t = [];
	return e.forEach((n, r) => {
		let i = t[r - 1];
		i && n !== null && e[r - 1] === n && (i[1] = r), t.push(i && n !== null && e[r - 1] === n ? i : [r, r]);
	}), t;
}, Po = 2 * Math.PI, Fo = [
	0,
	.2,
	-.2,
	.4,
	-.4,
	.6,
	-.6,
	.8,
	-.8
], Io = .7, Lo = ([e, t], [n, r]) => Math.atan2(t - r, n - e), Ro = ({ point: e, before: t, after: n }) => {
	let r = n ? Lo(e, n) : 0, i = t ? Lo(e, t) : Math.PI, a = i < 0 ? i + Po : i, o = a - r;
	return {
		above: [r, o],
		below: [a, Po - o]
	};
}, zo = (e) => {
	let t = Ro(e), [n, r] = e.point, [i, a] = [e.width / 2 + e.gap, e.height / 2 + e.gap];
	return e.sides.flatMap((e) => {
		let [o, s] = t[e];
		return [...Fo.map((e) => {
			let t = o + s / 2 + e * s / 2;
			return {
				x: n + Math.cos(t) * i,
				y: r - Math.sin(t) * a,
				aside: Math.abs(Math.cos(t)) > Io
			};
		}), {
			x: n,
			y: r + (e === "above" ? -a : a),
			straight: !0
		}];
	});
}, Bo = (e) => (e.css ?? kn).pointRadius, Vo = (e, t, n = !1) => {
	let r = -1;
	for (; r < e - 1 && !t(r + 1);) r++;
	if (r !== e - 1) return n ? (r + 1) / e : e > 1 ? Math.max(r, 0) / (e - 1) : 0;
}, Ho = (e, t, n) => ({
	kind: "run",
	key: `line|${e.series}`,
	class: "tablechart-series",
	row: 0,
	source: { series: e.series },
	xs: e.xs,
	tops: e.tops,
	bottoms: null,
	gaps: e.gaps,
	smooth: e.smooth,
	style: e.style,
	data: t && t !== "solid" ? { line: t } : void 0,
	stay: e.stay,
	reveal: e.reveal,
	opacity: n
}), Uo = (e, t, n, r, i) => ({
	kind: "point",
	key: `point|${e.series}|${t}`,
	source: {
		series: e.series,
		row: t
	},
	class: "tablechart-point",
	data: n.open ? { open: "" } : void 0,
	style: e.style,
	row: t,
	x: e.xs[t],
	y: e.tops[t],
	shape: n.shape === "none" ? "circle" : n.shape,
	open: n.open,
	size: r,
	opacity: n.shape === "none" ? 0 : i,
	stay: e.stay
}), Wo = (e, t) => {
	let [n, r, i] = [
		e[t - 1],
		e[t],
		e[t + 1]
	];
	return r === null || n === null || i === null || n === void 0 || i === void 0 ? !1 : r > n && r > i || r < n && r < i;
}, Go = (e, t, n) => {
	let [r, i] = [e.xs[t], e.tops[t]], a = jo(n.drawn, r, n.width / 2 + n.gap), o = zo({
		...n,
		...a,
		point: [r, i]
	}).filter((e) => e.y + n.height / 2 <= n.lowest), [s, c] = [o[0]?.y ?? i, o.length > 1 ? {
		places: o,
		rank: n.turn ? .5 : 1
	} : {}];
	return {
		...kr(`value|${e.series}|${t}`, t, r, s, n.text, n.opacity),
		stay: e.stay,
		anchor: [r, i],
		source: {
			series: e.series,
			row: t
		},
		...c
	};
}, Ko = (e) => e * 1.6 + 6, qo = (e, t, n, r) => {
	let i = {
		halos: [],
		lines: [],
		texts: [],
		paths: []
	}, a = [...t.lines ?? []];
	if (!a.length) return i;
	let o = Bo(t), s = 7 + o - 3, c = Fe(e, {
		...t,
		empty: !1,
		stacked: !1,
		lines: void 0,
		waiting: void 0
	}, n.floor), l = t.lineHalos ?? {
		line: !0,
		point: !0
	};
	for (let u of a) {
		let d = t.off.has(u), f = e.values[u], p = t.pick ?? bo, m = to(f, p.keys, e.pinned), h = c[u].map(({ to: e }) => n.atOf(u)(e)), g = t.empty ? 0 : Vo(f.length, (e) => !!t.waiting?.(u, e), t.flat), _ = {
			series: u,
			xs: n.xs,
			tops: h,
			gaps: f.map((e) => e === null),
			smooth: t.smooth,
			style: K(u),
			stay: d,
			reveal: g
		}, v = n.xs.length > 1 ? n.xs[1] - n.xs[0] : n.xs[0] * 2, y = Ho(_, e.series[u].line, +!d), b = t.flat ? Mo(y, v) : y, x = t.flat ? No(f) : null, S = x ? x.map(([e, t]) => (n.xs[e] + n.xs[t]) / 2) : n.xs, C = ko(t.flat ? {
			...b,
			series: u
		} : _, t.smooth && !t.flat);
		!d && !t.empty && i.paths.push(...C), i.halos.push({
			...b,
			key: `halo|${u}`,
			class: "tablechart-halo",
			data: { kind: "line" },
			style: _.style,
			opacity: d || !l.line ? 0 : 1
		}), i.lines.push(b);
		let w = To(a.map((t) => e.series[t]), a.indexOf(u));
		f.forEach((a, c) => {
			let h = a !== null && !d && !t.empty && !t.waiting?.(u, c), g = Uo(_, c, w, o, h && !t.flat && (p.mode !== "set" || m.has(c)) ? 1 : 0);
			i.halos.push({
				...g,
				key: `point-halo|${u}|${c}`,
				class: "tablechart-halo",
				data: { kind: "point" },
				opacity: l.point ? g.opacity : 0
			}), i.lines.push(g);
			let v = (a ?? 0) < 0 ? ["below", "above"] : ["above", "below"], y = U(a ?? 0, e.formats[u]), b = Wo(f, c), T = {
				text: y,
				sides: v,
				gap: s,
				width: H(y, r, Un(e, c)),
				height: e.classes[c]?.length ? Wn(e, c, r) : n.numberHeight,
				opacity: h && (p.mode !== "set" || m.has(c)) && (!x || x[c][0] === c) ? 1 : 0,
				turn: b,
				drawn: C,
				lowest: n.bottom
			};
			i.texts.push({
				...Go({
					..._,
					xs: S
				}, c, T),
				...x ? { until: x[c][1] } : {},
				rank: b ? .5 : 1,
				importance: p.mode === "all" ? void 0 : m.get(c) ?? null
			});
		});
	}
	return i;
}, Jo = (e, t, [n, r], i) => {
	let [a, o, s, c] = [
		e - n / 2,
		t - r / 2,
		e + n / 2,
		t + r / 2
	];
	return {
		holder: i.find((e) => a >= e.x && s <= e.x + e.width && o >= e.y && c <= e.y + e.height),
		reaches: i.some((e) => a < e.x + e.width && s > e.x && o < e.y + e.height && c > e.y)
	};
}, Yo = (e, t, n, r, i) => e.map((e) => {
	if (!e.opacity) return e;
	let { holder: a, reaches: o } = Jo(e.x, e.y, i(e), t), s = a && n?.[a.series]?.[a.row];
	return s ? {
		...e,
		over: 1,
		overInk: s,
		data: { place: "over" }
	} : o && r ? {
		...e,
		halo: 1
	} : e;
}), Xo = (e, t, n, r) => e.map((e) => {
	if (!e.places || !e.anchor) return e;
	let [i] = r(e), [, a] = e.anchor, o = i <= n ? [...e.places.filter((e) => e.straight), ...e.places.filter((e) => !e.straight)] : e.places, s = o[0].y < a, c = o.filter((n, i) => {
		if (!i || n.y < a === s) return !0;
		let { holder: o, reaches: c } = Jo(n.x, n.y, r(e), t);
		return !!o || !c;
	});
	return {
		...e,
		places: c
	};
}), Zo = 5, Qo = 1, $o = 2, es = ({ x: e, y: t, size: n }, r) => {
	let i = Math.max(n * 2 + 2 - 2 * r, 0);
	return [
		e - n - 1,
		t - i / 2,
		n * 2 + 2,
		i
	];
}, ts = /* @__PURE__ */ new WeakMap(), ns = (e, t) => {
	let n = ts.get(e) ?? /* @__PURE__ */ new Map();
	if (ts.set(e, n), n.has(t)) return n.get(t);
	let r = e.xs.slice(1).flatMap((n, r) => {
		let [i, a, o] = [
			e.xs[r],
			e.tops[r],
			e.tops[r + 1]
		];
		if (e.gaps[r] || e.gaps[r + 1]) return [];
		let s = Math.max(1, Math.ceil(Math.hypot(n - i, o - a) / $o));
		return Array.from({ length: s + 1 }, (e, r) => [
			i + (n - i) * r / s,
			a + (o - a) * r / s - t,
			0,
			2 * t
		]);
	});
	return n.set(t, r), r;
}, rs = (e, t, n) => t.some((t) => ns(t, t.series !== void 0 && t.series === n ? Qo : Zo).some((t) => hr(t, e))), is = (e, t) => t.reduce((t, n) => {
	let r = ns(n, Qo).map((t) => hr(t, e));
	return t + r.filter((e, t) => e && !r[t - 1]).length;
}, 0), as = (e, t, n, r, i = 0) => e.marks.flatMap((e) => e.opacity ? e.kind === "point" ? [es(e, i)] : e.kind === "text" && t && pr(e) && !e.places || e.kind === "text" && e.class.startsWith("tablechart-end-name") ? [br(e.x, e.y, n(e), r)] : e.kind === "box" && !t && e.width > 0 && e.height > 0 ? [[
	e.x,
	e.y,
	e.width,
	e.height
]] : [] : []), os = .7, ss = [
	-Infinity,
	0,
	0,
	0
], cs = (e) => pr(e) && !e.places, ls = .25, us = (e) => e.rank ?? +!!e.places, ds = (e) => e.places ?? [{
	x: e.x,
	y: e.y
}], fs = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let e of t?.marks ?? []) e.kind === "text" && e.places && e.anchor && e.opacity > 0 && n.set(e.key, [e.x - e.anchor[0], e.y - e.anchor[1]]);
	return e.map((e) => {
		let t = n.get(e.key);
		if (!t || !e.places || !e.anchor || e.lineUp) return e;
		let r = {
			x: e.anchor[0] + t[0],
			y: e.anchor[1] + t[1]
		}, i = e.places.findIndex((e) => Math.abs(e.x - r.x) < .5 && Math.abs(e.y - r.y) < .5), a = Math.min(us(e), us(e) > 1 ? us(e) : ls);
		return i === 0 ? {
			...e,
			rank: a
		} : {
			...e,
			rank: a,
			places: [i > 0 ? e.places[i] : r, ...e.places.filter((e, t) => t !== i)]
		};
	});
}, ps = .25, ms = (e, t, n) => {
	if (e.places) return e;
	let r = (t + (e.importance === void 0 ? 0 : 2)) / 2, i = Math.min(Math.max(e.x, r), n - r);
	return Math.abs(i - e.x) > t * ps ? e : {
		...e,
		x: i
	};
}, hs = (e) => e.key.startsWith("total|") ? "total" : e.key.split("|")[1], gs = (e, t) => us(e) === us(t) ? e.places ? e.row - t.row || (e.anchor?.[1] ?? e.y) - (t.anchor?.[1] ?? t.y) : 0 : us(e) - us(t), _s = 120, vs = .25, ys = (e, { foot: t, width: n, line: r }) => {
	let i = e.places?.find((e) => e.straight);
	if (!i || !e.anchor) return [];
	let [a, o] = e.anchor, s = Math.abs(i.y - o) - r / 2 + n / 2, c = Math.min(o, t - r * os / 2);
	return [{
		x: a + s,
		y: c
	}, {
		x: a - s,
		y: c
	}];
}, bs = (e, t) => {
	let n = e.importance ?? 0, r = (e.places ? .3 : 0) + n / 1e3, i = t.width / 2 + 4, a = e.places?.map((e) => ({
		...e,
		x: Math.min(Math.max(e.x, t.left + i), t.right - i)
	}));
	return !a || n >= 1e3 ? {
		...e,
		rank: r,
		places: a
	} : {
		...e,
		rank: r,
		places: [
			...a,
			...ys(e, t),
			...a.filter((e) => e.straight).map((e) => ({
				...e,
				overLine: !0
			}))
		]
	};
}, xs = .5, Ss = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(hs(n), [...t.get(hs(n)) ?? [], n]);
	return t;
}, Cs = (e, t) => {
	let n = e.some((e) => e.places);
	return Cr(e.map((e) => t(e, ds(e)[0])), n ? xs : 0, n ? 4 : 2);
}, ws = (e) => e.some((e) => e.importance !== void 0), Ts = (e, t, n) => {
	if (!ws(e)) return e.filter((e, t) => t % n);
	if (!t) return [];
	let r = e.filter(({ importance: e }) => typeof e == "number").sort((e, t) => (e.importance ?? 0) - (t.importance ?? 0)), i = new Set(r.slice(0, _s));
	return e.filter((e) => !i.has(e));
}, Es = (e, t) => {
	let n = e.marks.filter((e) => e.kind === "text" && e.class.split(" ").includes("tablechart-value") && e.opacity > 0 && !cs(e));
	if (!n.length) return e;
	let r = fs(n, t.whole).map((n) => ms(n, t.widthOf(n), e.width)), i = new Map(n.map((e, t) => [e, r[t]])), a = (e, n) => br(n.x, n.y, t.widthOf(e), t.line), o = Ss(r), s = new Map([...o].map(([e, t]) => [e, Cs(t, a)])), c = e.plot ?? {
		left: 0,
		right: e.width,
		bottom: e.height
	}, l = ([e, , t]) => e >= c.left + 4 && e + t <= c.right - 4, u = as(e, !!t.overColumns, t.widthOf, t.line, t.line * .30000000000000004 / 2), d = [
		0,
		0,
		e.width,
		e.height
	], f = (e, n) => br(n.x, n.y, t.widthOf(e), t.line * os), p = e.marks.flatMap((e) => e.kind === "run" && e.opacity > 0 && e.source?.series !== void 0 ? e.xs.flatMap((t, n) => e.gaps[n] ? [] : [[
		String(e.source?.series),
		t,
		e.tops[n]
	]]) : []), m = (e, t) => {
		let [n, r] = t.anchor ?? e.anchor ?? [t.x, t.y], i = hs(e);
		return p.some(([e, a, o]) => e !== i && Math.abs(a - n) < .5 && (o - r) * (t.y - r) > 0 && Math.abs(o - r) < Math.abs(t.y - r));
	}, h = (e, n) => {
		if (!e.places) return br(n.x, n.y, t.widthOf(e) + (e.importance === void 0 ? 0 : 2), t.line);
		let r = t.lines ?? [], i = f(e, n);
		return (n.overLine ? is(i, r) > 1 : rs(i, r, Number(hs(e)))) || m(e, n) || !l(a(e, n)) ? ss : n.aside ? br(n.x, n.y, t.widthOf(e) + t.line, t.line * os) : br(n.x, n.y, t.widthOf(e) + 4, t.line);
	}, g = (e) => {
		let t = (t) => {
			let n = e.map((e) => {
				let n = ds(e);
				return e.lineUp && t.has(e.lineUp) && n.length > 1 ? [
					n[1],
					n[0],
					...n.slice(2)
				] : n;
			});
			return _r(e.map((e, t) => n[t].map((t) => h(e, t))), u, d).map((e, t) => e === null ? null : n[t][e]);
		}, n = t(/* @__PURE__ */ new Set()), r = new Set(e.flatMap((e, t) => e.lineUp && n[t] !== ds(e)[0] ? [e.lineUp] : [])), i = r.size ? t(r) : n;
		return new Map(e.map((e, t) => [e, i[t]]));
	}, _ = (e) => [...e.values()].filter(Boolean).length, v = (e) => {
		let t = g(e), n = new Set(e.filter((e) => e.places && !t.get(e)));
		if (!n.size) return t;
		let r = g([...e].sort((e, t) => us(e) - us(t) || Number(!n.has(e)) - Number(!n.has(t))));
		return _(r) > _(t) ? r : t;
	}, y = (e) => {
		let n = new Set([...o].flatMap(([t, n]) => Ts(n, e.has(t), s.get(t) ?? 1))), i = new Map([...v(r.filter((e) => !n.has(e)).map((n) => e.has(hs(n)) && ws(o.get(hs(n)) ?? []) ? bs(n, {
			left: c.left,
			right: c.right,
			foot: c.bottom,
			width: t.widthOf(n),
			line: t.line
		}) : n).sort(gs))].map(([e, t]) => [e.key, t]));
		return new Map(r.map((e) => [e.key, i.get(e.key) ?? null]));
	}, b = new Set([...o].flatMap(([e, n]) => (s.get(e) ?? 1) > 1 || t.inOrder && ws(n) ? [e] : [])), x = y(b), S = b, C = [...o].flatMap(([e, n]) => {
		let r = n.filter((e) => !x.get(e.key)).length;
		return Math.max(...n.map(t.widthOf)) > (c.right - c.left) / n.length && !b.has(e) && n.some((e) => e.importance === null) && r > n.length * vs ? [e] : [];
	});
	return C.length && (S = /* @__PURE__ */ new Set([...b, ...C]), x = y(S)), {
		...e,
		marks: e.marks.map((e) => {
			let t = i.get(e);
			if (!t) return e;
			let n = x.get(t.key), r = S.has(hs(t)) && t.importance !== void 0 ? { keyed: !0 } : {}, a = n?.overLine ? { halo: 1 } : {};
			return n ? {
				...t,
				...r,
				...a,
				x: n.x,
				y: n.y,
				anchor: n.anchor ?? t.anchor
			} : xr({
				...t,
				...r
			});
		})
	};
}, Ds = 4, Os = (e, t, n, r, i, a, o) => ({
	kind: "segment",
	key: e,
	class: t,
	style: "",
	row: 0,
	opacity: o,
	frame: !0,
	x1: n,
	y1: r,
	x2: i,
	y2: a
}), ks = (e, t, n, r, i, a, o, s, c, l = !0) => {
	s.push(Os(`axis${t}`, "tablechart-axis", n, Math.max(r, e.at(e.low)), n, e.at(e.high), a));
	for (let r of e.ticks.filter(e.numbered)) {
		let u = e.at(r), d = e.tickText(r);
		s.push({
			...Os(`mark${t}|${r}`, "tablechart-axis", n, u, n + Ds * i, u, a),
			tick: t,
			level: l ? r : void 0
		});
		let f = n + (8 + H(d, o, "tablechart-tick") / 2) * i;
		c.push({
			kind: "text",
			key: `tick${t}|${r}`,
			class: "tablechart-tick",
			style: "",
			row: 0,
			opacity: a,
			frame: !0,
			x: f,
			y: u,
			text: d
		});
	}
}, As = (e, t, n) => {
	if (!e.second) return [];
	let [r, i] = e.second.titles, a = 2 + V(n, "tablechart-axis-title") / 2, o = (e, n, r) => ({
		kind: "text",
		key: e,
		class: "tablechart-axis-title",
		style: "",
		row: 0,
		opacity: t,
		frame: !0,
		x: r,
		y: a,
		text: n
	}), s = (e) => H(e, n, "tablechart-axis-title") / 2;
	return [o("title|left", r, s(r)), o("title|right", i, e.width - s(i))];
}, js = (e, t) => !t && e.bottom > e.start && e.low >= 0 ? e.bottom : e.at(Math.min(Math.max(0, e.low), e.high)), Ms = (e, t, n, r) => {
	let { at: i, left: a, right: o, top: s, bottom: c, ticks: l } = e, u = js(e, r), d = (e, t, n) => r ? Os(e, t, n, s, n, c, 1) : Os(e, t, a, n, o, n, 1), f = t.grid ? e.grid.map((e) => ({
		...d(`grid|${e}`, "tablechart-grid", i(e)),
		span: !0,
		level: e
	})) : [], p = [d("rule", "tablechart-rule", u)], m = [];
	if (!e.axis) return {
		under: f,
		over: p,
		texts: m
	};
	if (!r) {
		let t = e.axis === "right";
		return ks(e, t ? "|right" : "", t ? o : a, u, t ? 1 : -1, 1, n, p, m), e.second && ks(e.second, "|right", o, u, 1, 1, n, p, m, !1), {
			under: f,
			over: p,
			texts: [...m, ...As(e, 1, n)]
		};
	}
	p.push(Os("axis", "tablechart-axis", i(e.low), c, i(e.high), c, 1));
	for (let t of l) {
		let n = i(t), r = e.tickText(t);
		p.push({
			...Os(`mark|${t}`, "tablechart-axis", n, c, n, c + Ds, 1),
			tick: "",
			level: t
		}), m.push({
			kind: "text",
			key: `tick|${t}`,
			class: "tablechart-tick",
			style: "",
			row: 0,
			opacity: 1,
			frame: !0,
			x: n,
			y: c + 8 + e.line * .4,
			text: r
		});
	}
	return {
		under: f,
		over: p,
		texts: m
	};
}, Ns = 10, Ps = (e, t, n) => {
	let r = js(e, n.across), i = n.across ? r - n.foot : n.foot - r, a = i >= 0 && i < Ns, o = a ? r : n.foot, s = t.map((e) => {
		let t = n.places[e.row], [r, i, a, s] = n.across ? [
			o,
			t,
			n.edge,
			t
		] : [
			t,
			o,
			t,
			n.edge
		];
		return {
			...Os(`row-mark|${e.row}`, "tablechart-row-mark", r, i, a, s, e.opacity),
			row: e.row
		};
	});
	return a ? s : [n.across ? Os("foot", "tablechart-rule", o, e.top, o, e.bottom, n.opacity) : Os("foot", "tablechart-rule", e.left, o, e.right, o, n.opacity), ...s];
}, Fs = (e, t, n, r, { across: i, band: a, gutter: o, beside: s }) => {
	let c = i && s ? Fr(t, n, a, s, r) : Nr(t, n, a, e.height, e.line, r, e.left, e.nameRow), l = ht(t.names.length, n.hidden), u = t.names.map((t, n) => (i ? e.top : e.left) + (l.at(n) + (l.isOn(n) ? .5 : 0)) * a), d = e.height - (e.nameRow ?? V(r, "tablechart-name")), f = i ? s?.gap ?? 8 : n.css?.nameGap ?? 7, p = n.css?.tickLength ?? (i ? f / 2 : f), [m, h] = i ? [o, o - p] : [d - f, d - f + p], g = n.ticks === !1 || t.stack ? [] : Ps(e, c, {
		places: u,
		foot: m,
		edge: h,
		across: i,
		opacity: 1
	});
	return {
		axes: Ms(e, n, r, i),
		names: c,
		rowMarks: g
	};
}, Is = (e, t, n) => {
	let r = {
		left: e.left,
		top: e.top,
		right: e.right,
		bottom: e.bottom
	};
	return {
		...Es({
			width: e.width,
			height: e.height,
			marks: t,
			plot: r
		}, n),
		needs: e.needs,
		value: {
			atOf: e.atOf,
			across: e.across,
			low: e.low,
			cut: e.cut
		}
	};
}, Ls = .7, Rs = (e, t, n, r) => {
	let i = Vr(e, t, zr(e.names.length, e.series.length, t.width)), a = r ? Pr(i, t.width, n, t.css) : null, o = a?.gutter ?? 0, s = V(n, "tablechart-value"), c = { headroom: t.lines?.size ? Ko(s) : s + 4 }, l = r ? fr(i, t, n, o, a ? Ir(i, a, n) : 0) : lr(i, {
		...t,
		...c
	}, n), u = ht(i.names.length, t.hidden), d = (r ? l.bottom - l.top : l.right - l.left) / u.count, f = Math.min(Math.max(0, l.low), l.high), p = Fe(i, t, f), m = i.series.flatMap((e, n) => t.off.has(n) || t.lines?.has(n) ? [] : [n]), h = t.css ?? kn, g = z(d, i.grouped ? 1 : m.length, t.stacked, h.barMax, t.barFill), _ = g.size, v = t.stacked ? h.stackGap : 0, y = (t.borders?.inks ?? []).map((e, n) => t.patterns?.[n] ? null : e), b = (e) => e, [x, S] = t.snap ? r ? [t.snap.x, t.snap.y] : [t.snap.y, t.snap.x] : [b, b], C = qo(i, t, {
		xs: i.names.map((e, t) => l.left + (t + .5) * d),
		atOf: l.atOf,
		floor: f,
		bottom: l.bottom,
		numberHeight: s
	}, n), w = !!t.lines?.size && !r, T = w && !t.stacked && t.labels !== "outside" && ao(i, m, n, _), E = t.pick ?? bo, D = t.stacked ? Co(i, m, E.stack) : {
		parts: () => E.stack !== "none",
		totals: !1
	}, O = i.grouped ? i.names.map((e, t) => i.values.find((e) => e[t] !== null)?.[t] ?? null) : null, k = i.values.map((e) => E.mode === "all" ? null : no(O ?? e, !!t.ordered, i.pinned)), A = t.labels === "inside" || !!i.waterfall && t.labels !== "outside", j = (e) => ({
		within: A,
		widest: A ? io(i, m, n) * e : 0,
		shows: D,
		important: k,
		data: i,
		ask: t,
		layer: n,
		across: r,
		height: s,
		fit: e,
		inside: T,
		underLine: w,
		cut: l.cut
	}), M = (e, n) => {
		let a = (r ? l.top : l.left) + u.at(n) * d;
		if (i.grouped) return a + (u.isOn(n) ? g.at(0) : 0);
		if (!m.length) return a + d / 2;
		if (t.stacked) return a + g.at(0);
		let o = m.filter((t) => t < e).length;
		return a + g.at(o) - (t.off.has(e) ? (g.at(1) - g.at(0) - _) / 2 : 0);
	}, ee = (e, n) => p.some((r, i) => i !== e && !t.off.has(i) && r[n].to !== r[n].from && r[n].from === p[e][n].to), te = h.barRadius, ne = (e, n) => {
		if (!t.stacked) return !0;
		let { from: r, to: i } = p[e][n], a = Math.sign(i - r);
		return !!a && !m.some((t) => t > e && Math.sign(p[t][n].to - p[t][n].from) === a);
	}, re = [], N = [], ie = [];
	i.values.forEach((e, n) => e.forEach((e, a) => {
		if (t.lines?.has(n) || i.grouped && e === null) return;
		let { from: o, to: s } = p[n][a], c = l.atOf(n), u = M(n, a), d = t.off.has(n) && (!t.stacked || !m.length), h = d ? 0 : _, g = v && ee(n, a) ? v : 0, b = t.patterns?.[n], C = te && !t.stacked && y[n] ? ` --_stroke: ${ta(y[n])};` : "", w = b && n >= 12 ? ` --_pattern: url(#${b});` : "", T = `${K(n)}${w}${C}`, E = Wa(Ua(r, c, o, s, u, h, g), r, x, S), D = r ? c(s) >= c(o) : c(s) <= c(o), O = r ? D ? "left" : "right" : D ? "bottom" : "top", k = te ? {
			radius: ne(n, a) ? te : 0,
			base: O
		} : {};
		re.push({
			kind: "box",
			key: `bar|${n}|${a}`,
			class: "tablechart-bar",
			style: T,
			row: a,
			source: {
				series: n,
				row: a
			},
			opacity: +!d,
			...E,
			...k
		});
		let A = t.empty || Ie(t, i.series.length, a);
		N.push({
			...Ga(E, n, a, x(c(o)), x(c(s)), r, A || d ? 0 : 1),
			floats: (i.waterfall || !!i.stack) && o !== f
		}), ie.push({
			series: n,
			row: a,
			value: e,
			from: o,
			to: s,
			at: c,
			box: E,
			middle: u + h / 2,
			size: h
		});
	}));
	let ae = (e) => H(e.text, n, e.class) * (e.fit ?? 1), oe = t.waiting || t.empty ? Fe(i, {
		...t,
		waiting: void 0,
		empty: !1
	}, f) : p, se = (e) => {
		let n = {
			...j(e),
			ask: {
				...t,
				waiting: void 0,
				empty: !1
			}
		};
		return ie.map((e) => go(n, {
			...e,
			from: oe[e.series][e.row].from,
			to: oe[e.series][e.row].to
		})).flatMap((t) => t.opacity && !pr(t) ? [br(t.x, t.y, ae(t) + 2, s * e)] : []);
	}, ce = ie.flatMap(({ series: e, row: t, at: n, size: i, middle: a }) => {
		let [o, s] = [n(oe[e][t].from), n(oe[e][t].to)], [c, l] = [Math.min(o, s), Math.abs(s - o)];
		return !i || !l ? [] : [r ? [
			c,
			a - i / 2,
			l,
			i
		] : [
			a - i / 2,
			c,
			i,
			l
		]];
	}), P = !t.stacked && m.length > 1 && !w ? yr(se, ce, [
		0,
		0,
		l.width,
		l.height
	]) : 1, le = P ?? 1, ue = j(le), F = ie.map((e) => go(ue, e));
	t.stacked && F.push(..._o(ue, {
		on: m,
		levels: p,
		at: l.at,
		middleOf: (e) => M(0, e) + (m.length ? _ / 2 : 0)
	}));
	let { axes: I, names: de, rowMarks: fe } = Fs(l, i, t, n, {
		across: r,
		band: d,
		gutter: o,
		beside: a ?? void 0
	}), pe = m.length ? m : i.series.flatMap((e, n) => t.lines?.has(n) ? [] : [n]), me = t.stacked ? {
		outline: Ka(t.borders, pe, y),
		fills: t.borders?.fills
	} : {}, he = Aa(te && !t.stacked ? [] : N, {
		across: r,
		inks: y,
		width: t.borders?.width ?? 1,
		...me
	}), ge = y.some(Boolean) && t.borders?.rule ? t.borders.rule : "", _e = ge ? I.over.map((e) => e.key === "rule" ? {
		...e,
		style: `${e.style} ${ge}`.trim()
	} : e) : I.over, ve = re.flatMap((e) => e.opacity > 0 && e.height > 0 ? [{
		...e,
		series: e.source?.series ?? 0,
		row: e.row
	}] : []), ye = w ? Xo(C.texts, ve, z(d, i.series.length - (t.lines?.size ?? 0), t.stacked, h.barMax, t.barFill).size, (e) => [H(e.text, n, e.class), s]) : C.texts, be = Is(l, [
		...I.under,
		...fe,
		...re,
		...he,
		..._e,
		...C.halos,
		...C.lines,
		...F,
		...ye,
		...I.texts,
		...de
	], {
		widthOf: ae,
		line: s * le,
		inOrder: P === null,
		overColumns: w,
		lines: C.paths,
		whole: t.whole
	});
	if (!w) return be;
	let xe = new Set(C.texts.map((e) => e.key)), Se = new Map(Yo(be.marks.filter((e) => xe.has(e.key)), ve, t.overInks, t.halos ?? !0, (e) => [H(e.text, n, e.class), s * Ls]).map((e) => [e.key, e]));
	return {
		...be,
		marks: be.marks.map((e) => Se.get(e.key) ?? e)
	};
}, zs = 4, Bs = (e, t, n, r, i = !1) => {
	let a = e.xs.length - 1, [o, s] = [e.tops[t][n], e.bottoms[t][n]], c = (o + s) / 2, l = r / 2 + zs, u = e.xs[n] + (a > 0 && n === 0 ? l : a > 0 && n === a ? -l : 0), d = t !== e.on[0] && (e.values[t][n] ?? 0) < 0;
	return {
		x: u,
		y: c,
		room: (i || r <= e.band - 4) && !d && Math.abs(s - o) >= e.height * 1.2
	};
}, Vs = (e) => e === "above" ? "below" : "above", Hs = ({ values: e }, t, n) => {
	let [r, i, a] = [
		e[t - 1] ?? null,
		e[t] ?? 0,
		e[t + 1] ?? null
	], o = i < 0 ? "below" : "above";
	return n || r === null || a === null ? o : (o === "above" ? r > i && a > i : r < i && a < i) ? Vs(o) : o;
}, Us = (e, t, n) => {
	let [r, i] = [e.lines[t], e.lines[1 - t]];
	return i.values[n] === null ? Hs(r, n, e.area) : r.ys[n] < i.ys[n] || r.ys[n] === i.ys[n] && t === 0 ? "above" : "below";
}, Ws = (e) => e.lines.map((t, n) => t.values.map((r, i) => {
	if (r === null) return [];
	let a = e.lines.length > 2 ? r < 0 ? "below" : "above" : e.lines.length === 2 ? Us(e, n, i) : Hs(t, i, e.area);
	return [a, Vs(a)];
})), Gs = (e, t) => {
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
}, Ks = (e) => {
	for (let t = e.length - 1; t >= 0; t--) if (e[t] !== null) return t;
	return -1;
}, qs = (e, t, n) => {
	let r = e.series.flatMap((t, n) => Ks(e.values[n]) < 0 ? [] : [n]), i = n.numbers ? n.numbers : t.stacked ? 10 : Math.max(10, ...r.filter((e) => !t.off.has(e)).map((e) => n.numberWidth(e) / 2 + 6));
	return Gs(r.map((r) => {
		let i = Ks(e.values[r]), a = n.tops(r)[i];
		return {
			series: r,
			row: i,
			y: t.stacked ? (a + n.bottoms(r)[i]) / 2 : a
		};
	}), n.nameHeight).map(({ series: r, row: a, y: o }) => {
		let s = t.nameInks?.[r] ? ` --_ink: ${t.nameInks[r]};` : "", c = t.off.has(r) || t.empty || t.waiting?.(r, a) ? 0 : 1, l = n.xs[a] + i + n.nameWidth(r) / 2, u = t.off.has(r) && !t.stacked;
		return {
			...kr(`name|end|${r}`, a, l, o, e.series[r].name, c, `${K(r)}${s}`),
			class: "tablechart-end-name",
			stay: u,
			source: { series: r },
			...Or(e, r)
		};
	});
}, Js = 4, Ys = 10, Xs = 6, Zs = 3, Qs = (e, t, n) => {
	let r = [n, ...e.filter((e, n) => !t[n])], [i, a] = [Math.min(...r), Math.max(...r)];
	return a > i ? (n - i) / (a - i) : 1;
}, $s = (e) => {
	let t = e.marks.filter((e) => e.kind === "text" && e.key.startsWith("value|")), n = new Set(t.flatMap((e) => e.keyed ? [e.source?.series] : [])), r = new Set(t.flatMap((e) => e.opacity > 0 ? [e.key.replace("value|", "point|")] : [])), i = (e) => e.kind === "point" && e.opacity > 0 && n.has(e.source?.series) && !r.has(e.key);
	return {
		...e,
		marks: e.marks.map((e) => i(e) ? {
			...e,
			opacity: 0
		} : e)
	};
}, ec = (e, t, n, r) => {
	let i = Wr(e, t, Ur(e.names.length, t.width)), a = Bo(t), o = V(n, "tablechart-value"), s = 7 + a - 3, c = (e) => H(i.series[e].name, n, "tablechart-end-name"), l = t.endNames ? i.series.reduce((e, t, n) => Math.max(e, c(n)), 0) + 12 : 0, u = t.pick ?? bo, d = u.mode === "set" && !u.keys.length && !i.pinned?.includes(!0), f = t.muted ?? /* @__PURE__ */ new Set(), p = !d && !r && !t.stacked && !f.size && i.series.length === 2 ? o + 7 : 0, m = i.values.reduce((e, t, r) => t.reduce((e, t) => Math.max(e, t === null ? 0 : H(U(t, i.formats[r]), n, "tablechart-value")), e), 0), h = (e) => lr(i, {
		...t,
		openFoot: !t.stacked,
		headroom: d ? Js : Math.max(o, qn(i, n)) * 1.6 + 6,
		footroom: p,
		endRoom: Math.max(e, t.endRoom ?? 0)
	}, n), g = ({ left: e, right: t }) => (t - e) / i.names.length, _ = (e) => e >= (a + 1) * Zs, v = (e) => u.mode === "set" || u.mode === "auto" && !t.flat && (t.stacked ? m > e - 4 : !_(e)), y = h(l), b = !!t.endNames && !t.stacked && !t.flat && u.keys.includes("last") && v(g(y)), x = s + m + Xs, S = b ? h(l + x) : y, C = g(S), w = i.names.map((e, t) => S.left + (t + .5) * C), T = (e, t) => Math.min(Math.max(0, e), t), E = i === e ? t.waiting : void 0, D = S.second, O = (e) => D && S.atOf(e) === D.at ? T(D.low, D.high) : T(S.low, S.high), k = (e) => !!t.grows && i.names.every((t, n) => !!E?.(e, n)), A = Fe(i, {
		...t,
		waiting: (e) => k(e)
	}, O), j = [], M = [], ee = [], te = [], ne = [], re = _(C), N = (e) => A[e].map(({ to: t }) => S.atOf(e)(t)), ie = (e) => A[e].map(({ from: t }) => S.atOf(e)(t)), ae = (e, t) => U(t ?? 0, i.formats[e]), oe = (e, t, r) => H(ae(e, r), n, Un(i, t)), se = (e) => i.classes[e]?.length ? Wn(i, e, n) : o, ce = i.series.flatMap((e, n) => t.off.has(n) || t.stacked || f.has(n) ? [] : [n]), P = S.at(T(S.low, S.high)), le = Ws({
		lines: ce.map((e) => ({
			ys: N(e),
			values: i.values[e]
		})),
		area: r
	}), ue = (e, t) => ce.includes(e) ? le[ce.indexOf(e)][t] : ["above"], F = {
		xs: w,
		band: C,
		height: o,
		tops: i.series.map((e, t) => N(t)),
		bottoms: i.series.map((e, t) => ie(t)),
		values: i.values,
		on: i.series.flatMap((e, n) => t.off.has(n) ? [] : [n])
	}, I = v(C) || b, de = (e) => {
		let t = Ks(i.values[e]);
		return t < 0 ? 0 : oe(e, t, i.values[e][t]);
	}, fe = Math.max(V(n, "tablechart-end-name"), b ? o : 0), pe = t.endNames ? qs(i, t, {
		xs: t.flat ? w.map((e) => e + C / 2) : w,
		tops: N,
		bottoms: ie,
		nameWidth: c,
		numberWidth: de,
		nameHeight: fe,
		numbers: b ? x : t.flat ? Ys : void 0
	}) : [], me = (e, t) => {
		let n = pe.find((t) => t.source?.series === e);
		return {
			...t,
			x: w[t.row] + s + de(e) / 2,
			y: n?.y ?? t.y,
			places: void 0
		};
	};
	i.values.forEach((e, n) => {
		let o = t.off.has(n), c = K(n), l = to(e, u.mode === "all" ? bo.keys : u.keys, i.pinned), d = o && !t.stacked, p = e.map((e) => !t.stacked && e === null), m = N(n), h = k(n), g = h ? void 0 : Vo(e.length, (e) => !!E?.(n, e), t.flat), _ = {
			series: n,
			xs: w,
			tops: m,
			gaps: p,
			smooth: t.smooth,
			style: c,
			stay: d,
			reveal: g
		}, v = (e) => t.flat ? Mo(e, C) : e, y = Ho(_, i.series[n].line, o || h ? 0 : 1), x = v(y);
		r && j.push(v({
			...y,
			key: `area|${n}`,
			class: "tablechart-area",
			style: c,
			bottoms: ie(n),
			opacity: +!d,
			fade: t.stacked ? void 0 : Qs(m, p, P)
		})), M.push(x);
		let T = ko(t.flat ? {
			...x,
			series: n
		} : _, t.smooth && !t.flat);
		!o && !h && te.push(...T);
		let D = To(i.series, n), O = t.flat ? No(e) : null, A = O ? O.map(([e, t]) => (w[e] + w[t]) / 2) : w, ce = (e) => !O || O[e][0] === e, le = (e, t) => !O || oe(n, e, t) <= (O[e][1] - O[e][0] + 1) * C - 4, de = (e) => {
			if (!O) return l.get(e);
			let t = [...l].flatMap(([t, n]) => t >= O[e][0] && t <= O[e][1] ? [n] : []);
			return t.length ? Math.min(...t) : void 0;
		}, fe = (e) => O ? { until: O[e][1] } : {};
		e.forEach((i, c) => {
			let l = i !== null && !o && !t.empty && !E?.(n, c), d = de(c), p = (!I || d !== void 0) && !f.has(n) && ce(c) && le(c, i), m = d ?? (u.mode === "all" ? 1e3 + c : null), h = u.mode === "set" || I && !t.stacked ? d !== void 0 : re;
			ee.push(Uo(_, c, D, a, l && !t.flat && h ? 1 : 0));
			let g = ae(n, i);
			if (t.stacked) {
				let e = Bs(F, n, c, oe(n, c, i), I || t.flat), r = t.flat ? A[c] : e.x;
				ne.push({
					...kr(`value|${n}|${c}`, c, r, e.y, g, l && p && e.room ? 1 : 0),
					anchor: [A[c], e.y],
					source: {
						series: n,
						row: c
					},
					importance: m,
					...fe(c)
				});
				return;
			}
			let v = r && (i ?? 0) >= 0 ? P : S.bottom, y = {
				text: g,
				sides: ue(n, c),
				gap: s,
				width: oe(n, c, i),
				height: se(c),
				opacity: l && p ? 1 : 0,
				turn: Wo(e, c),
				drawn: T,
				lowest: v
			}, x = {
				...Go({
					..._,
					xs: A
				}, c, y),
				importance: m,
				...fe(c)
			};
			ne.push(b && c === Ks(e) ? me(n, x) : x);
		});
	}), ne.push(...pe);
	let { axes: he, names: ge, rowMarks: _e } = Fs(S, i, t, n, {
		across: !1,
		band: C,
		gutter: 0
	}), ve = Is(S, [
		...he.under,
		..._e,
		...j,
		...M,
		...he.over,
		...ee,
		...ne,
		...he.texts,
		...ge
	], {
		widthOf: (e) => H(e.text, n, e.class),
		line: o,
		lines: te,
		inOrder: I || u.mode === "all",
		whole: t.whole
	});
	return t.stacked || u.mode === "all" ? ve : $s(ve);
}, tc = .56, nc = 2, rc = 7, ic = .62, ac = 6, oc = 2 * Math.PI, sc = (e, t, n, r, i) => Math.hypot(Math.max(Math.abs(t * e) - r, 0), Math.max(Math.abs(n * e) - i, 0)), cc = (e, t, n, r, i) => {
	let [a, o] = [e, e + r + i];
	for (let s = 0; s < 24; s++) {
		let s = (a + o) / 2;
		sc(s, t, n, r, i) < e ? a = s : o = s;
	}
	return o;
}, lc = (e, t, n, r, i) => {
	let a = ac + (e.gap ?? 0) / 2;
	return [-1, 1].every((o) => [-1, 1].every((s) => {
		let [c, l] = [t + o * r / 2 - e.cx, n + s * i / 2 - e.cy], u = Math.hypot(c, l), d = ((Math.atan2(c, -l) - e.start) % oc + oc) % oc, f = Math.min(d, e.span - d);
		return u <= e.outer - ac && d <= e.span && (f >= Math.PI / 2 || u * Math.sin(f) >= a);
	}));
}, uc = ([e, t, n, r], [i, a, o, s]) => e < i + o && i < e + n && t < a + s && a < t + r, dc = ({ data: e, ask: t, layer: n, slices: r, width: i, height: a, pie: o, fit: s = 1 }) => {
	let c = V(n, "tablechart-value") * s, l = [], u = /* @__PURE__ */ new Map(), d = r.map((e, t) => t).sort((e, t) => r[t].span - r[e].span || e - t);
	for (let f of d) {
		let d = r[f], p = e.values[f][0], m = U(p ?? 0, e.formats[f]), h = ["tablechart-value", ...e.slices?.classes[f] ?? []].join(" "), g = H(m, n, h) * s, _ = h === "tablechart-value" ? c : V(n, h) * s, v = d.start + d.span / 2, [y, b] = [Math.sin(v), Math.cos(v)], x = (e) => [d.cx + y * e, d.cy - b * e], [S, C] = x(d.outer * ic), w = o && t.labels !== "outside" && lc(d, S, C, g, _), [T, E] = x(cc(d.outer + 9, y, b, g / 2, _ * tc / 2)), [D, O] = w ? [S, C] : [Math.min(Math.max(T, g / 2), i - g / 2), Math.min(Math.max(E, _ / 2), a - _ / 2)], k = [
			D - g / 2,
			O - _ / 2,
			g,
			_
		], A = p !== null && d.span > 0 && !t.empty && !l.some((e) => uc(k, e));
		A && l.push(k);
		let j = {
			kind: "text",
			key: `value|${f}|0`,
			class: h,
			style: w ? K(f) : Er(f),
			row: f,
			source: {
				series: f,
				row: 0
			},
			opacity: +!!A,
			x: D,
			y: O,
			text: m,
			fit: s < 1 ? s : void 0,
			around: [d.cx, d.cy],
			angle: v,
			...w ? { data: t.patterns?.[f] && t.halos ? {
				place: "inside",
				"on-pattern": ""
			} : { place: "inside" } } : {}
		}, [M, ee] = x(d.outer + nc), [te, ne] = x(d.outer + rc), re = {
			kind: "segment",
			key: `leader|${f}`,
			class: "tablechart-leader",
			style: "",
			row: f,
			opacity: A && !w ? 1 : 0,
			x1: M,
			y1: ee,
			x2: te,
			y2: ne,
			around: [d.cx, d.cy],
			angle: v
		};
		u.set(f, [j, re]);
	}
	return r.flatMap((e, t) => u.get(t) ?? []);
}, fc = .66, pc = 250, mc = 2 * Math.PI, hc = 3, gc = .5, _c = (e, t, n, r) => {
	let i = Math.hypot(H(e, t, "tablechart-centre") / 2, qe(t, "tablechart-centre") * .75 / 2);
	if (!i) return {
		fit: 1,
		halo: !1
	};
	let a = (n - hc) / i;
	return a >= .7 ? {
		fit: Math.min(a, 1),
		halo: !1
	} : {
		fit: Math.min(dt, (n + r) / 2 / i),
		halo: !0
	};
}, vc = (e, t, n, r, i, a, o, s) => {
	let c = e.slices?.total, l = t.reduce((e, t) => e + t, 0), u = U(c?.value ?? l, c?.format ?? e.formats[0]), { fit: d, halo: f } = _c(u, a, o, s);
	return {
		kind: "text",
		key: "total|0",
		class: "tablechart-centre",
		style: "",
		row: 0,
		opacity: i.empty || d < gc ? 0 : 1,
		x: n,
		y: r,
		text: u,
		fit: d < 1 ? d : void 0,
		halo: f ? 1 : void 0
	};
}, yc = (e, t, n) => {
	let r = !n.patterns?.[t] && n.borders?.inks[t], i = n.borders?.width ?? 0;
	if (!r || !i) return [e];
	let a = n.borders?.fills[t], o = a ? xa(r, a) : r, s = {
		...e,
		key: `slice-border|${t}`,
		class: "tablechart-slice-border",
		style: `--_border: ${ta(o)};`,
		source: void 0
	}, c = {
		inner: e.inner > 0 ? e.inner + i : 0,
		outer: e.outer - i,
		gap: e.gap ? e.gap + 2 * i : 0,
		corner: Math.max((e.corner ?? 0) - i, 0)
	};
	return [s, {
		...e,
		...c
	}];
}, bc = (e, t, n, r, i) => {
	let a = V(t, "tablechart-value"), o = i ? 0 : Math.max(0, ...e.series.map((n, r) => H(U(e.values[r][0] ?? 0, e.formats[r]), t, "tablechart-value"))), s = (e) => r / 2 - (a * e * 1.2 + 10), c = (e) => n / 2 - Math.max(o * e + 9 + 2, a * e * 1.2 + 10), l = 1;
	for (; l > .7 && c(l) < s(l);) l = Math.max(dt, l - .05);
	return {
		outer: Math.max(Math.min(c(l), s(l), n / 2, r / 2), 10),
		fit: l
	};
}, xc = (e, t, n, r) => {
	let i = t.css ?? kn, a = t.width, [o, s] = i.heights, [c] = Zn(i, a, fc), l = i.fill === void 0 && i.ownMost !== void 0 ? Math.min(Math.max(Math.min(a, i.ownMost), o), s) : c, { outer: u, fit: d } = bc(e, n, a, l, r && t.labels !== "outside"), f = r ? 0 : u * (1 - (t.ringFill ?? .42)), [p, m] = [a / 2, l / 2], h = (e) => !!t.waiting?.(e, 0), g = e.values.map((e, n) => t.off.has(n) ? 0 : Math.abs(e[0] ?? 0)), _ = g.reduce((e, t) => e + t, 0), v = g.filter((e, t) => e > 0 && !h(t)).length > 1 ? i.sliceGap * u / pc : 0, y = 0, b = e.series.map((t, n) => {
		let r = _ ? g[n] / _ : 0, a = h(n) ? 0 : r, o = y * mc;
		y += r;
		let s = e.slices?.classes[n] ?? [];
		return {
			kind: "arc",
			key: `slice|${n}`,
			class: ["tablechart-slice", ...s].join(" "),
			style: Er(n),
			row: n,
			source: {
				series: n,
				row: 0
			},
			opacity: 1,
			cx: p,
			cy: m,
			inner: f,
			outer: u,
			start: o,
			span: a * mc,
			gap: v,
			corner: i.sliceRadius
		};
	}), x = dc({
		data: e,
		ask: t,
		layer: n,
		slices: b,
		width: a,
		height: l,
		pie: r,
		fit: d
	}), S = (t.empty ? b.map((e) => ({
		...e,
		span: 0
	})) : b).flatMap((e, n) => yc(e, n, t)), C = e.series.some((e, t) => h(t)), w = r ? [] : [vc(e, g, p, m, {
		...t,
		empty: t.empty || C
	}, n, f, u)];
	return {
		width: a,
		height: l,
		marks: [
			...S,
			...x,
			...w
		],
		plot: {
			left: p - u,
			top: m - u,
			right: p + u,
			bottom: m + u
		}
	};
}, Sc = 2, Cc = (e, t, n, r, i) => {
	let a = [n - Sc - t / 2, n + Sc + t / 2].filter((e) => e - t / 2 >= r && e + t / 2 <= i);
	return a.length ? a.reduce((t, n) => Math.abs(n - e) < Math.abs(t - e) ? n : t) : null;
}, wc = ([e, t, n, r], { x1: i, y1: a, x2: o, y2: s }) => i === o ? e < i && i < e + n && t < Math.max(a, s) && t + r > Math.min(a, s) : t < a && a < t + r && e < Math.max(i, o) && e + n > Math.min(i, o), Tc = (e, [t, n, r, i], a) => {
	let [o, s, c, l] = e.clip ?? [
		t,
		n,
		r,
		i
	], u = e;
	for (let t of a) {
		let n = t.x1 === t.x2;
		if (!wc([
			u.x - r / 2,
			u.y - i / 2,
			r,
			i
		], t)) continue;
		let a = n ? Cc(u.x, r, t.x1, o, o + c) : Cc(u.y, i, t.y1, s, s + l);
		if (a === null) return {
			...e,
			halo: 1
		};
		u = n ? {
			...u,
			x: a
		} : {
			...u,
			y: a
		};
	}
	return u;
}, Ec = (e, [t, n, r, i]) => ({
	kind: "segment",
	style: "",
	row: 0,
	...e,
	x1: t,
	y1: n,
	x2: r,
	y2: i
}), Dc = (e, t, [n, r, i, a], o = !1) => ({
	kind: "text",
	style: "",
	row: 0,
	...e,
	late: o || void 0,
	x: n + i / 2,
	y: r + a / 2,
	text: t,
	markup: !0
}), Oc = (e) => e.kind === "text" && (e.class.includes("tablechart-value") || e.class.includes("tablechart-name") && !e.frame) && e.opacity > 0, kc = (e, t) => new Map(e.marks.filter(Oc).map((e) => {
	let [n, r] = [H(e.text, t, e.class) * (e.fit ?? 1), V(t, e.class) * (e.fit ?? 1)];
	return [e.key, [
		e.x - n / 2,
		e.y - r / 2,
		n,
		r
	]];
})), Ac = (e, t, n, r) => {
	let i = r.filter((e) => e.opacity > 0);
	return e.map((e) => {
		let r = e.kind === "text" ? t.get(e.key) : void 0;
		return e.kind !== "text" || !r ? e : n.has(e.key) ? {
			...e,
			opacity: 0
		} : pr(e) && e.clip ? Tc(e, r, i) : i.some((e) => wc(r, e)) ? {
			...e,
			halo: 1
		} : e;
	});
}, jc = (e, t) => {
	let n = e.findIndex((e) => e.kind === "point" || e.class.includes("tablechart-halo")), r = n < 0 ? e.findIndex((e) => e.kind === "text") : n;
	return r < 0 ? [...e, ...t] : [
		...e.slice(0, r),
		...t,
		...e.slice(r)
	];
}, Mc = (e) => new Map(e.marks.flatMap((e) => e.kind === "box" && e.key.startsWith("bar|") ? [[e.row, e]] : [])), Nc = (e, t, n) => {
	let r = Mc(e), i = (e) => n.empty || !!n.waiting?.(0, e), a = Fe(t, {
		...n,
		empty: !1,
		waiting: void 0
	}), o = (e) => a.some((t) => t[e].to < t[e].from), s = (e, t) => o(t) ? e.y + e.height : e.y;
	return t.names.slice(0, -1).flatMap((e, t) => {
		let [n, a] = [r.get(t), r.get(t + 1)];
		if (!n || !a) return [];
		let o = s(n, t), c = !i(t) && !i(t + 1), l = n.x + n.width;
		return [{
			kind: "segment",
			key: `connector|${t}`,
			class: "tablechart-connector",
			style: "",
			row: t + 1,
			opacity: +!!c,
			x1: l,
			y1: o,
			x2: c ? a.x : l,
			y2: o
		}];
	});
}, Pc = (e, t, n) => {
	let r = e.filter((e) => e.kind === "segment" && (e.key === "rule" || e.key.startsWith("connector|")) && e.opacity > 0), i = kc({
		width: 0,
		height: 0,
		marks: e
	}, t);
	return e.map((e) => {
		let t = e.kind === "text" ? i.get(e.key) : void 0;
		return !n || e.kind !== "text" || !t || !r.some((e) => wc(t, e)) ? e : e.data?.place === "inside" ? {
			...e,
			data: {
				...e.data,
				"on-pattern": ""
			}
		} : {
			...e,
			halo: 1
		};
	});
}, Fc = (e, t, n) => {
	let r = Rs(e, t, n, !1), i = Nc(r, e, t), a = r.marks.findIndex((e) => e.key.startsWith("bar|")), o = [
		...r.marks.slice(0, a),
		...i,
		...r.marks.slice(a)
	];
	return {
		...r,
		marks: Pc(o, n, t.halos ?? !0)
	};
}, Ic = {
	left: Infinity,
	top: Infinity,
	right: -Infinity,
	bottom: -Infinity
}, Lc = (e, t) => {
	if (e.kind === "box") return {
		left: e.x,
		top: e.y,
		right: e.x + e.width,
		bottom: e.y + e.height
	};
	if (e.kind === "point") return {
		left: e.x - e.size,
		top: e.y - e.size,
		right: e.x + e.size,
		bottom: e.y + e.size
	};
	if (e.kind === "segment") return {
		left: Math.min(e.x1, e.x2),
		top: Math.min(e.y1, e.y2),
		right: Math.max(e.x1, e.x2),
		bottom: Math.max(e.y1, e.y2)
	};
	if (e.kind !== "text") return null;
	let [n, r] = t(e);
	return {
		left: e.x - n / 2,
		top: e.y - r / 2,
		right: e.x + n / 2,
		bottom: e.y + r / 2
	};
}, Rc = (e, t = () => [0, 0]) => e.reduce((e, n) => {
	let r = Lc(n, t);
	return r ? {
		left: Math.min(e.left, r.left),
		top: Math.min(e.top, r.top),
		right: Math.max(e.right, r.right),
		bottom: Math.max(e.bottom, r.bottom)
	} : e;
}, Ic), zc = (e, t, n) => {
	let r = t ? (t) => -e.at(t) : e.at;
	return {
		y: r,
		zero: r(Math.min(Math.max(0, e.low), e.high)),
		size: (e, t) => e === null || !n ? 0 : t * Math.sqrt(Math.abs(e) / n),
		line: (e, t, n, r) => ({
			kind: "line",
			x1: e,
			y1: t,
			x2: n,
			y2: r
		}),
		circle: (e, t, n) => ({
			kind: "circle",
			x: e,
			y: t,
			r: n
		}),
		rect: (e, t, n, r) => ({
			kind: "rect",
			x: e,
			y: t,
			width: n,
			height: r
		}),
		number: (...e) => ({
			kind: "number",
			places: e
		}),
		more: (e, ...t) => ({
			kind: "number",
			places: t,
			column: e
		})
	};
}, Bc = (e) => (t, n) => e ? [-n, t] : [t, n], Vc = {
	box: "tablechart-bar",
	point: "tablechart-point",
	segment: "tablechart-series",
	text: "tablechart-value"
}, Hc = (e, t, n, r, i) => ({
	kind: e,
	key: `${t}|${n}|${r}`,
	class: Vc[e] ?? "",
	style: "",
	row: r,
	source: {
		series: n,
		row: r
	},
	opacity: 1,
	...e === "point" ? {
		shape: "circle",
		open: !1,
		size: 4
	} : {},
	...i
}), Uc = 5, Wc = .7, Gc = (e, t) => {
	let n = [], r = [];
	for (let t of e) t.kind === "line" && (n.push(t.x1, t.x2), r.push(t.y1, t.y2)), t.kind === "circle" && (n.push(t.x - t.r, t.x + t.r), r.push(t.y - t.r, t.y + t.r)), t.kind === "rect" && (n.push(t.x, t.x + t.width), r.push(t.y, t.y + t.height));
	return n.length ? {
		left: Math.min(...n),
		right: Math.max(...n),
		top: Math.min(...r),
		bottom: Math.max(...r)
	} : {
		left: t[0],
		right: t[0],
		top: t[1],
		bottom: t[1]
	};
}, Kc = (e, t, n) => {
	let r = t.length ? t : [n.below ? "below" : "above"], i = r.indexOf("inside"), a = Gc(e, n.alone), [o, s] = [(a.left + a.right) / 2, (a.top + a.bottom) / 2], [c, l] = n.size, u = (e) => Array.isArray(e) ? e : e === "above" ? [o, a.top - Uc - l / 2] : e === "below" ? [o, a.bottom + Uc + l / 2] : e === "left" ? [a.left - Uc - c / 2, s] : [a.right + Uc + c / 2, s], d = e.find((e) => e.kind === "circle"), f = d && Math.hypot(n.screen[0] / 2, n.screen[1] * Wc / 2) <= d.r;
	return i >= 0 && f ? {
		points: r.slice(0, i).map(u),
		inside: [d.x, d.y]
	} : {
		points: r.filter((e) => e !== "inside").map(u),
		inside: null
	};
}, qc = (e, t, n) => {
	let r = Bc(n.across), { series: i, row: a, opacity: o } = n;
	if (e.kind === "line") {
		let [[n, s], [c, l]] = [r(e.x1, e.y1), r(e.x2, e.y2)];
		return Hc("segment", t, i, a, {
			x1: n,
			y1: s,
			x2: c,
			y2: l,
			opacity: o
		});
	}
	if (e.kind === "circle") {
		let [n, s] = r(e.x, e.y);
		return Hc("point", t, i, a, {
			x: n,
			y: s,
			size: e.r,
			opacity: o
		});
	}
	if (e.kind !== "rect") return null;
	let [[s, c], [l, u]] = [r(e.x, e.y), r(e.x + e.width, e.y + e.height)];
	return Hc("box", t, i, a, {
		x: Math.min(s, l),
		y: Math.min(c, u),
		width: Math.abs(l - s),
		height: Math.abs(u - c),
		opacity: o
	});
}, Jc = (e) => {
	let [t, n] = Bc(e.across)(e.middle, e.zero);
	return {
		x: t,
		y: n
	};
}, Yc = (e, t, n, r, i) => {
	let a = Bc(i.across), [o, s] = r.size, { points: c, inside: l } = Kc(e, t, {
		below: r.below,
		size: i.across ? [s, o] : [o, s],
		screen: r.size,
		alone: [i.middle, i.zero]
	}), u = i.ink ? `--_ink: ${i.ink};` : "", d = Hc("text", n, i.series, i.row, {
		x: 0,
		y: 0,
		text: r.text,
		opacity: i.opacity,
		style: u
	}), f = l && a(...l);
	if (!c.length) return [f ? {
		...d,
		x: f[0],
		y: f[1],
		data: { place: "inside" }
	} : {
		...d,
		...Jc(i),
		opacity: 0
	}];
	f && i.opacity > 0 && i.insides.set(d.key, f);
	let [[p, m], ...h] = c.map((e) => a(...e));
	return [{
		...d,
		x: p,
		y: m,
		...h.length ? { places: [[p, m], ...h].map(([e, t]) => ({
			x: e,
			y: t
		})) } : {}
	}];
}, Xc = (e, t) => {
	let n = (e) => e.kind === "circle" ? "point" : e.kind === "number" ? e.column === void 0 ? "value" : `more${e.column}` : null, r = (t, r) => {
		let i = n(t);
		return i && e.findIndex((e) => n(e) === i) === r ? i : `shape${r}`;
	}, i = e.flatMap((e, n) => qc(e, r(e, n), t) ?? []), a = e.flatMap((n, i) => {
		if (n.kind !== "number") return [];
		let a = t.written(n.column);
		return a ? Yc(e, n.places, r(n, i), a, t) : [];
	});
	return [...i, ...a].map((e) => ({
		...e,
		row: t.place
	}));
}, Zc = (e, t) => t >= e.series.length ? e : {
	...e,
	series: e.series.slice(0, t),
	values: e.values.slice(0, t),
	formats: e.formats.slice(0, t),
	more: {
		names: e.series.slice(t).map((e) => e.name),
		values: e.values.slice(t),
		formats: e.formats.slice(t)
	}
}, Qc = (e) => (e.more?.values ?? []).flat().reduce((e, t) => Math.max(e, Math.abs(t ?? 0)), 0), $c = (e, t, n) => {
	let r = e.more;
	if (!r) return n;
	let i = n.map((t) => ({
		...t,
		name: t.name || e.series[0]?.name || ""
	})), a = r.values.flatMap((e, n) => e[t] == null ? [] : [{
		name: r.names[n],
		value: U(e[t] ?? 0, r.formats[n])
	}]);
	return [...i, ...a];
}, el = (e) => {
	let t = new Set(e.marks.flatMap((e) => e.kind !== "text" && e.opacity > 0 && e.source ? [`${e.source.series}|${e.source.row}`] : []));
	return e.marks.some((e) => e.kind === "text" && e.key.startsWith("more") && !e.opacity && t.has(`${e.source?.series}|${e.source?.row}`));
}, tl = (e) => e === null ? -1 : Math.abs(e), nl = (e, t) => {
	let n = zr(e.names.length, e.series.length, t.width), r = e.names.map((e, t) => t);
	if (n <= 1) return r;
	let i = (t) => Math.max(...e.values.map((e) => tl(e[t])));
	return Array.from({ length: Math.ceil(r.length / n) }, (e, t) => r.slice(t * n, (t + 1) * n)).map((e) => e.reduce((e, t) => i(t) > i(e) ? t : e));
}, rl = (e, t) => t.length === e.names.length ? e : {
	...e,
	pinned: void 0,
	names: t.map((t) => e.names[t]),
	values: e.values.map((e) => t.map((t) => e[t])),
	classes: t.map((t) => e.classes[t])
}, il = (e, t, n) => e.empty || e.off.has(t) || !!e.waiting?.(t, n), al = 2, ol = .5, sl = ({ draw: e, aspect: t, across: n = !1, series: r, ...i }) => {
	let a = (r, i, a) => {
		let o = nl(r, i), s = rl(r, o), c = s === r ? i : {
			...i,
			hidden: void 0
		}, l = V(a, "tablechart-value"), u = (e) => H(e.text, a, e.class), d = (e) => [u(e), l], f = n ? Pr(s, c.width, a, c.css) : null, p = ht(s.names.length, c.hidden), m = Qc(r), h = (e, n) => f ? fr(s, {
			...c,
			...e
		}, a, f.gutter, Math.max(n, Ir(s, f, a)), t) : lr(s, {
			...c,
			aspect: t ?? c.aspect,
			...e
		}, a), g = (t, i) => {
			let s = (n ? t.bottom - t.top : t.right - t.left) / Math.max(p.count, 1), u = zc(t, n, m), d = /* @__PURE__ */ new Map();
			return {
				frame: t,
				band: s,
				marks: r.values.flatMap((f, m) => o.flatMap((o, h) => {
					let g = f[o];
					if (g === null) return [];
					let _ = i && il(c, m, o), v = (n ? t.top : t.left) + (p.at(h) + .5) * s, y = r.more?.values.map((e) => e[o]) ?? [];
					return Xc(e({
						name: r.names[o],
						value: _ ? 0 : g,
						index: o,
						series: m,
						x: v,
						band: s,
						more: y
					}, u), {
						series: m,
						row: o,
						place: h,
						across: n,
						opacity: +!_,
						written: (e) => {
							let t = e === void 0 ? g : r.more?.values[e]?.[o], n = e === void 0 ? r.formats[m] : r.more?.formats[e];
							if (t == null || !n) return null;
							let i = U(t, n);
							return {
								text: i,
								below: t < 0,
								size: [H(i, a, "tablechart-value"), l]
							};
						},
						middle: v,
						zero: u.zero,
						insides: d,
						ink: c.inks?.[m]?.[o]
					});
				})),
				insides: d
			};
		}, _ = g(h({}, 0), !1), v = Rc(_.marks.filter((e) => e.opacity > 0), d), y = _.frame, b = y.height - (y.nameRow ?? y.line) - (c.css?.nameGap ?? 7), x = ol * (n ? y.right - y.left : y.bottom - y.top), S = (e) => Math.min(x, Math.max(0, e)), { frame: C, band: w, marks: T, insides: E } = g(h(n ? { outerRoom: (c.outerRoom ?? 0) + S(v.right - y.width + al) } : {
			headroom: Math.max(c.headroom ?? 0, y.top + S(al - v.top)),
			footroom: (c.footroom ?? 0) + S(v.bottom - b)
		}, n ? Math.max(...o.map((e) => ll(_.marks, e))) : 0), !0), { axes: D, names: O, rowMarks: k } = Fs(C, s, c, a, {
			across: n,
			band: w,
			gutter: f?.gutter ?? 0,
			beside: f ?? void 0
		}), A = T.filter((e) => e.kind === "text"), j = T.filter((e) => e.kind !== "text");
		return cl(Is(C, [
			...D.under,
			...k,
			...j,
			...D.over,
			...A,
			...D.texts,
			...O
		], {
			widthOf: u,
			line: l,
			whole: c.whole
		}), E);
	};
	return {
		build: "rows",
		across: n,
		crosshair: !n,
		read: r === void 0 ? void 0 : (e, t) => Zc(t, r),
		tooltip: $c,
		omits: el,
		...i,
		scene: a
	};
}, cl = (e, t) => {
	if (!t.size) return e;
	let n = e.marks.map((e) => {
		let n = e.kind === "text" && !e.opacity && t.get(e.key);
		return n ? {
			...e,
			x: n[0],
			y: n[1],
			opacity: 1,
			places: void 0,
			data: {
				...e.data,
				place: "inside"
			}
		} : e;
	});
	return {
		...e,
		marks: n
	};
}, ll = (e, t) => {
	let n = Rc(e.filter((e) => e.kind !== "text" && e.source?.row === t));
	return Number.isFinite(n.top) ? n.bottom - n.top : 0;
}, ul = /* @__PURE__ */ new Map(), dl = (e, t) => {
	if ("draw" in t) {
		ul.set(e, sl(t));
		return;
	}
	if (!("base" in t)) {
		ul.set(e, t);
		return;
	}
	let { base: n, ...r } = t, i = ul.get(n);
	i ? ul.set(e, {
		...i,
		...r
	}) : console.warn(`[Tablechart] The type "${e}" needs the type "${n}", which is not there.`);
}, fl = (e) => ul.get(e), pl = (e) => e.boxes === "bar" || !!e.across, ml = () => {
	dl("column", {
		scene: (e, t, n) => Rs(e, t, n, !1),
		build: "rows",
		boxes: "column",
		twoAxes: !0,
		mixes: !0
	}), dl("bar", {
		scene: (e, t, n) => Rs(e, t, n, !0),
		build: "rows",
		boxes: "bar"
	}), dl("line", {
		scene: (e, t, n) => ec(e, t, n, !1),
		build: "sweep",
		lines: "line",
		twoAxes: !0
	}), dl("area", {
		scene: (e, t, n) => ec(e, t, n, !0),
		build: "sweep",
		lines: "area",
		twoAxes: !0
	}), dl("donut", {
		scene: (e, t, n) => xc(e, t, n, !1),
		build: "rows",
		slices: !0
	}), dl("pie", {
		scene: (e, t, n) => xc(e, t, n, !0),
		build: "rows",
		slices: !0
	}), dl("waterfall", {
		scene: Fc,
		build: "rows",
		boxes: "column",
		kinds: !0
	});
}, hl = [], gl = (e) => Array(e).fill(null), _l = () => ({
	prefix: "",
	suffix: "",
	decimals: 0
}), vl = (e, t) => {
	e.seriesFor.push(e.series.length), e.series.push(t), e.values.push(gl(e.rowCount)), e.formats.push(_l()), e.formatted.push(!1);
}, yl = (e, t) => {
	let n = d(e), r = b(e), i = f(n), a = D(e, x(e), t), o = a.findIndex((e) => e.group), s = {
		figure: e,
		langattribute: t,
		notes: r.length ? new Set(r) : null,
		rowCount: i,
		seriesFor: [],
		groupColumn: o,
		series: [],
		values: [],
		formats: [],
		formatted: [],
		names: Array(i),
		classes: Array(i),
		pinned: Array(i),
		keys: t ? Array(i) : void 0,
		rowGroups: o >= 0 ? Array(i) : void 0
	};
	return a.forEach((e, t) => t === o ? s.seriesFor.push(-1) : vl(s, e)), s;
}, bl = (e, t) => {
	let n = D(e.figure, t, e.langattribute);
	for (let t = e.seriesFor.length; t < n.length; t++) vl(e, n[t]);
}, xl = (e, t, n, r) => {
	let i = _(t) ? null : v(t);
	if (i?.missing) return;
	e.values[n][r] = i ? i.value : Number(t);
	let a = e.formats[n];
	e.formatted[n] || (e.formatted[n] = !0, i && Object.assign(a, {
		prefix: i.prefix,
		suffix: i.suffix
	})), a.decimals = Math.max(a.decimals, Te(i ? i.number : t));
}, Sl = (e, t, n, r) => {
	n >= e.seriesFor.length && bl(e, n + 1);
	let i = (t.textContent || "").trim();
	n === e.groupColumn ? e.rowGroups && (e.rowGroups[r] = i) : xl(e, i, e.seriesFor[n], r);
}, Cl = (e, t, n, r) => {
	let i = n?.getAttribute("data-short") || null;
	if (e.names[r] = i ?? (n?.textContent || "").trim(), e.classes[r] = t.className ? Array.from(t.classList) : hl, e.pinned[r] = t.getAttribute("data-value") === "show", !e.keys || !e.langattribute) return;
	let a = n?.getAttribute(e.langattribute) || null;
	e.keys[r] = a && i ? `${a}-short` : a;
}, wl = (e, t, n) => {
	let r = null, i = 0, a = 0;
	for (let o = t.firstElementChild; o; o = o.nextElementSibling) o.tagName === "TH" && (r ??= o), o.tagName === "TD" && (e.notes?.has(i) || Sl(e, o, a++, n), i++);
	Cl(e, t, r, n);
}, Tl = (e, t = !1) => {
	let n = yl(e, t), r = 0;
	for (let t of Array.from(d(e)?.tBodies ?? [])) for (let e of Array.from(t.rows)) wl(n, e, r++);
	let { names: i, series: a, values: o, formats: s, classes: c, rowGroups: l, pinned: u, keys: f } = n, p = {
		names: i,
		series: a,
		values: o,
		formats: s,
		classes: c,
		rowGroups: l,
		pinned: u
	};
	return t ? {
		...p,
		keys: f,
		keyAttribute: t
	} : p;
}, El = (e, t, n) => {
	let r = C(e, n), i = r.flatMap((e, t) => e.isTotal ? [] : [t]), a = r.find((e) => e.isTotal), o = t.series[0], s = a && !a.sums ? {
		value: a.value,
		format: xt([a])
	} : {
		value: null,
		format: t.formats[0]
	};
	return {
		names: [o?.name ?? ""],
		series: i.map((e) => ({
			...o,
			name: t.names[e],
			key: t.keys?.[e] ?? null,
			focus: !1,
			pattern: null
		})),
		values: i.map((e) => [t.values[0]?.[e] ?? null]),
		formats: i.map(() => t.formats[0]),
		classes: [[]],
		keys: t.keys ? [o?.key ?? null] : void 0,
		keyAttribute: t.keyAttribute,
		pinned: [!1],
		slices: {
			rows: i,
			classes: i.map((e) => t.classes[e]),
			total: s
		}
	};
}, Dl = /* @__PURE__ */ new Set(), Ol = (t, n) => {
	if (Math.abs(t - n) <= Math.abs(n) / 100) return;
	let r = `[${e}] A total reads ${t}, but the steps before it add up to ${Number(n.toFixed(6))}. The chart shows your number.`;
	Dl.has(r) || (Dl.add(r), console.warn(r));
}, kl = (e, t, n) => {
	let r = C(e, n), i = 0, a = !1;
	return t.map((e, t) => r[t]?.isTotal ? (a && e !== null && Ol(e, i), [i, a] = [e ?? i, !1], 2) : (i += e ?? 0, a = !0, +((e ?? 0) < 0)));
}, Al = (e, t, n) => {
	let r = t.values[0] ?? [], i = kl(e, r, n), a = t.series[0];
	return {
		...t,
		waterfall: !0,
		grouped: !0,
		pinned: void 0,
		rowGroups: void 0,
		series: [
			0,
			1,
			2
		].map(() => ({
			...a,
			key: null,
			focus: !1
		})),
		values: [
			0,
			1,
			2
		].map((e) => r.map((t, n) => i[n] === e ? t : null)),
		formats: [
			0,
			1,
			2
		].map(() => t.formats[0])
	};
}, jl = (e, t) => {
	let n = d(e);
	if (!n) return null;
	let r = n.querySelector("tbody tr[data-kind=\"total\"] td");
	if (r) return !r.hasAttribute("data-chart-total") && r.textContent?.trim() !== "{total}" ? null : (r.setAttribute("data-chart-total", ""), r);
	let i = n.querySelector("tfoot [data-chart-total]");
	if (i) return i;
	let a = (n.tFoot ?? n.createTFoot()).insertRow(), o = document.createElement("th");
	o.scope = "row", o.textContent = t.totallabel;
	let s = e.getAttribute("data-chart-keys");
	s && t.langattribute && o.setAttribute(t.langattribute, `${s}-total`);
	let c = a.insertCell();
	return c.setAttribute("data-chart-total", ""), a.prepend(o), c;
}, Ml = (e, t, n, r) => {
	let i = jl(e, r);
	if (!i) return;
	let a = U(t.values.reduce((e, t, r) => e + (n.has(r) ? 0 : Math.abs(t[0] ?? 0)), 0), t.formats[0] ?? {
		prefix: "",
		suffix: "",
		decimals: 0
	});
	i.textContent !== a && (i.textContent = a);
}, Nl = (e, t, [n, r], i) => {
	let a = Math.hypot(e.x - (e.around?.[0] ?? n), e.y - (e.around?.[1] ?? r));
	return {
		...t,
		x: n + Math.sin(i) * a,
		y: r - Math.cos(i) * a
	};
}, Pl = (e, t) => t.around && t.angle !== void 0 ? Nl(e, t, t.around, t.angle) : !e.anchor || !t.anchor ? {
	...t,
	x: e.x,
	y: e.y
} : {
	...t,
	x: t.anchor[0] + e.x - e.anchor[0],
	y: t.anchor[1] + e.y - e.anchor[1]
}, Fl = (e, t) => e.late || t.frame || t.slides || !e.opacity == !t.opacity ? [e, t] : e.opacity ? [e, Pl(e, t)] : [Pl(t, e), t], Q = (e, t, n) => e + (t - e) * n, Il = (e, t, n) => t.map((t, r) => Q(e[r] ?? t, t, n)), Ll = 2 * Math.PI, Rl = [.5, .85], zl = .6, Bl = [0, .2], Vl = [.1, .5], Hl = (e, t, n) => Math.min(Math.max((e - t) / (n - t), 0), 1), Ul = .2, Wl = .4, Gl = (e, t) => !!e.opacity && !!t.opacity && (e.over ?? 0) !== (t.over ?? 0), Kl = (e, t) => Gl(e, t) ? Wl : (t.halo ?? 0) > (e.halo ?? 0) && !t.haloLate ? Ul : 0, ql = (e, t, n, r = t > e ? Ul : 0) => Q(e, t, r ? Hl(n, 0, r) : Hl(n, .4, 1)), Jl = .3, Yl = (e, t, n) => {
	let [r, i] = [e.opacity ? e.halo ?? 0 : 0, t.opacity ? t.halo ?? 0 : 0];
	return Math.max(Q(r, 0, Hl(n, 0, Jl)), Q(0, i, Hl(n, .7, 1)));
}, Xl = (e, t) => (!!e.haloLate || !!t.haloLate) && (!e.opacity || !t.opacity || e.x !== t.x || e.y !== t.y), Zl = (e, t) => {
	if (e.over === void 0 && t.over === void 0) return [e, t];
	let n = (e, t) => (e.opacity ? e : t).over ?? 0, r = (e, t) => e.over ? e.overInk : t.overInk ?? e.overInk;
	return [{
		...e,
		over: n(e, t),
		overInk: r(e, t)
	}, {
		...t,
		over: n(t, e),
		overInk: r(t, e)
	}];
}, Ql = (e, t, n) => e.fit === void 0 && t.fit === void 0 ? {} : { fit: Q(e.fit ?? 1, t.fit ?? 1, n) }, $l = (e, t, n) => {
	let [r, i] = Zl(e, t);
	if (i.over === void 0) return {};
	let a = Hl(n, 0, Wl), o = (e) => (i.overInk?.[e] ?? []).map((t, n) => Q(r.overInk?.[e][n] ?? t, t, a));
	return {
		over: Q(r.over ?? 0, i.over, a),
		overInk: i.overInk && {
			ink: o("ink"),
			through: o("through")
		}
	};
}, eu = (e, t, n, r) => {
	if (e && t) return Q(e, t, n);
	let [i, a] = t ? Vl : Bl;
	return Q(e, t, Hl(r, i, a));
}, tu = (e, t, n, r) => {
	let i = t.opacity > e.opacity, [a, o] = Rl;
	return t.frame ? Q(e.opacity, t.opacity, i ? Hl(r, .4, 1) : Hl(r, 0, zl)) : e.around && t.around ? eu(e.opacity, t.opacity, n, r) : Q(e.opacity, t.opacity, i && e.late ? Hl(r, a, o) : n);
}, nu = ([e, t], [n, r], [i, a], [o, s], c, l) => {
	let u = Math.atan2(t - r, e - n), d = Math.atan2(a - s, i - o), f = u + (l ?? ((d - u + Math.PI) % Ll + Ll) % Ll - Math.PI) * c, p = Q(Math.hypot(e - n, t - r), Math.hypot(i - o, a - s), c);
	return [Q(n, o, c) + Math.cos(f) * p, Q(r, s, c) + Math.sin(f) * p];
}, ru = (e, t) => e.angle === void 0 || t.angle === void 0 ? void 0 : t.angle - e.angle, iu = (e, t, n) => e.angle === void 0 || t.angle === void 0 ? t.angle : Q(e.angle, t.angle, n), au = (e, t, n) => !e.around || !t.around ? [Q(e.x, t.x, n), Q(e.y, t.y, n)] : nu([e.x, e.y], e.around, [t.x, t.y], t.around, n, ru(e, t)), ou = (e, t, n) => {
	if (t.stay && !t.opacity) return [e.x, e.y];
	if (e.stay && !e.opacity) return [t.x, t.y];
	if (e.kind !== "text" || t.kind !== "text") return [Q(e.x, t.x, n), Q(e.y, t.y, n)];
	let [r, i] = Fl(e, t);
	return au(r, i, n);
}, su = (e, t, n) => {
	if (t.stay && !t.opacity) return e.angle;
	if (e.stay && !e.opacity) return t.angle;
	let [r, i] = Fl(e, t);
	return iu(r, i, n);
}, cu = (e, t, n, r = n) => {
	if (r >= 1 || e.kind !== t.kind) return t;
	if (t.kind === "text" && e.kind === "text") {
		let [i, a] = ou(e, t, n), o = e.clip && t.clip ? t.clip.map((t, r) => Q(e.clip?.[r] ?? t, t, n)) : t.clip, s = e.halo === void 0 && t.halo === void 0 ? void 0 : Xl(e, t) ? Yl(e, t, r) : ql(e.halo ?? 0, t.halo ?? 0, r, Kl(e, t)), c = t.opacity ? t.text : e.text, l = !t.opacity && e.opacity && t.around ? {
			class: e.class,
			style: e.style,
			data: e.data
		} : {}, u = e.open === void 0 && t.open === void 0 ? void 0 : Q(e.open ?? 1, t.open ?? 1, n), d = e.anchor && t.anchor ? [Q(e.anchor[0], t.anchor[0], n), Q(e.anchor[1], t.anchor[1], n)] : t.anchor;
		return {
			...t,
			...l,
			text: c,
			open: u,
			opacity: tu(e, t, n, r),
			x: i,
			y: a,
			angle: su(e, t, n),
			anchor: d,
			clip: o,
			halo: s,
			...Ql(e, t, n),
			...$l(e, t, r)
		};
	}
	let i = Q(e.opacity, t.opacity, n), a = (e, t) => Q(e, t, n);
	if (t.kind === "point" && e.kind === "point") {
		let [r, o] = ou(e, t, n);
		return {
			...t,
			opacity: i,
			x: r,
			y: o,
			size: a(e.opacity ? e.size : 0, t.opacity ? t.size : 0)
		};
	}
	if (t.stay && !t.opacity) return {
		...e,
		opacity: i
	};
	if (e.stay && !e.opacity) return {
		...t,
		opacity: i
	};
	if (t.kind === "box" && e.kind === "box") {
		let n = t.radius === void 0 ? void 0 : a(e.radius ?? 0, t.radius);
		return {
			...t,
			opacity: i,
			x: a(e.x, t.x),
			y: a(e.y, t.y),
			width: a(e.width, t.width),
			height: a(e.height, t.height),
			radius: n
		};
	}
	if (t.kind === "run" && e.kind === "run") return {
		...t,
		opacity: i,
		xs: Il(e.xs, t.xs, n),
		tops: Il(e.tops, t.tops, n),
		bottoms: t.bottoms && Il(e.bottoms ?? t.bottoms, t.bottoms, n),
		reveal: e.reveal === void 0 && t.reveal === void 0 ? void 0 : Q(e.reveal ?? 1, t.reveal ?? 1, n)
	};
	if (t.kind === "segment" && e.kind === "segment") {
		let o = e.ink && t.ink ? t.ink.map((t, n) => a(e.ink?.[n] ?? (n === 3 ? 1 : t), t)) : t.ink, [s, c] = [e.elbow, t.elbow], l = s && c && s.upright === c.upright ? {
			...c,
			x: a(s.x, c.x),
			y: a(s.y, c.y),
			bend: a(s.bend, c.bend)
		} : c, u = e.bracket && t.bracket ? {
			...t.bracket,
			at: a(e.bracket.at, t.bracket.at)
		} : t.bracket, d = e.arrow && t.arrow ? a(e.arrow, t.arrow) : t.arrow, f = e.draw === void 0 && t.draw === void 0 ? void 0 : a(e.draw ?? 1, t.draw ?? 1), p = {
			x1: a(e.x1, t.x1),
			y1: a(e.y1, t.y1),
			x2: a(e.x2, t.x2),
			y2: a(e.y2, t.y2)
		};
		if (e.around && t.around) {
			let [i, a] = nu([e.x1, e.y1], e.around, [t.x1, t.y1], t.around, n, ru(e, t)), [s, c] = nu([e.x2, e.y2], e.around, [t.x2, t.y2], t.around, n, ru(e, t));
			return {
				...t,
				opacity: eu(e.opacity, t.opacity, n, r),
				ink: o,
				x1: i,
				y1: a,
				x2: s,
				y2: c,
				angle: iu(e, t, n)
			};
		}
		return {
			...t,
			opacity: i,
			ink: o,
			elbow: l,
			bracket: u,
			arrow: d,
			draw: f,
			...p
		};
	}
	return t.kind === "arc" && e.kind === "arc" ? {
		...t,
		opacity: i,
		cx: a(e.cx, t.cx),
		cy: a(e.cy, t.cy),
		inner: a(e.inner, t.inner),
		outer: a(e.outer, t.outer),
		start: a(e.start, t.start),
		span: a(e.span, t.span),
		gap: a(e.gap ?? 0, t.gap ?? 0),
		corner: a(e.corner ?? 0, t.corner ?? 0)
	} : t;
}, lu = (e, t) => Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((e, n) => lu(e, t[n])) : e === t, uu = (e, t) => [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].every((n) => n === "delay" || lu(e[n], t[n])), du = (e) => e.y1 === e.y2, fu = (e) => e.tick === void 0 ? `${e.class}|${du(e)}` : `tick|${e.tick}`, pu = (e) => e.kind === "segment" && (!!e.span || e.tick !== void 0), mu = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.marks) pu(n) && n.opacity > 0 && !t.has(fu(n)) && t.set(fu(n), n);
	return t;
}, hu = (e, t) => {
	let n = t.get(fu(e));
	return n ? du(e) ? {
		...e,
		x1: n.x1,
		x2: n.x2
	} : {
		...e,
		y1: n.y1,
		y2: n.y2
	} : e;
}, gu = (e, t) => {
	if (e.level === void 0 || !t.value || !t.plot) return e;
	let { top: n, bottom: r, left: i, right: a } = t.plot, o = du(e) && t.value.atY ? t.value.atY(e.level) : t.value.atOf(0)(e.level);
	return Number.isFinite(o) ? du(e) ? {
		...e,
		y1: Math.min(Math.max(o, n), r),
		y2: Math.min(Math.max(o, n), r)
	} : {
		...e,
		x1: Math.min(Math.max(o, i), a),
		x2: Math.min(Math.max(o, i), a)
	} : e;
}, _u = (e, t) => {
	let n = new Map(e.marks.map((e) => [e.key, e])), [r, i] = [mu(e), mu(t)], a = (e, t, n) => pu(e) ? gu(hu({
		...e,
		opacity: 0
	}, t), n) : {
		...e,
		opacity: 0
	}, o = new Set(t.marks.map((e) => e.key)), s = t.marks.map((t) => {
		let i = n.get(t.key) ?? a(t, r, e);
		return {
			from: i,
			to: t,
			still: !i.opacity && !t.opacity || uu(i, t),
			delay: t.delay ?? 0,
			length: t.length ?? 1,
			ease: t.ease
		};
	}), c = e.marks.filter((e) => !o.has(e.key)).map((e) => ({
		from: e,
		to: a(e, i, t),
		still: !e.opacity,
		delay: 0,
		length: 1
	}));
	return [...s, ...c];
}, vu = (e, t, n, r) => {
	let i = (e, t, n) => 3 * (1 - e) ** 2 * e * t + 3 * (1 - e) * e ** 2 * n + e ** 3;
	return (a) => {
		let [o, s] = [0, 1];
		for (let t = 0; t < 20; t++) {
			let t = (o + s) / 2;
			i(t, e, n) < a ? o = t : s = t;
		}
		return i((o + s) / 2, t, r);
	};
}, yu = {
	ease: [
		.25,
		.1,
		.25,
		1
	],
	"ease-in": [
		.42,
		0,
		1,
		1
	],
	"ease-out": [
		0,
		0,
		.58,
		1
	],
	"ease-in-out": [
		.42,
		0,
		.58,
		1
	]
}, bu = /* @__PURE__ */ new Map(), xu = (e) => {
	if (e.trim() === "linear") return null;
	let t = /^cubic-bezier\(([^)]+)\)$/.exec(e.trim())?.[1].split(",").map(Number);
	return t?.length === 4 && t.every(Number.isFinite) ? t : yu[e.trim()] ?? yu["ease-in-out"];
}, Su = (e) => {
	var t, n;
	let r = /^linear\((.+)\)$/.exec(e.trim())?.[1];
	if (!r) return null;
	let i = [];
	for (let e of r.split(",")) {
		let [t, ...n] = e.trim().split(/\s+/).map((e) => Number.parseFloat(e));
		if (!Number.isFinite(t)) return null;
		n.length || i.push([t, null]);
		for (let e of n) i.push([t, e / 100]);
	}
	if (i.length < 2) return null;
	(t = i[0])[1] ?? (t[1] = 0), (n = i[i.length - 1])[1] ?? (n[1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e][1] !== null) continue;
		let t = i.findIndex((t, n) => n > e && t[1] !== null), [n, r] = [i[e - 1][1] ?? 0, i[t][1] ?? 1];
		i[e][1] = n + (r - n) / (t - e + 1);
	}
	return i.map(([e, t]) => [e, t ?? 0]);
}, Cu = (e) => (t) => {
	let n = e.findIndex(([, e]) => e >= t);
	if (n <= 0) return n === 0 ? e[0][0] : e[e.length - 1][0];
	let [[r, i], [a, o]] = [e[n - 1], e[n]];
	return o === i ? a : r + (a - r) * (t - i) / (o - i);
}, wu = (e) => {
	let t = bu.get(e);
	if (t) return t;
	let n = Su(e), r = xu(e), i = n ? Cu(n) : r ? vu(r[0], r[1], r[2], r[3]) : (e) => e;
	return bu.set(e, i), i;
}, Tu = (e, t) => {
	if (t <= 0) return 0;
	if (t >= 1) return 1;
	let n = wu(e), [r, i] = [0, 1];
	for (let e = 0; e < 12; e++) {
		let e = (r + i) / 2;
		n(e) < t ? r = e : i = e;
	}
	return (r + i) / 2;
}, Eu = (e) => 1 - (1 - e) ** 3, Du = (e) => Math.min(Math.max(e, 0), 1), Ou = (e, t, n, r) => {
	let i = n.ease ? wu(n.ease) : Eu;
	return {
		...t,
		marks: e.map(({ from: e, to: t, still: n, delay: a, length: o, ease: s }) => {
			if (n) return t;
			let c = Du((r - a) / o);
			return cu(e, t, (s ? wu(s) : i)(c), c);
		})
	};
}, ku = (e, t) => {
	let n = null, r = null, i = 0, a = null, o = 0, s = (t) => {
		n = t, e(t);
	};
	return {
		go: (e, c = null, l = null) => {
			cancelAnimationFrame(i), i = 0, r = e;
			let u = c ?? n;
			if (l?.keepClock || (a = l?.since ?? null), !l || !u) {
				a = null, s(e);
				return;
			}
			let d = _u(u, e), f = d.reduce((e, { delay: t, length: n }) => Math.max(e, t + n), 1), p = (t) => Ou(d, e, l, t), m = (n) => {
				o = n, a ??= n;
				let r = (n - a) / l.duration;
				r >= f ? (a = null, i = 0, s(e), t?.()) : (s(p(r)), i = requestAnimationFrame(m));
			}, h = l.since === void 0 ? o : performance.now();
			s(p(a === null ? 0 : (h - a) / l.duration)), i = requestAnimationFrame(m);
		},
		finish: () => {
			cancelAnimationFrame(i);
			let e = i !== 0;
			i = 0, a = null, r && r !== n && s(r), e && t?.();
		},
		shown: () => n,
		goal: () => r,
		moving: () => i !== 0
	};
}, Au = .55, ju = "ease-out", Mu = (e, t, n, r) => {
	if (n) {
		let i = (r ? [[n.x + n.width, t.x + t.width], [n.x, t.x]] : [[n.y, t.y], [n.y + n.height, t.y + t.height]]).find(([t, n]) => t !== n && (e - t) * (e - n) <= 0);
		if (i) return i;
	}
	return r ? [t.x, t.x + t.width] : [t.y + t.height, t.y];
}, Nu = (e, t, n, r) => {
	let i = r ? (e.x1 + e.x2) / 2 : (e.y1 + e.y2) / 2, [a, o] = Mu(i, t, n, r);
	if (o === a) return 1;
	let s = i - Math.sign(o - a) * ((e.cut?.gap ?? 0) / 2);
	return Math.min(Math.max((s - a) / (o - a), 0), 1);
}, Pu = (e, t, n, r, i = "ease-in-out") => {
	let a = t.length ?? 1, o = Tu(t.ease ?? i, Nu(e, t, n, r));
	return {
		delay: (t.delay ?? 0) + a * o,
		length: a * Au,
		ease: ju
	};
}, Fu = (e, t, n, r, i, a = !1, o = "ease-in-out") => e.key === "break|all" ? {
	...e,
	delay: 0,
	length: 1e-6
} : e.key.startsWith("break-band|") ? {
	...e,
	delay: t,
	length: 1e-6
} : e.key.startsWith("break|") && e.kind === "segment" ? r ? {
	...e,
	...Pu(e, {
		...r,
		delay: r.delay ?? t,
		length: r.length ?? n
	}, i, a, o)
} : {
	...e,
	delay: t + n,
	length: n * Au,
	ease: ju
} : null, Iu = (e, t) => ({
	...e,
	marks: e.marks.map((e) => e.kind === "run" ? {
		...e,
		length: Math.max(e.xs.length - 1, 1) * t,
		ease: "linear"
	} : Fu(e, e.row * t, 1) ?? {
		...e,
		delay: e.row * t
	})
}), Lu = (e) => new Map((e?.marks ?? []).map((e) => [e.key, e])), Ru = (e, t, n = !0) => {
	let r = e.get(t.key);
	return t.kind === "text" && r?.kind === "text" ? {
		...t,
		x: r.x,
		y: r.y,
		around: r.around,
		angle: r.angle,
		late: n && !t.frame
	} : t;
}, zu = (e, t, n) => {
	let r = new Map([...Lu(t)].filter(([, e]) => e.frame)), i = Lu(n);
	return {
		...e,
		marks: e.marks.map((e) => Ru(i, e.frame && r.get(e.key) || e))
	};
}, Bu = (e, t, n = !0) => {
	if (!e) return null;
	let r = Lu(t), i = (e) => e.kind === "text" && !e.frame && !e.opacity && !!r.get(e.key)?.opacity;
	return {
		...e,
		marks: e.marks.map((e) => i(e) ? Ru(r, e, n) : e)
	};
}, Vu = (e, t) => {
	let n = Lu(e);
	return {
		...t,
		marks: t.marks.map((e) => ({
			...e,
			opacity: n.get(e.key)?.opacity ?? 0
		}))
	};
}, Hu = .35, Uu = .12, Wu = .25, Gu = .15, Ku = .75, qu = .18, Ju = .65, Yu = (e) => e.kind === "segment" && e.class.includes("tablechart-line"), Xu = (e) => e.kind === "segment" && !!e.arrow, Zu = (e) => e.key.startsWith("reference|"), Qu = (e) => e.key.startsWith("reference-label|") || e.key.startsWith("reference-key|"), $u = (e) => Number(e.split("|")[1]) || 0, ed = (e, t) => {
	let n = e.marks.find((e) => e.key === t);
	return n?.kind === "box" ? n : void 0;
}, td = (e, t, n = "ease-in-out") => {
	if (!t.marks.some((e) => e.note)) return [e, t];
	let r = !!t.value?.across, i = t.marks.reduce((e, t) => t.note ? e : Math.max(e, (t.delay ?? 0) + (t.length ?? 1)), 1), a = Math.max(0, i - Wu), o = (o) => {
		if (!o.note) return o;
		let s = o.data?.bar ? ed(t, o.data.bar) : void 0;
		return s && o.kind === "segment" ? {
			...o,
			...Pu(o, s, ed(e, s.key), r, n)
		} : Zu(o) ? {
			...o,
			delay: a + $u(o.key) * Gu,
			length: Ku,
			ease: "ease-out"
		} : Qu(o) ? {
			...o,
			delay: a + $u(o.key) * Gu + qu,
			length: Ju,
			ease: "ease-out"
		} : Xu(o) ? {
			...o,
			delay: i + Hu,
			length: Uu
		} : {
			...o,
			delay: i,
			length: Hu,
			...Yu(o) ? {
				draw: 1,
				ease: "linear"
			} : {}
		};
	}, s = {
		...t,
		marks: t.marks.map(o)
	}, c = new Map(s.marks.filter((e) => e.note).map((e) => [e.key, e])), l = (e) => ({
		...e,
		opacity: 0,
		...e.kind === "text" ? { late: !1 } : {},
		...e.kind === "segment" && e.draw !== void 0 ? {
			draw: 0,
			opacity: 1
		} : {}
	}), u = e.marks.filter((e) => !c.has(e.key));
	return [{
		...e,
		marks: [...u, ...[...c.values()].map(l)]
	}, s];
}, nd = .048, rd = .096, id = (e) => e.kind === "run" ? e.bottoms ? "area" : "line" : e.kind === "point" ? "point" : e.kind === "text" && e.frame ? e.key.startsWith("name|") ? "name" : null : e.kind === "text" ? "number" : null, ad = (e, t, n) => {
	let r = t.marks.reduce((e, t) => Math.max(e, t.row + 1), 1), i = Math.max(r - 1, 1) * (n.stagger / n.duration), a = n.fade / n.duration, o = (e) => e * (n.stagger / n.duration), s = t.marks.map((e) => {
		let t = id(e);
		return t === "line" || t === "area" ? {
			...e,
			length: i,
			ease: "linear"
		} : t === "point" || t === "name" ? {
			...e,
			delay: o(e.row) + nd,
			length: a,
			ease: "ease"
		} : t === "number" ? {
			...e,
			delay: o(e.row) + rd,
			length: a,
			ease: "ease"
		} : e;
	}), c = new Map(t.marks.map((e) => [e.key, e])), l = e.marks.map((e) => {
		let t = c.get(e.key), n = t && id(t);
		return !t || !n || n === "name" ? e : t.kind === "run" && n === "line" ? {
			...t,
			reveal: 0
		} : {
			...t,
			opacity: 0
		};
	});
	return [{
		...e,
		marks: l
	}, {
		...t,
		marks: s
	}];
}, od = "cubic-bezier(0.3, 0.3, 0.6, 1)", sd = (e, t, n = 1) => {
	if (!t || e + t < n - 1e-4) return {
		start: e,
		span: t,
		easing: "linear"
	};
	let r = Math.min(t, .1), i = (t + r) / t / 3;
	return {
		start: e,
		span: t + r,
		easing: `cubic-bezier(0.33, ${i.toFixed(3)}, 0.67, 1)`
	};
}, cd = (e, t) => {
	let n = Number.parseFloat(e);
	return Number.isFinite(n) ? e.trim().endsWith("ms") ? n : n * 1e3 : t;
}, ld = (e) => {
	let t = getComputedStyle(e), n = (e) => W(t, e), r = Number.parseFloat(n("--tablechart-animation-speed")) || 1, i = Number.parseFloat(n("--tablechart-animation-stagger")), a = Number.parseFloat(n("--tablechart-animation-waterfall-factor"));
	return {
		element: cd(n("--tablechart-animation-element-duration"), 400) / r,
		most: cd(n("--tablechart-animation-max"), 2e3) / r,
		least: cd(n("--tablechart-animation-min"), 500) / r,
		ratio: Number.isFinite(i) ? i : .25,
		waterfall: Number.isFinite(a) ? a : void 0,
		speed: r,
		ease: n("--tablechart-animation-ease") || "ease-in-out"
	};
}, ud = (e, t) => {
	let { element: n, most: r, least: i, ratio: a } = e, o = Math.max(t - 1, 0), s = Math.min(Math.max(n, i / (1 + o * a)), r);
	return {
		duration: s,
		stagger: o ? Math.min(a * s, Math.max(0, (r - s) / o)) : 0
	};
}, dd = (e) => {
	let { element: t, most: n, speed: r } = e, i = Math.min(t, n / 4, 600 / r);
	return {
		duration: Math.min(t * 1.6, n - i),
		stagger: 0
	};
}, fd = (e, t) => {
	let { duration: n } = dd(e), r = Math.max(n, e.least);
	return {
		duration: r,
		stagger: r / Math.max(t - 1, 1),
		fade: md(e, e.element)
	};
}, pd = (e, t) => {
	let { element: n } = e, r = fd(e, t).duration;
	return {
		duration: n,
		stagger: Math.min(n, r / Math.max(t, 1)),
		fade: md(e, n)
	};
}, md = (e, t) => Math.min(t, e.most / 4, 600 / e.speed), hd = 2 * Math.PI, gd = .5, _d = (e) => Number(e.key.split("|")[1]), vd = (e, t) => {
	let n = e.marks.filter((e) => e.kind === "arc" && e.key.startsWith("slice|")), { duration: r, stagger: i } = ud(t, n.length), a = r + i * Math.max(n.length - 1, 0), o = new Map(n.flatMap((e) => e.kind === "arc" ? [[_d(e), sd(e.start / hd, e.span / hd)]] : [])), s = t.element * gd / a, c = e.marks.map((e) => {
		let t = o.get(_d(e));
		return e.kind === "arc" && t ? {
			...e,
			delay: t.start,
			length: Math.max(t.span, 1e-6),
			ease: t.easing
		} : e.key === "total|0" ? {
			...e,
			delay: .5,
			length: s
		} : t ? {
			...e,
			delay: t.start + t.span,
			length: s
		} : e;
	});
	return [{
		...e,
		marks: c
	}, {
		duration: a,
		ease: "linear"
	}];
}, yd = 2.4, bd = .6, xd = 1 / 3, Sd = .5, Cd = (e, t, n) => {
	if (n) {
		let n = Math.min(t.element, t.most / 4, 600 / t.speed), r = Math.min(bd * e * t.element, t.most - n);
		return {
			start: (t) => t / e,
			span: 1 / e,
			total: r
		};
	}
	let r = t.ratio * (t.waterfall ?? yd), i = 1 + Math.max(e - 1, 0) * r, a = Math.min(Math.max(t.element, t.least / i), t.most / i), o = a * r, s = a * i;
	return {
		start: (e) => e * o / s,
		span: a / s,
		total: s
	};
}, wd = (e, t) => {
	let n = e?.marks.find((e) => e.key === t);
	return n?.kind === "box" ? n : void 0;
}, Td = (e, t, n, r) => {
	let i = e.marks.reduce((e, t) => t.key.startsWith("bar|") ? Math.max(e, t.row + 1) : e, 1), { start: a, span: o, total: s } = Cd(i, t, n), c = Math.min(t.element * .5, s) / s, l = !!e.value?.across, u = (e) => n ? e === i - 1 ? od : "linear" : t.ease, d = e.marks.map((t) => {
		if (t.key.startsWith("bar|") || t.key.startsWith("border|")) return {
			...t,
			delay: a(t.row),
			length: o,
			ease: u(t.row)
		};
		let n = t.data?.bar ? wd(e, t.data.bar) : void 0, i = u(n?.row ?? t.row);
		return Fu(t, a(t.row), o, n && {
			...n,
			delay: a(n.row),
			length: o,
			ease: i
		}, n && wd(r, n.key), l, i) || (t.key.startsWith("connector|") ? {
			...t,
			delay: a(t.row),
			length: o * xd,
			ease: "linear"
		} : t.key.startsWith("value|") ? {
			...t,
			delay: a(t.row) + o * Sd,
			length: c
		} : t.key.startsWith("name") ? {
			...t,
			delay: a(t.row),
			length: c
		} : t);
	});
	return [{
		...e,
		marks: d
	}, {
		duration: s,
		ease: "linear"
	}];
}, Ed = .25, Dd = (e) => {
	let t = /* @__PURE__ */ new Map(), n = e.value;
	if (!n) return t;
	for (let r of e.marks) {
		if (r.kind !== "box" || !r.key.startsWith("bar|")) continue;
		let [, e, i] = r.key.split("|").map(Number), a = n.atOf(e)(Math.max(0, n.low ?? 0)), [o, s] = (n.across ? [r.x, r.x + r.width] : [r.y, r.y + r.height]).map((e) => Math.abs(e - a)).sort((e, t) => e - t);
		t.set(`${e}|${i}`, [o, s]);
	}
	return t;
}, Od = (e, t) => {
	let n = [...e].filter(([e]) => e.endsWith(`|${t}`)).map(([, e]) => e);
	return n.length ? [Math.min(...n.map(([e]) => e)), Math.max(...n.map(([, e]) => e))] : null;
}, kd = (e, t, n) => {
	let r = Dd(e), i = Math.max(0, ...[...r.values()].map(([, e]) => e));
	if (!i) return null;
	let a = ([e, t]) => ({
		delay: e / i,
		length: Math.max((t - e) / i, 1e-6)
	}), o = e.marks.map((e) => {
		let [t, n, o] = e.key.split("|"), s = r.get(`${n}|${o}`);
		if ((t === "bar" || t === "border") && s) return {
			...e,
			...a(s),
			ease: "linear"
		};
		if (t === "value" && s) return {
			...e,
			delay: s[1] / i,
			length: Ed
		};
		let c = Od(r, e.row);
		if (t === "total" && c) return {
			...e,
			delay: c[1] / i,
			length: Ed
		};
		if (c) {
			let { delay: t, length: n } = a(c), r = Fu(e, t, n);
			if (r) return r;
		}
		return e.kind === "run" ? {
			...e,
			length: 1,
			ease: "linear"
		} : e;
	});
	return [{
		...e,
		marks: o
	}, {
		duration: fd(t, n).duration,
		ease: "linear"
	}];
}, Ad = "http://www.w3.org/2000/svg", jd = {
	dashed: "4 2.5",
	dotted: "0 3",
	"dash-dot": "4 4 0 4"
}, Md = (e, t = 3) => {
	let n = `class="tablechart-sample-point"${e.open ? " data-open" : ""}`, [r, i, a] = [
		t * 1.2,
		t * .88,
		t * 1.3
	];
	return e.shape === "none" ? "" : e.shape === "square" ? `<rect ${n} x="${18 - i}" y="${6 - i}" width="${2 * i}" height="${2 * i}"/>` : e.shape === "diamond" ? `<path ${n} d="M18,${6 - r}L${18 + r},6L18,${6 + r}L${18 - r},6Z"/>` : e.shape === "triangle" ? `<path ${n} d="M18,${6 - a * .75}L${18 + a * .87},${6 + a * .75}L${18 - a * .87},${6 + a * .75}Z"/>` : `<circle ${n} cx="18" cy="6" r="${t}"/>`;
}, Nd = (e) => {
	let t = document.createElementNS(Ad, "svg"), n = e.line === "none";
	t.setAttribute("class", "tablechart-sample"), t.setAttribute("viewBox", n ? "12 0 12 12" : "0 0 36 12"), t.setAttribute("aria-hidden", "true"), t.toggleAttribute("data-alone", n);
	let r = e.line && jd[e.line] ? ` stroke-dasharray="${jd[e.line]}"${e.line === "dash-dot" ? " stroke-dashoffset=\"2\"" : ""}` : "";
	return t.innerHTML = n ? Md(e, 4.2) : `<path class="tablechart-sample-line" d="M0 6H36"${r}/>${Md(e)}`, t;
}, Pd = ({ names: e, samples: t, toggles: n, press: r, keys: i, keyAttribute: a }) => {
	let o = document.createElement("div");
	return o.className = "tablechart-legend", n || (o.setAttribute("aria-hidden", "true"), o.inert = !0), e.forEach((e, s) => {
		let c = document.createElement(n ? "button" : "span"), l = t[s] ?? "box";
		c.dataset.series = String(s + 1), c.style.cssText = Er(s), c.toggleAttribute("data-box", l === "box"), l !== "box" && c.append(Nd(l));
		let u = document.createElement("span");
		u.textContent = e;
		let d = i?.[s];
		d && a && u.setAttribute(a, d), c.append(u), c instanceof HTMLButtonElement && (c.type = "button", c.setAttribute("aria-pressed", "true"), c.addEventListener("click", () => r(s))), o.append(c);
	}), o;
}, Fd = (e, t) => {
	for (let [n, r] of Array.from(e.children).entries()) {
		let e = r.querySelector(":scope > span");
		e && t[n] !== void 0 && e.textContent !== t[n] && (e.textContent = t[n]);
	}
}, Id = (e, t) => {
	let n = Array.from(e.children), r = n.filter((e) => e instanceof HTMLButtonElement).length - t.size === 1;
	n.forEach((e, n) => {
		e instanceof HTMLButtonElement && (e.setAttribute("aria-pressed", String(!t.has(n))), e.toggleAttribute("disabled", r && !t.has(n)));
	});
}, Ld = /* @__PURE__ */ new Map(), Rd = null, zd = (e) => {
	requestAnimationFrame(() => requestAnimationFrame(e));
}, Bd = (e, t) => {
	let n = !1, r = () => {
		n || (n = !0, zd(() => {
			n = !1, e.isConnected && t();
		}));
	};
	Ld.set(e, r), Rd || (Rd = new MutationObserver(() => {
		for (let e of Ld.values()) e();
	}), Rd.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["lang"]
	}));
	let i = ({ target: e }) => (e instanceof Element ? e : e.parentElement)?.closest("[data-chart-total]"), a = new MutationObserver((e) => e.every(i) ? void 0 : r()), o = [d(e), e.querySelector(":scope > .chart-annotations")].filter((e) => !!e);
	for (let e of o) a.observe(e, {
		characterData: !0,
		childList: !0,
		subtree: !0
	});
	return () => {
		a.disconnect(), Ld.delete(e), !Ld.size && Rd && (Rd.disconnect(), Rd = null);
	};
}, Vd = (e, t, n, r, i) => {
	let a = n.lines === "line" ? t.series : t.series.filter((e) => e.chart === "line"), o = $t(e, i) === "step" || r.mode === "set" && !r.keys.length && !t.pinned?.includes(!0);
	return n.sample ? t.series.map((e, t) => n.sample?.(t) ?? "box") : t.series.map((e) => a.includes(e) ? {
		...To(a, a.indexOf(e)),
		...o ? { shape: "none" } : {},
		line: e.line
	} : "box");
}, Hd = (e, t, n, r, i, a) => {
	let o = a.legend === "toggle" ? "toggle" : a.legend ? "" : null, s = e.getAttribute("data-chart-legend") ?? o;
	if (t.series.length < 2 || s === "false" || n.kinds || n.legend === !1 || n.lines && s === null && !r) return null;
	let c = Vd(e, t, n, i, a), l = (e.getAttribute("data-chart-legend-place") ?? a.legendPlace)?.trim();
	return {
		toggles: s === "toggle",
		samples: c,
		place: l === "top" || l === "inside" ? l : "below"
	};
}, Ud = [
	null,
	"dashed",
	"dotted",
	"dash-dot"
], Wd = (e, t, n = null) => {
	let r = e.closest("[data-chart-lines]")?.getAttribute("data-chart-lines"), i = n ?? [];
	try {
		r && (i = JSON.parse(r));
	} catch {
		console.warn("[Tablechart] data-chart-lines needs a JSON list, such as [{\"marker\":\"none\"}].", e);
	}
	return t.map((e, t) => {
		if (!i.length) return {
			...e,
			line: e.line ?? Ud[Math.floor(t / 6) % Ud.length]
		};
		let n = i[t % i.length], r = n.marker || n.open !== void 0 ? [n.marker, n.open ? "open" : "filled"].filter(Boolean).join(" ") : null, a = e.line === null && n.line !== "solid" ? n.line ?? null : e.line;
		return {
			...e,
			marker: e.marker ?? r,
			line: a
		};
	});
}, Gd = (e, t, n) => {
	let r = e.series.flatMap((e, t) => e.chart === "line" ? [t] : []);
	if (!r.length || t.lines) return /* @__PURE__ */ new Set();
	let i = t.mixes ? r.length === e.series.length ? "Every series has data-chart=\"line\", so the chart is a line chart: set data-chart=\"line\" on the figure." : null : `A ${n} chart cannot draw a series as a line.`;
	return i && console.warn(`[Tablechart] ${i}`), i ? /* @__PURE__ */ new Set() : new Set(r);
}, Kd = (e, t, n, r, i) => {
	if (n.lines) return {
		...t,
		series: Wd(e, t.series, i.lines)
	};
	let a = Wd(e, t.series.filter((e, t) => r.has(t)), i.lines), o = 0, s = t.series.map((e, t) => r.has(t) ? a[o++] : {
		...e,
		chart: null
	});
	return {
		...t,
		series: s
	};
}, qd = [
	"top left",
	"top right",
	"bottom left",
	"bottom right"
], Jd = ([e, t, n, r], i) => [
	e - i,
	t - i,
	n + 2 * i,
	r + 2 * i
], Yd = (e, t, [n, r, i, a]) => e >= n && e <= n + i && t >= r && t <= r + a, Xd = (e, t, n) => {
	let [r, i, a, o] = t;
	return [...Array.from({ length: 13 }, (e, t) => r + t / 12 * a), ...e.xs.filter((e) => e >= r && e <= r + a)].some((t) => {
		if (t < e.xs[0] || t > e.xs[e.xs.length - 1]) return !1;
		let r = Ao(e, t);
		if (!e.bottoms) return r >= i - n && r <= i + o + n;
		let a = Ao({
			xs: e.xs,
			tops: e.bottoms
		}, t);
		return Math.max(r, a) >= i && Math.min(r, a) <= i + o;
	});
}, Zd = (e, t, n) => {
	if (!e.opacity) return !1;
	if (e.kind === "box") return hr([
		e.x,
		e.y,
		e.width,
		e.height
	], t);
	if (e.kind === "point") return hr([
		e.x - e.size - 1,
		e.y - e.size - 1,
		2 * e.size + 2,
		2 * e.size + 2
	], t);
	if (e.kind === "run") return Xd(e, t, 2);
	if (e.kind === "text") {
		let [r, i] = n(e);
		return hr([
			e.x - r / 2,
			e.y - i / 2,
			r,
			i
		], t);
	}
	return e.kind === "segment" && !e.span && Array.from({ length: 9 }, (e, t) => t / 8).some((n) => Yd(e.x1 + (e.x2 - e.x1) * n, e.y1 + (e.y2 - e.y1) * n, t));
}, Qd = (e, t, n, r, i) => {
	let a = e.plot;
	if (!a) return null;
	let [o, s] = t, c = {
		left: a.left + n,
		right: a.right - n - o
	}, l = {
		top: n,
		bottom: a.bottom - n - s
	};
	if (o > a.right - a.left - 2 * n || s > a.bottom - 2 * n) return null;
	for (let t of r) {
		let [r, u] = t.split(" "), d = [
			c[u],
			l[r],
			o,
			s
		], f = Jd(d, n / 2);
		if (e.marks.some((e) => Zd(e, f, i))) continue;
		let [p, m, h, g] = Jd(d, n), [_, v] = [Math.max(p, a.left), Math.max(m, 0)], [y, b] = [Math.min(p + h, a.right), Math.min(m + g, a.bottom)];
		return {
			corner: t,
			box: d,
			free: [
				_,
				v,
				y - _,
				b - v
			]
		};
	}
	return null;
}, $d = (e, t) => {
	let [n, r, i, a] = t.free, o = t.corner.endsWith("left"), s = t.corner.startsWith("top"), c = e.marks.map((e) => {
		if (e.kind !== "segment" || !e.span) return e;
		let t = e.y1 === e.y2;
		return t && e.y1 >= r && e.y1 <= r + a ? o ? {
			...e,
			x1: Math.max(e.x1, n + i)
		} : {
			...e,
			x2: Math.min(e.x2, n)
		} : !t && e.x1 >= n && e.x1 <= n + i ? s ? {
			...e,
			y1: Math.max(Math.min(e.y1, e.y2), r + a)
		} : {
			...e,
			y2: Math.min(Math.max(e.y1, e.y2), r)
		} : e;
	});
	return {
		...e,
		marks: c
	};
}, ef = (e, t, n) => {
	let r = null, i = (e) => [H(e.text, n, e.class) * (e.fit ?? 1), V(n, e.class)], a = (n, a) => {
		t.dataset.place = "inside", e.append(t);
		let o = r ? [r.corner, ...qd.filter((e) => e !== r?.corner)] : qd;
		r = Qd(n, ct(t), a, o, i);
	};
	return (n, i, o) => (i && a(n, o.legendInset), r ? (t.dataset.corner = r.corner, t.style.left = `${r.box[0]}px`, t.style.top = `${r.box[1]}px`, $d(n, r)) : (delete t.dataset.place, e.after(t), n));
}, tf = (e) => {
	let t = e.trim();
	if (!t) return [];
	if (!t.startsWith("[")) return [t];
	try {
		let e = JSON.parse(t);
		if (Array.isArray(e)) return e.map((e) => String(e).trim());
	} catch {}
	return [t];
}, nf = (e, t) => {
	let n = t.findIndex(({ name: t }) => t === e);
	if (n >= 0) return n;
	let r = t.findIndex(({ key: t }) => t === e);
	if (r >= 0) return r;
	let i = /^\d+$/.test(e) ? Number(e) : 0;
	return i >= 1 && i <= t.length ? i - 1 : -1;
}, rf = (e, t, n) => {
	let r = n ?? D(e, x(e), t.langattribute).filter((e) => !e.group), i = e.getAttribute("data-chart-highlight");
	if (i === null) return new Set(r.flatMap((e, t) => e.focus ? [t] : []));
	let a = tf(i), o = a.filter((e) => nf(e, r) < 0);
	return o.length && console.warn(`[tablechart] data-chart-highlight: there is no series "${o.join("\", \"")}".`, e), new Set(a.map((e) => nf(e, r)).filter((e) => e >= 0));
}, af = (e, t, n) => [...e].some((e) => !t.has(e)) ? new Set(Array.from({ length: n }, (e, t) => t).filter((t) => !e.has(t))) : /* @__PURE__ */ new Set(), of = (e) => `--_muted-${e + 1}`, sf = (e, t, n) => {
	for (let r = 0; r < n; r++) t.has(r) ? e.style.setProperty(of(r), "1") : e.style.removeProperty(of(r));
}, cf = (e, t) => e.style.getPropertyValue(of(t)) === "1", lf = (e, t) => {
	let n = e.series.flatMap((e, t) => e.axis === "right" ? [t] : []);
	return n.length ? !t.twoAxes || n.length === e.series.length ? (console.warn("[Tablechart] data-axis=\"right\" works on a column, line or area chart with series on both sides."), /* @__PURE__ */ new Set()) : new Set(n) : /* @__PURE__ */ new Set();
}, uf = (e, t, n = !1) => {
	let r = e.getAttribute("data-chart-axis") ?? (t.axis === !0 || n && !t.axis ? "" : t.axis || null);
	return r === null || r === "false" ? null : r === "right" ? "right" : "left";
}, df = (e) => {
	let t = W(e, "--tablechart-value-align");
	return t === "start" || t === "center" || t === "end" ? t : void 0;
}, ff = (e, t) => {
	let n = e.dataset.chartLabels;
	return n === "inside" || n === "outside" ? n : t.labels === "inside" ? "inside" : void 0;
}, pf = (e, t) => {
	let n = e.getAttribute("data-chart-tooltip");
	return n === null ? t.tooltip : n === "false" ? !1 : n === "auto" || n === "crosshair" ? n : !0;
}, mf = !1, hf = (e) => {
	mf = e;
}, gf = () => mf || matchMedia("print").matches || matchMedia("(prefers-reduced-motion: reduce)").matches, _f = "entranceshown", vf = (e) => e.dataset.entrance === "pending" && (getComputedStyle(e).opacity === "0" || e.getAnimations().length > 0), yf = (e) => {
	let t = [];
	for (let n = e; n && n !== document.body; n = n.parentElement) vf(n) && t.push(n);
	return t;
}, bf = (e) => new Promise((t) => {
	let n = () => {
		if (!e.some(vf)) {
			for (let t of e) t.removeEventListener(_f, n);
			r.disconnect(), t();
		}
	}, r = new MutationObserver(() => requestAnimationFrame(n));
	for (let t of e) t.addEventListener(_f, n), r.observe(t, { attributes: !0 });
}), xf = 300, Sf = /* @__PURE__ */ new Map(), Cf = /* @__PURE__ */ new Map(), wf = /* @__PURE__ */ new WeakMap(), Tf = /* @__PURE__ */ new WeakMap(), Ef = (e) => new Promise((t) => setTimeout(t, e)), Df = (e) => {
	let t = W(e, "--tablechart-animation-sequence-delay"), n = Number(t);
	return t !== "" && Number.isFinite(n) ? Math.max(n, 0) : null;
}, Of = (e, t) => {
	let n = Df(e);
	if (n !== null) return n * (Tf.get(t) ?? 0);
	let r = getComputedStyle(e), i = W(r, "--tablechart-animation-sequence-delay"), a = Number.parseFloat(W(r, "--tablechart-animation-speed")) || 1;
	return cd(i, xf) / a;
}, kf = (e, t) => e.figure.compareDocumentPosition(t.figure) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1, Af = async (e) => {
	let t = Cf.get(e) ?? [];
	for (; t.length;) {
		let n = t.shift(), r = wf.get(e), i = performance.now(), a = r ? Math.max(i, r.at + Of(e, r.figure)) : i;
		Tf.delete(n.figure), wf.set(e, {
			figure: n.figure,
			at: a
		}), n.resolve(a - i), t.length && Df(e) && (await Ef(a - i), await new Promise(requestAnimationFrame));
	}
	Cf.delete(e);
}, jf = (e) => {
	let t = (Sf.get(e) ?? []).sort(kf);
	Sf.delete(e);
	let n = Cf.get(e);
	n ? n.push(...t) : (Cf.set(e, t), Af(e));
}, Mf = (e) => e.parentElement?.closest("[data-chart-sequence]") ?? null, Nf = (e, t) => {
	Tf.set(e, t);
}, Pf = (e) => {
	let t = Mf(e);
	return t ? new Promise((n) => {
		let r = Sf.get(t);
		r ? r.push({
			figure: e,
			resolve: n
		}) : (Sf.set(t, [{
			figure: e,
			resolve: n
		}]), requestAnimationFrame(() => jf(t)));
	}) : Promise.resolve(0);
}, Ff = (e, t) => {
	let n = e instanceof HTMLElement ? Number.parseFloat(e.dataset.entranceAt ?? "") : NaN, r = Number.isFinite(n) ? n : t.entrance;
	return Math.min(Math.max(r, 0), 1);
}, If = (e) => new Promise((t) => setTimeout(t, e)), Lf = (e) => {
	let t = e.getAnimations().filter((e) => e instanceof CSSAnimation && e.animationName !== "tablechart-sequence-fallback");
	for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) t.push(...n.getAnimations());
	return t;
}, Rf = (e, t) => Lf(e).reduce((e, n) => {
	let r = n.effect?.getComputedTiming(), i = Number(r?.activeDuration ?? 0);
	if (!r || !Number.isFinite(i)) return e;
	let a = Ff(n.effect.target, t);
	return Math.max(e, Number(r.delay ?? 0) + i * a - Number(n.currentTime ?? 0));
}, 0), zf = (e) => {
	let t = !e.classList.contains("is-shown") && Mf(e) ? e.parentElement : e;
	for (let e = t; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).opacity === "0" && !e.getAnimations().length) return e;
	return null;
}, Bf = (e) => new Promise((t) => {
	let n = ["animationstart", "transitionrun"], r = () => {
		for (let e of n) document.removeEventListener(e, i, !0);
		a.disconnect(), t();
	}, i = (t) => {
		t.target instanceof Node && t.target.contains(e) && r();
	}, a = new MutationObserver(() => {
		(getComputedStyle(e).opacity !== "0" || e.getAnimations().length) && r();
	});
	for (let e of n) document.addEventListener(e, i, !0);
	a.observe(e, {
		attributes: !0,
		attributeFilter: ["class", "style"]
	});
}), Vf = async (e, t) => {
	let n = zf(e);
	n && await Bf(n), await new Promise(requestAnimationFrame);
	let r = Rf(e, t);
	r > 0 && await If(r);
}, Hf = async (e, t) => {
	if (gf()) return;
	let n = yf(e);
	n.length ? await bf(n) : await Vf(e, t);
	let r = await Pf(e);
	r > 0 && await If(r);
}, Uf = [
	255,
	255,
	255
], Wf = [
	0,
	0,
	0
], Gf = (e, t, n, r) => {
	let i = {
		colour: e[0],
		fits: t.map(() => !1),
		count: -1
	};
	for (let a of e) {
		let e = t.map((e) => Z(r, a, e) >= n), o = e.filter(Boolean).length;
		o > i.count && (i = {
			colour: a,
			fits: e,
			count: o
		});
	}
	return i;
}, Kf = (e, t) => {
	let n = Z(t, Uf, e);
	return t === Pa && n >= 4.5 || n > Z(t, Wf, e) ? Uf : Wf;
}, qf = (e, t) => !(e.getAttribute("data-autocontrast") ?? "").split(" ").includes(t), Jf = (e) => {
	let t = [], n = null;
	for (let r = e; r && !n; r = r.parentElement) {
		let { background: e, backgroundColor: i } = r.dataset, a = ya(i || (e && CSS.supports("color", e) ? e : "") || getComputedStyle(r).backgroundColor);
		a[3] >= 1 ? n = a : a[3] > 0 && t.push(a);
	}
	n ??= ba(e, "Canvas");
	for (let e of t.reverse()) n = xa(e, n);
	let r = Sa(n.map(Math.round));
	return e.style.getPropertyValue("--_surface") !== r && (e.style.setProperty("--_surface", r), !0);
}, Yf = (e) => ba(e, "var(--tablechart-surface, var(--_surface, Canvas))"), Xf = (e, t) => {
	let n = t.dataset.over ?? t.dataset.series;
	return e.querySelector(`:is(.tablechart-bar, .tablechart-piece, .tablechart-slice)[data-row="${t.dataset.row}"]${n ? `[data-series="${n}"]` : ""}`);
}, Zf = (e) => [getComputedStyle(e).color, ...[...e.querySelectorAll(".tablechart-bar, .tablechart-piece, .tablechart-slice")].slice(0, 8).map(Qf)].join(), Qf = (e) => {
	let t = e.getAttribute("data-plain");
	if (t) return t;
	let n = getComputedStyle(e);
	return e.classList.contains("tablechart-slice") ? n.stroke : n.fill;
}, $f = (e) => {
	let t = Yf(e).slice(0, 3), n = Na(t) > .179, r = (t, n) => {
		let [r, i, a, o] = ba(e, `var(${t}, transparent)`);
		return o > 0 ? [
			r,
			i,
			a
		] : n;
	}, i = Ia(e), a = Number.parseFloat(getComputedStyle(e).getPropertyValue("--tablechart-value-contrast")) || i.goal, o = ya(getComputedStyle(e).color).slice(0, 3);
	return {
		method: i,
		needed: a,
		onDark: r("--tablechart-value-on-dark", n ? t : o),
		onLight: r("--tablechart-value-on-light", n ? o : t)
	};
}, ep = (e) => {
	let { method: t, needed: n, onDark: r, onLight: i } = $f(e);
	return (e) => {
		let { colour: a, fits: o } = Gf([
			Z(t, r, e) > Z(t, i, e) ? r : i,
			Uf,
			Wf
		], [e], n, t);
		return Sa(o[0] ? a : Kf(e, t));
	};
}, tp = "figure[data-chart]", np = !1, rp = /* @__PURE__ */ new Map(), ip = /* @__PURE__ */ new WeakMap(), ap = (e, t) => {
	rp.set(e, t);
}, op = () => {
	if (np || typeof matchMedia != "function") return;
	np = !0;
	let e = !1, t = !1, n = (n = !1) => {
		t ||= n, !e && (e = !0, requestAnimationFrame(() => {
			e = !1;
			let n = t;
			t = !1;
			for (let e of document.querySelectorAll(tp)) {
				let t = Jf(e), r = Zf(e), i = ip.has(e) && ip.get(e) !== r;
				ip.set(e, r), (t || n || i) && rp.get(e)?.();
			}
		}));
	}, r = (e) => e === document.documentElement || e === document.body || e instanceof Element && !e.closest(tp) && !!e.querySelector(tp);
	matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => n(!0));
	let i = (e) => {
		e.some((e) => r(e.target)) && n();
	}, a = new MutationObserver(i);
	for (let e of [document.documentElement, document.body]) a.observe(e, { attributes: !0 });
	new MutationObserver(i).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["class"],
		subtree: !0
	}), document.addEventListener("transitionend", (e) => {
		e.target instanceof Node && r(e.target) && n();
	});
}, sp = (e) => e.trim().replace(/\s+/g, " "), cp = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), lp = (e, t) => {
	let n = e.cloneNode(!0);
	if (t) for (let e of n.querySelectorAll(t)) e.remove();
	if (!sp(n.textContent ?? "")) return "";
	if (n.childElementCount) return sp(n.innerHTML);
	let r = cp(sp(n.textContent ?? "")), i = e.getAttribute("data-i18n");
	return i ? `<span data-i18n="${cp(i)}">${r}</span>` : r;
}, up = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	"#39": "'",
	nbsp: "\xA0"
}, dp = (e) => e.replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (e, t) => up[t]), fp = [
	"dashed",
	"dotted",
	"long",
	"dashdot"
], pp = (e) => {
	let t = Array.from(e.querySelectorAll(":scope > .chart-annotations > [data-annotation=\"reference\"]")), n = t.map((e) => e.getAttribute("data-line") ?? ""), r = fp.filter((e) => !n.includes(e)), i = 0;
	return t.map((e, t) => {
		let a = e.hasAttribute("data-name"), o = Number(e.getAttribute("data-series"));
		return {
			asked: (e.getAttribute(a ? "data-name" : "data-value") ?? "").trim(),
			byName: a,
			yAxis: e.getAttribute("data-axis")?.trim().toLowerCase() === "y",
			series: o >= 1 ? o - 1 : null,
			look: fp.includes(n[t]) ? n[t] : r[i++] ?? "dashed",
			classes: e.className,
			text: lp(e)
		};
	});
}, mp = (e, t) => e.flatMap((e) => {
	if (t !== void 0 && e.yAxis !== t) return [];
	let n = Number.parseFloat(e.asked);
	return e.byName || !Number.isFinite(n) ? [] : [n];
}), hp = ".tablechart-caption", gp = (e) => (e ?? "").trim().replace(/\s+/g, " "), _p = (e, t) => {
	let n = Number.parseInt(e.getAttribute(t) ?? "", 10);
	return Number.isFinite(n) ? n - 1 : null;
}, vp = (e) => Array.from(e.querySelectorAll(":scope > .chart-annotations > :is([data-annotation=\"trend\"], [data-annotation=\"bracket\"])")).map((e) => {
	let t = Number(e.getAttribute("data-series")), n = Number.parseFloat(e.getAttribute("data-at") ?? ""), r = Number.parseFloat(e.getAttribute("data-years") ?? "");
	return {
		kind: e.getAttribute("data-annotation") === "trend" ? "trend" : "bracket",
		series: t >= 1 ? t - 1 : null,
		from: _p(e, "data-from"),
		to: _p(e, "data-to"),
		at: Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : .5,
		years: Number.isFinite(r) && r > 0 ? r : null,
		classes: e.className,
		text: lp(e, hp),
		caption: gp(e.querySelector(hp)?.textContent ?? null)
	};
}), yp = (e) => ({
	across: e,
	screen: (t, n) => e ? [n, t] : [t, -n],
	reachOf: ([t, n, r, i]) => e ? {
		from: n,
		to: n + i,
		out: t + r,
		inner: t
	} : {
		from: t,
		to: t + r,
		out: -n,
		inner: -(n + i)
	},
	sizeOf: (t, n) => e ? [n, t] : [t, n]
}), bp = (e, t, n, [r, i]) => {
	let [a, o] = e.screen(t, n);
	return [
		a - r / 2,
		o - i / 2,
		r,
		i
	];
}, xp = (e, t, n) => e.reduce((e, r) => r.to > Math.min(t, n) && r.from < Math.max(t, n) ? Math.max(e, r.out) : e, -Infinity), Sp = 10, Cp = 6, wp = 3, Tp = (e, t, n, r) => {
	let i = bp(e, t, n, r.label), a = r.caption && [
		i[0] + i[2] / 2 - r.caption[0] / 2,
		i[1] - wp - r.caption[1],
		...r.caption
	], [o, s] = [Math.min(i[0], a?.[0] ?? i[0]), a?.[1] ?? i[1]], c = Math.max(i[0] + i[2], a ? a[0] + a[2] : 0);
	return {
		label: i,
		caption: a,
		reach: e.reachOf([
			o,
			s,
			c - o,
			i[1] + i[3] - s
		])
	};
}, Ep = (e, t) => Math.max(0, xp(t, e.reach.from, e.reach.to) + 6 - e.reach.inner), Dp = (e, t, n, r, i, a) => {
	let [o, s] = e, c = (e) => Math.max(xp(n, e - 1, e + 1), t) + 6, [l, u] = [c(o), c(s)], d = (e) => l + (e - o) * (u - l) / (s - o || 1), f = Math.min(o, s) - Sp, p = Math.max(o, s) + Sp, m = (e) => Math.min(Math.max(e, f), p), h = n.reduce((e, t) => t.to > f && t.from < p ? Math.max(e, t.out + 6 - Math.min(d(m(t.from)), d(m(t.to)))) : e, 0), g = Math.hypot(s - o, u - l) || 1, [_, v] = [(s - o) / g, (u - l) / g], y = [o - _ * Sp, l + h - v * Sp], b = [s + _ * Sp, u + h + v * Sp], x = (e) => Tp(a, y[0] + (b[0] - y[0]) * r, y[1] + (b[1] - y[1]) * r + e, i), S = Ep(x(0), n);
	return {
		course: {
			from: [y[0], y[1] + S],
			to: [b[0], b[1] + S]
		},
		over: null,
		block: x(S)
	};
}, Op = (e, t, n, r, i) => {
	let [a, o] = e, s = (e) => Math.max(xp(n, e - 1, e + 1), t) + 6, [c, l] = [s(a), s(o)], u = Math.max(c + Cp, l + 9 + Cp, xp(n, a, o) + 6), d = (a + o) / 2, f = Ep(Tp(i, d, u, r), n);
	return {
		course: {
			from: [a, c],
			to: [o, l]
		},
		over: u + f,
		block: Tp(i, d, u + f, r)
	};
}, kp = (e, t, n) => {
	if (e.series !== null) return e.series < t.series.length && !n.off.has(e.series) ? e.series : null;
	let r = t.series.findIndex((e, t) => !n.off.has(t) && !n.lines?.has(t));
	return r < 0 ? null : r;
}, Ap = (e, t, n, r) => {
	if (!t.stacked && !e.grouped) return e.values[n]?.[r] ?? null;
	let i = e.series.flatMap((e, n) => t.off.has(n) || t.lines?.has(n) ? [] : [n]).map((t) => e.values[t][r]).filter((e) => e !== null);
	return i.length ? i.reduce((e, t) => e + t, 0) : null;
}, jp = (e, t) => {
	let [n, r] = [e.from ?? 0, e.to ?? t.names.length - 1], i = (e) => e >= 0 && e < t.names.length;
	return i(n) && i(r) && n !== r ? [n, r] : null;
}, Mp = (e, t, n) => t ? e.kind === "trend" && e.years !== null ? t > 0 && n > 0 ? ((n / t) ** (1 / e.years) - 1) * 100 : null : (n - t) / Math.abs(t) * 100 : null, Np = {
	prefix: "",
	suffix: "%",
	decimals: 0
}, Pp = (e) => (Math.round(e) > 0 ? "+" : "") + U(e, Np), Fp = /* @__PURE__ */ new Set(), Ip = (t, n, r, i, a) => {
	let o = Ee(t);
	if (Number.isNaN(o) || Math.abs(o - n) <= .5 + 1e-9) return;
	let s = `[${e}] An annotation reads ${o}%, but ${r} to ${i}${a.kind === "trend" && a.years !== null ? ` over ${a.years} years` : ""} is ${Number(n.toFixed(2))}%. The chart shows your number.`;
	Fp.has(s) || (Fp.add(s), console.warn(s));
}, Lp = [
	"tablechart-value",
	"tablechart-badge",
	"tablechart-caption"
], Rp = (e, t) => {
	let n = Lp.find((t) => e.class.includes(t)) ?? "tablechart-value", [r, i] = n === "tablechart-badge" ? st(e.text, t) : [H(e.text, t, n) * (e.fit ?? 1), V(t, n) * (e.fit ?? 1)];
	return [
		e.x - r / 2,
		e.y - i / 2,
		r,
		i
	];
}, zp = (e, t) => e.opacity <= 0 || e.into ? null : e.kind === "box" ? e.width > 0 && e.height > 0 ? [
	e.x,
	e.y,
	e.width,
	e.height
] : null : e.kind === "point" ? [
	e.x - e.size,
	e.y - e.size,
	2 * e.size,
	2 * e.size
] : e.kind === "text" && Lp.some((t) => e.class.includes(t)) ? Rp(e, t) : null, Bp = (e, t) => e.marks.flatMap((e) => {
	let n = zp(e, t);
	return n ? [n] : [];
}), Vp = (e, t, n, r) => {
	let i = (e) => e.opacity > 0 && !e.into, a = e.marks.find((e) => i(e) && (e.key === `bar|${n}|${r}` || e.key === `point|${n}|${r}`)) ?? e.marks.find((e) => i(e) && e.kind === "box" && e.source?.row === r);
	if (!a || a.kind !== "box" && a.kind !== "point") return null;
	let [o, s] = a.kind === "box" ? [a.x + a.width / 2, a.y + a.height / 2] : [a.x, a.y];
	return t.across ? s : o;
}, Hp = .42, Up = (e, t, n, r) => ({
	key: e,
	class: t,
	opacity: r,
	data: { kind: n.kind }
}), Wp = 6, Gp = ({ course: e, over: t }) => {
	let [[n, r], [i, a]] = [e.from, e.to];
	if (t !== null) {
		let e = (e, n) => ({
			from: e - 1,
			to: e + 1,
			out: t,
			inner: n
		});
		return [
			e(n, r),
			e(i, a),
			{
				from: Math.min(n, i),
				to: Math.max(n, i),
				out: t + 1,
				inner: t - 1
			}
		];
	}
	let o = Math.max(1, Math.ceil(Math.abs(i - n) / Wp));
	return Array.from({ length: o + 1 }, (e, t) => {
		let [s, c] = [n + (i - n) * t / o, r + (a - r) * t / o];
		return {
			from: s - Wp / 2,
			to: s + Wp / 2,
			out: c + 1,
			inner: c - 1
		};
	});
}, Kp = (e, t, n, r) => {
	let i = Mp(e, t, n);
	return e.text.includes("{value}") ? i === null ? "" : e.text.split("{value}").join(cp(Pp(i))) : (i === null || r.empty || e.kind !== "bracket" && e.years === null || Ip(dp(e.text), i, t, n, e), e.text);
}, qp = (e, { specs: t, data: n, ask: r, layer: i }) => {
	if (!t.length || !e.value) return {
		scene: e,
		overflow: 0
	};
	let a = e.value, o = yp(a.across), s = Bp(e, i).map(o.reachOf), c = +!r.empty, [l, u, d] = [
		[],
		[],
		[]
	], f = -Infinity, p = [...t.entries()].sort(([, e], [, t]) => Number(e.kind === "trend") - Number(t.kind === "trend"));
	for (let [t, m] of p) {
		let p = kp(m, n, r), h = jp(m, n);
		if (p === null || !h) continue;
		let g = h.map((t) => Vp(e, o, p, t)), _ = h.map((e) => Ap(n, r, p, e));
		if (g[0] === null || g[1] === null || _[0] === null || _[1] === null) continue;
		let v = Kp(m, _[0], _[1], r), y = m.caption && v ? m.caption : "", b = {
			label: v ? st(v, i) : [0, 0],
			caption: y ? [H(y, i, "tablechart-caption"), V(i, "tablechart-caption")] : null
		}, x = a.atOf(p)(0), S = a.across ? x : -x, C = m.classes ? ` ${m.classes}` : "", w = g, T = m.kind === "trend" ? Dp(w, S, s, m.at, b, o) : Op(w, S, s, b, o), { course: E, block: D } = T, O = o.screen(...E.to), k = Math.hypot(E.to[0] - E.from[0], E.to[1] - E.from[1]) || 1, A = m.kind === "trend" ? [E.to[0] - (E.to[0] - E.from[0]) * 9 / k, E.to[1] - (E.to[1] - E.from[1]) * 9 / k] : [E.to[0], E.to[1] + 9], j = o.screen(...A), M = Ec(Up(`${m.kind}|${t}`, `tablechart-line${C}`, m, c), [...o.screen(...E.from), ...j]);
		T.over !== null && (M.bracket = {
			at: a.across ? T.over : -T.over,
			across: a.across
		}), s.push(...Gp(T)), l.push(M), u.push({
			...Ec(Up(`${m.kind}-head|${t}`, `tablechart-head${C}`, m, c), [...j, ...O]),
			arrow: 9 * Hp
		}), v && d.push(Dc(Up(`${m.kind}-label|${t}`, `tablechart-badge${C}`, m, c), v, D.label, r.empty)), y && D.caption && d.push({
			...Dc(Up(`${m.kind}-caption|${t}`, `tablechart-caption${C}`, m, c), y, D.caption, r.empty),
			markup: void 0
		}), v && s.push(D.reach), f = Math.max(f, D.reach.out, E.from[1], E.to[1], T.over ?? f);
	}
	let m = [
		...e.marks,
		...l,
		...u,
		...d
	];
	return {
		scene: {
			...e,
			marks: m
		},
		overflow: Math.max(0, Math.ceil(f - (a.across ? e.width : 0)))
	};
}, Jp = (e, t) => {
	let n = Number.parseFloat(e.getAttribute(t) ?? "");
	return Number.isFinite(n) ? n : null;
}, Yp = (e) => {
	let t = getComputedStyle(e), n = /^(\d+(?:\.\d+)?)(px|%|em|rem)$/.exec(W(t, "--tablechart-break-gap"));
	if (!n) return null;
	let r = Number(n[1]);
	if (n[2] === "%") return { share: r / 100 };
	let i = n[2] === "em" ? t.fontSize : n[2] === "rem" ? getComputedStyle(document.documentElement).fontSize : "1";
	return { pixels: r * Number.parseFloat(i) };
}, Xp = (e) => {
	let t = e.querySelector(":scope > .chart-annotations > [data-annotation=\"axis-break\"]");
	return t ? {
		from: Jp(t, "data-from") ?? Jp(t, "data-at"),
		to: Jp(t, "data-to"),
		size: t.getAttribute("data-size"),
		zigzag: t.getAttribute("data-mark") === "zigzag"
	} : null;
}, Zp = .09, Qp = .3, $p = 10, em = 8, tm = 6, nm = "break", rm = 1e5, im = (e, t, n, [r, i, a, o], s, c, l = !1, u) => [!0, !1].map((d) => ({
	kind: "segment",
	key: `${d ? "break-band" : "break"}|${e}`,
	class: d ? l ? "tablechart-mask-off" : "tablechart-break-band" : "tablechart-break",
	style: "",
	row: t,
	opacity: n,
	x1: r,
	y1: i,
	x2: a,
	y2: o,
	cut: {
		gap: s,
		zigzag: c,
		band: d
	},
	...d && l ? { into: nm } : {},
	...u && !d ? { data: { bar: u } } : {}
})), am = (e) => [{
	kind: "box",
	key: `${nm}|all`,
	class: "tablechart-mask-on",
	style: "",
	row: 0,
	opacity: 1,
	x: -1e5,
	y: -1e5,
	width: 2 * rm,
	height: 2 * rm,
	into: nm
}, ...e.map((e) => e.kind === "text" || e.into || e.mask || e.key.startsWith("break") ? e : {
	...e,
	mask: nm
})], om = ([e, t, n, r]) => [!0, !1].map((i) => ({
	kind: "segment",
	key: i ? "axis-zigzag-band" : "axis-zigzag",
	class: i ? "tablechart-break-band" : "tablechart-axis tablechart-axis-zigzag",
	style: "",
	row: 0,
	opacity: 1,
	frame: !0,
	x1: e,
	y1: t,
	x2: n,
	y2: r,
	cut: {
		gap: i ? 3 : tm,
		zigzag: !0,
		band: i,
		inline: !0
	}
})), sm = (e, t, n, r) => {
	let i = n ? e.height : e.width, a = i * Zp, o = r ? 0 : (i + 2 * a) * Qp;
	return n ? [
		t - o / 2,
		e.y - a,
		t + o / 2,
		e.y + e.height + a
	] : [
		e.x - a,
		t + o / 2,
		e.x + e.width + a,
		t - o / 2
	];
}, cm = (e, [t, n], r) => {
	let i = /* @__PURE__ */ new Set();
	return e.marks.filter((e) => {
		if (e.kind !== "box" || e.into || e.opacity <= 0) return !1;
		let [a, o, s] = r ? [
			e.x,
			e.width,
			e.y
		] : [
			e.y,
			e.height,
			e.x
		];
		return a >= Math.min(t, n) || a + o <= Math.max(t, n) || i.has(Math.round(s)) ? !1 : (i.add(Math.round(s)), !0);
	});
}, lm = (e, t, n) => {
	let r = e.value, i = e.plot;
	if (!r || !i) return e;
	let { across: a, cut: o } = r, s = r.atOf(0), c = t?.zigzag ?? !1, l = [], u = null;
	if (o) {
		let t = s(o.squeeze.gap), r = t + (a ? o.gap : -o.gap);
		u = (t + r) / 2;
		for (let i of cm(e, [t, r], a)) {
			let e = n.stacked ? `${i.row}` : `${i.source?.series ?? 0}|${i.row}`;
			l.push(...im(e, i.row, i.opacity, sm(i, u, a, c), o.gap, c, !0, i.key));
		}
	}
	let d = r.low ?? 0, f = a ? 0 : i.bottom - s(d), p = !!t && t.from === null && t.to === null || !!n.axis && d > 0 && !n.floats && f >= 20, m = f >= 20 ? s(d) + f / 2 : s(d) + (a ? $p : -10), h = u ?? (p ? m : null);
	if (h !== null && (n.axis || p)) {
		let e = a ? i.bottom : n.axis === "right" ? i.right : i.left, t = em / 2;
		l.push(...om(a ? [
			h - t,
			e,
			h + t,
			e
		] : [
			e,
			h + t,
			e,
			h - t
		]));
	}
	if (!l.length) return e;
	let g = e.marks.findIndex((e) => e.kind === "text"), _ = g < 0 ? e.marks.length : g, v = [
		...e.marks.slice(0, _),
		...l,
		...e.marks.slice(_)
	];
	return {
		...e,
		marks: l.some((e) => e.into) ? am(v) : v
	};
}, um = 1e5, dm = (e, t, n) => {
	let r = e.filter((e) => e.kind === "box" && e.key.startsWith("bar|") && !!t[e.source?.series ?? -1]);
	if (!r.length) return [];
	let [i, a] = [`cover|${n}`, `uncover|${n}`], o = (e, t, n) => ({
		...e,
		key: `${t}|${e.key}`,
		class: `tablechart-mask-${n ? "on" : "off"}`,
		style: "",
		data: void 0,
		source: void 0,
		into: t
	});
	return [
		{
			kind: "box",
			key: `${a}|all`,
			class: "tablechart-mask-on",
			style: "",
			row: 0,
			opacity: 1,
			x: -1e5,
			y: -1e5,
			width: 2 * um,
			height: 2 * um,
			into: a
		},
		...r.map((e) => o(e, a, !1)),
		...r.map((e) => o(e, i, !0))
	];
}, fm = (e, t) => [{
	...e,
	mask: `uncover|${t}`
}, {
	...e,
	key: `${e.key}|cover`,
	data: {
		...e.data,
		kind: "cover"
	},
	mask: `cover|${t}`
}], pm = 24, mm = 6, hm = 16, gm = 8, _m = (e, t, n, r, i) => {
	if (!e.length) return {
		marks: [],
		height: 0
	};
	let a = V(r, "tablechart-badge") * 1.3, o = e.map((e) => ({
		...e,
		width: 30 + st(e.room, r, "reference", !0)[0]
	})), s = [[]];
	for (let e of o) {
		let t = s[s.length - 1], r = t.reduce((e, t) => e + t.width + hm, 0);
		t.length && r + e.width > n ? s.push([e]) : t.push(e);
	}
	return {
		marks: s.flatMap((e, o) => {
			let s = t + gm + a * (o + .5), c = (n - (e.reduce((e, t) => e + t.width, 0) + hm * (e.length - 1))) / 2;
			return e.flatMap((e) => {
				let t = c;
				c += e.width + hm;
				let n = st(e.text, r, "reference", !0)[0], a = e.hidden ? 0 : i;
				return [Ec({
					key: `reference-key|${e.index}`,
					class: `tablechart-reference ${e.classes}`.trim(),
					opacity: a,
					data: { line: e.look }
				}, [
					t,
					s,
					t + pm,
					s
				]), Dc({
					key: `reference-label|${e.index}`,
					class: `tablechart-badge ${e.classes}`.trim(),
					opacity: a,
					data: {
						kind: "reference",
						key: ""
					}
				}, e.text, [
					t + pm + mm,
					s,
					n,
					0
				])];
			});
		}),
		height: gm + a * s.length
	};
}, vm = /\[([^\]<]*)\]/g, ym = (e, t, n) => e.split("{value}").join(cp(t)).replace(vm, (e, t) => n ? "" : t), bm = (e, t) => {
	let n = e.split("{value}").join(cp(t)), r = new RegExp(vm.source).exec(n);
	if (!r) return null;
	let i = n.slice(r.index + r[0].length).replace(vm, "$1");
	return [
		n.slice(0, r.index),
		r[1],
		i
	];
}, xm = (e, t) => e[0] < t[0] + t[2] && t[0] < e[0] + e[2] && e[1] < t[1] + t[3] && t[1] < e[1] + e[3], Sm = (e, t) => {
	let n = e.marks.filter((e) => e.opacity > 0);
	return {
		labels: [],
		values: t,
		points: n.flatMap((e) => e.kind === "point" ? [[
			e.x - e.size - 1,
			e.y - e.size - 1,
			2 * e.size + 2,
			2 * e.size + 2
		]] : []),
		boxes: n.flatMap((e) => e.kind === "box" && !e.into && e.width > 0 && e.height > 0 ? [[
			e.x,
			e.y,
			e.width,
			e.height
		]] : []),
		lines: n.flatMap((e) => e.kind === "run" && !e.bottoms ? [{
			xs: e.xs,
			tops: e.tops,
			gaps: e.gaps
		}] : []),
		bounds: [
			0,
			0,
			e.width,
			e.height
		]
	};
}, Cm = (e, [t, n, r, i]) => e[0] >= t && e[1] >= n && e[0] + e[2] <= t + r && e[1] + e[3] <= n + i, wm = (e, t) => [...t].filter((t) => xm(e, t)).length, Tm = (e, t) => !Cm(e, t.bounds) || wm(e, t.labels) ? Infinity : wm(e, t.values.values()) * 10 + (rs(e, t.lines) ? 5 : 0) + wm(e, t.points) * 5 + wm(e, t.boxes), Em = (e, t) => {
	let n = null, r = Infinity;
	for (let i of e) {
		let e = Tm(i, t);
		if (e < r && ([n, r] = [i, e]), e === 0) break;
	}
	return n;
}, Dm = (e, t, n, [r, i]) => [n - r, t].flatMap((t) => [
	[
		t,
		e - i / 2,
		r,
		i
	],
	[
		t,
		e - i - 4,
		r,
		i
	],
	[
		t,
		e + 4,
		r,
		i
	]
]), Om = (e, [t, n]) => [
	e.x - t / 2,
	e.y - n / 2,
	t,
	n
], km = (e, t, n) => {
	let r = n.reduce((e, t) => e + t, 0);
	if (!r) return null;
	if (e === "mean") return t.reduce((e, t, r) => e + t * n[r], 0) / r;
	let i = t.map((e, t) => [e, n[t]]).sort((e, t) => e[0] - t[0]), a = 0;
	for (let [e, [t, n]] of i.entries()) {
		if (a += n, Math.abs(a - r / 2) < 1e-9 && i[e + 1]) return (t + i[e + 1][0]) / 2;
		if (a > r / 2) return t;
	}
	return null;
}, Am = (e, t, n) => {
	if (e.series !== null && e.series < t.series.length) return e.series;
	let r = t.series.findIndex((e, t) => !n.off.has(t));
	return Math.max(r, 0);
}, jm = (e, t, n) => t.points ? e.yAxis ? t.points.formats.y : t.points.formats.x : t.formats[n] ?? {
	prefix: "",
	suffix: "",
	decimals: 0
}, Mm = (e, t, n) => {
	if (t.points) {
		let { x: r, y: i } = t.points, a = e.yAxis ? i : r;
		return t.names.map((e, o) => r[o] === null || i[o] === null ? null : t.values.some((e, t) => !n.off.has(t) && e[o] !== null) ? a[o] : null);
	}
	let r = t.series.flatMap((e, t) => n.off.has(t) || n.lines?.has(t) ? [] : [t]);
	return t.names.map((i, a) => {
		if (n.stacked || t.grouped) {
			let e = r.map((e) => t.values[e][a]).filter((e) => e !== null);
			return e.length ? e.reduce((e, t) => e + t, 0) : null;
		}
		return t.values[Am(e, t, n)][a];
	});
}, Nm = (e, t, n) => {
	if (e.asked !== "mean" && e.asked !== "median") {
		let t = Number.parseFloat(e.asked);
		return Number.isFinite(t) ? t : null;
	}
	let r = Mm(e, t, n).filter((e) => e !== null);
	return km(e.asked, r, r.map(() => 1));
}, Pm = (e, t, n, r) => {
	let i = n.names.map(Ee);
	if (t.value?.across || i.some(Number.isNaN)) return null;
	let a = Mm(e, n, r).map((e) => e ?? 0), o = Number.parseFloat(e.asked), s = e.asked === "mean" || e.asked === "median" ? km(e.asked, i, a) : Number.isFinite(o) ? o : null, c = s === null ? -1 : i.findIndex((e, t) => e <= s && s <= (i[t + 1] ?? e));
	if (s === null || c < 0) return null;
	let l = (e) => {
		let n = t.marks.find((t) => t.key === `name|${e}`);
		return n?.kind === "text" ? n.x : 0;
	}, [u, d] = [i[c], i[c + 1] ?? i[c]], f = d === u ? 0 : (s - u) / (d - u), [p, m] = [l(c), l(Math.min(c + 1, i.length - 1))];
	return {
		value: s,
		at: p + f * (m - p),
		upright: !0,
		series: Am(e, n, r)
	};
}, Fm = (e, t, n, r) => {
	if (!t.value) return null;
	if (e.byName) return Pm(e, t, n, r);
	let i = Nm(e, n, r), a = Am(e, n, r);
	return i === null ? null : n.points && t.value.atY ? {
		value: i,
		at: e.yAxis ? t.value.atY(i) : t.value.atOf(a)(i),
		upright: !e.yAxis,
		series: a
	} : {
		value: i,
		at: t.value.atOf(a)(i),
		upright: t.value.across,
		series: a
	};
}, Im = (e, t) => e && [e[0], e[1] + t], Lm = (e, t) => e.kind === "box" || e.kind === "point" ? {
	...e,
	y: e.y + t
} : e.kind === "segment" ? {
	...e,
	y1: e.y1 + t,
	y2: e.y2 + t
} : e.kind === "arc" ? {
	...e,
	cy: e.cy + t
} : e.kind === "run" ? {
	...e,
	tops: e.tops.map((e) => e + t),
	bottoms: e.bottoms?.map((e) => e + t) ?? null
} : {
	...e,
	y: e.y + t,
	anchor: Im(e.anchor, t),
	around: Im(e.around, t),
	clip: e.clip && [
		e.clip[0],
		e.clip[1] + t,
		e.clip[2],
		e.clip[3]
	],
	places: e.places?.map((e) => ({
		...e,
		y: e.y + t,
		anchor: Im(e.anchor, t)
	}))
}, Rm = (e, t) => ({
	...e,
	height: e.height + t,
	marks: e.marks.map((e) => Lm(e, t)),
	plot: e.plot && {
		...e.plot,
		top: e.plot.top + t,
		bottom: e.plot.bottom + t
	},
	value: e.value && {
		...e.value,
		...e.value.across ? {} : { atOf: (n) => (r) => e.value.atOf(n)(r) + t },
		...e.value.atY ? { atY: (n) => e.value.atY(n) + t } : {}
	}
}), zm = .5, Bm = (e) => [Math.min(e.line, e.label), Math.max(e.line, e.label)], Vm = (e) => {
	let t = [...e].sort((e, t) => Bm(e)[0] - Bm(t)[0]), n = [], r = -Infinity;
	for (let e of t) {
		let [t, i] = Bm(e);
		n.length && t <= r ? (n[n.length - 1].push(e), r = Math.max(r, i)) : (n.push([e]), r = i);
	}
	return n;
}, Hm = (e) => {
	let t = e.filter((e) => Math.abs(e.label - e.line) > zm), n = /* @__PURE__ */ new Map();
	for (let e of Vm(t)) {
		if (e.length < 2) continue;
		let t = e.filter((e) => e.label < e.line).sort((e, t) => t.line - e.line), r = e.filter((e) => e.label > e.line).sort((e, t) => e.line - t.line);
		for (let [i, a] of [...t, ...r].entries()) n.set(a.index, {
			slot: i,
			count: e.length
		});
	}
	return n;
}, Um = (e, t) => Math.max(t, 4 * (e + 1)), Wm = .2, Gm = .25, Km = (e, t, n, r, i) => {
	if (i && !t.points) return {
		side: "on",
		room: 0
	};
	let a = e.flatMap((e) => {
		if (t.points && !e.yAxis) return [];
		let r = e.byName || !e.text ? null : Nm(e, t, n), i = jm(e, t, Am(e, t, n));
		return r === null ? [] : [ym(e.text, U(r, i), !1)];
	});
	if (a.length < 2) return {
		side: "on",
		room: 0
	};
	let o = Math.max(...a.map((e) => st(e, r)[0])), s = o + Um(a.length, 12);
	return o > n.width * Wm || s > n.width * Gm ? {
		side: "key",
		room: 0
	} : {
		side: "beside",
		room: s
	};
}, qm = (e) => e.start + e.length, Jm = (e, t, n, r) => {
	let i = e.map((e, t) => t).sort((t, n) => e[t].at - e[n].at), a = [], o = (t) => {
		let i = t.members.reduce((t, n) => t + e[n].at, 0) / t.members.length;
		t.start = Math.min(Math.max(i - t.length / 2, n), r - t.length);
	};
	for (let n of i) {
		let r = {
			members: [n],
			start: 0,
			length: e[n].size
		};
		for (o(r), a.push(r); a.length > 1 && qm(a[a.length - 2]) + t > a[a.length - 1].start;) {
			let e = a.pop(), n = a[a.length - 1];
			n.members.push(...e.members), n.length += t + e.length, o(n);
		}
	}
	let s = [];
	for (let n of a) {
		let r = n.start;
		for (let i of n.members) s[i] = r + e[i].size / 2, r += e[i].size + t;
	}
	return s;
}, Ym = .5, Xm = 10, Zm = 6, Qm = 4, $m = 8, eh = (e) => e.map((t, n) => {
	if (!t) return null;
	let r = e.slice(0, n).findIndex((e) => !!e && e.upright === t.upright && Math.abs(e.at - t.at) < Ym);
	return r < 0 ? null : r;
}), th = (e, t, n) => {
	let r = Math.max(n / 2 - $m, 0);
	return Math.min(Math.max(e, t - r), t + r);
}, nh = (e, t, n, r, i) => ({
	...Ec({
		key: `reference|${e}`,
		class: `tablechart-reference ${t.classes}`.trim(),
		opacity: n,
		data: { line: t.look }
	}, r),
	elbow: i
}), rh = (e, t, n, r, i, a) => ({
	...Dc({
		key: `reference-label|${e}`,
		class: `tablechart-badge ${t.classes}`.trim(),
		opacity: i,
		data: { kind: "reference" }
	}, n.text, r, a),
	slides: !0,
	...n.bracket ? {
		bracket: n.bracket,
		open: +!n.met
	} : {}
}), ih = (e, t, n) => {
	let r = bm(e, t);
	if (!r) return;
	let i = st(ym(e, t, !1), n)[0] - st(ym(e, t, !0), n)[0];
	return [...r, Math.max(i, 0)];
}, ah = (e, { specs: t, data: n, ask: r, layer: i, covered: a, side: o }) => {
	if (!t.length || !e.value) return e;
	let s = t.map((t) => Fm(t, e, n, r)), c = eh(s), l = s.map((e, t) => c[t] !== null || c.includes(t)), u = s.map((e, r) => e ? U(e.value, jm(t[r], n, e.series)) : ""), d = s.map((e, n) => e && t[n].text ? ym(t[n].text, u[n], l[n]) : ""), f = (e) => ({
		text: d[e],
		met: l[e],
		bracket: ih(t[e].text, u[e], i)
	}), p = d.map((e) => e ? st(e, i) : [0, 0]), m = (e) => !!d[e] && c[e] === null, h = s.flatMap((e, t) => e?.upright && m(t) ? [t] : []), g = s.flatMap((e, t) => e && !e.upright && m(t) ? [t] : []), _ = (e) => ym(t[e].text, u[e], !1), v = s.flatMap((e, t) => e?.upright && d[t] ? [t] : []), y = new Map(v.map((e) => [e, st(_(e), i)])), b = v.reduce((e, t) => e + y.get(t)[0], 0) + Zm * Math.max(v.length - 1, 0) <= e.width, x = b && h.length ? Math.max(...v.map((e) => y.get(e)[1])) : 0, S = Um(v.length, Xm), C = x ? x + S : 0, w = C ? Rm(e, C) : e, T = C ? s.map((e) => e && !e.upright ? {
		...e,
		at: e.at + C
	} : e) : s, E = w.plot ?? {
		left: 0,
		top: 0,
		right: w.width,
		bottom: w.height
	}, D = +!r.empty, O = [], k = kc(w, i), A = Sm(w, k), j = /* @__PURE__ */ new Set(), M = [], ee = /* @__PURE__ */ new Map(), te = Jm(h.map((e) => ({
		at: T[e]?.at ?? 0,
		size: p[e][0]
	})), Zm, 0, w.width);
	for (let [e, t] of h.entries()) {
		if (!b) continue;
		let [n, r] = p[t];
		ee.set(t, [
			te[e] - n / 2,
			0,
			n,
			r
		]);
	}
	let ne = T.filter((e, t) => e && !e.upright && d[t]).length, re = Jm(g.map((e) => ({
		at: T[e]?.at ?? 0,
		size: p[e][1]
	})), Qm, E.top, E.bottom);
	for (let [e, t] of g.entries()) {
		let n = T[t], [r, i] = p[t];
		if (o === "beside" && ee.set(t, [
			E.right + Um(ne, 12),
			re[e] - i / 2,
			r,
			i
		]), o !== "on") continue;
		let a = Em(Dm(n.at, E.left, E.right, p[t]), A);
		if (a) {
			ee.set(t, a), A.labels.push(a);
			for (let [e, t] of k) xm(a, t) && j.add(e);
		}
	}
	let N = [], ie = [], ae = Um(ne, 12), oe = Hm(g.flatMap((e) => ee.has(e) && o === "beside" ? [{
		index: e,
		line: T[e]?.at ?? 0,
		label: ee.get(e)[1] + ee.get(e)[3] / 2
	}] : [])), se = Hm(h.flatMap((e) => {
		let t = ee.get(e);
		return t ? [{
			index: e,
			line: T[e]?.at ?? 0,
			label: th(T[e]?.at ?? 0, t[0] + t[2] / 2, t[2])
		}] : [];
	}));
	for (let [e, n] of T.entries()) {
		if (!n) continue;
		let i = c[e], a = i === null ? D : 0, s = ee.get(i ?? e);
		d[e] && !s && O.push({
			index: e,
			text: d[e],
			look: t[e].look,
			classes: t[e].classes,
			room: _(e),
			hidden: i !== null
		});
		let l;
		if (n.upright) {
			let r = s && i === null ? s[1] + s[3] : E.top, o = se.get(e), c = s && i === null ? r + (o ? S * (o.slot + 1) / (o.count + 1) : S / 2) : r, u = s && i === null ? th(n.at, s[0] + s[2] / 2, s[2]) : n.at;
			l = nh(e, t[e], a, [
				n.at,
				c,
				n.at,
				E.bottom
			], {
				x: u,
				y: r,
				bend: c,
				upright: !0
			});
		} else {
			let r = o === "beside" && s && i === null, [c, u] = o === "on" && s && i === null && Math.abs(s[1] + s[3] / 2 - n.at) < 1 ? s[0] > E.left ? [E.left, s[0]] : [s[0] + s[2], E.right] : [E.left, E.right], d = oe.get(e), f = E.right + (d ? ae * (d.count - d.slot) / (d.count + 1) : ae / 2), p = r ? {
				x: s[0],
				y: s[1] + s[3] / 2,
				bend: f,
				upright: !1
			} : {
				x: u,
				y: n.at,
				bend: u,
				upright: !1
			};
			l = nh(e, t[e], a, [
				c,
				n.at,
				u,
				n.at
			], p);
		}
		N.push(l), ie.push(e), s && d[e] && M.push(rh(e, t[e], f(e), s, a, !!r.empty));
	}
	let ce = Ac(w.marks, k, j, N), P = N.flatMap((e, t) => dm(w.marks, a[ie[t]] ?? [], ie[t])), le = N.flatMap((e, t) => P.some((e) => e.into === `cover|${ie[t]}`) ? fm(e, ie[t]) : [e]), ue = _m(O, w.height, w.width, i, D);
	return {
		...w,
		height: w.height + ue.height,
		marks: [
			...jc(ce, le),
			...P,
			...M.reverse(),
			...ue.marks
		]
	};
}, oh = (e) => (e ?? "").trim().replace(/\s+/g, " "), sh = (e) => {
	let t = Array.from(e.querySelectorAll(":scope > .chart-annotations > [data-annotation=\"note\"]"));
	if (!t.length && !b(e).length) return [];
	let n = C(e, !1), r = n.flatMap((t, n) => {
		let r = t.note ? S(e, n) : null, i = r ? lp(r) : "";
		return i ? [{
			row: n,
			text: i,
			classes: ""
		}] : [];
	}), i = t.flatMap((e) => {
		let t = lp(e);
		if (!t) return [];
		let r = oh(e.getAttribute("data-row")), i = /^\d+$/.test(r) ? Number(r) - 1 : n.findIndex((e) => e.label === r);
		return i < 0 || i >= n.length ? (console.warn(`[tablechart] A note is for row "${r}", which is not there.`), []) : [{
			row: i,
			text: t,
			classes: e.className
		}];
	});
	return [...r, ...i];
}, ch = 4, lh = (e) => st("Note", e, "note")[1] + ch, uh = !1, dh = (e) => e.kind === "text" && e.class.includes("tablechart-badge") && e.opacity > 0, fh = (e, t, [n, r]) => [t, t + r + ch / 2].flatMap((t) => [
	[
		e - n / 2,
		t,
		n,
		r
	],
	[
		e + ch,
		t,
		n,
		r
	],
	[
		e - ch - n,
		t,
		n,
		r
	]
]), ph = (e, t, n, r) => ({
	key: e,
	class: `${t} ${n.classes}`.trim(),
	row: n.row,
	opacity: r,
	data: { kind: "note" }
}), mh = (e, { specs: t, ask: n, count: r, layer: i, covered: a }) => {
	if (!t.length || !e.value || !e.plot) return e;
	if (e.value.across) return uh || console.warn("[tablechart] A note works on a chart with its rows across, such as a line or column chart."), uh = !0, e;
	let o = e.plot, s = e.value.atOf(0)(0), c = Math.min(Math.max(Number.isFinite(s) ? s : o.bottom, o.top), o.bottom), l = kc(e, i), u = Sm(e, l);
	u.labels.push(...e.marks.filter(dh).map((e) => Om(e, st(e.text, i))));
	let d = /* @__PURE__ */ new Set(), f = [], p = [], m = [];
	for (let [o, s] of t.entries()) {
		let t = e.marks.find((e) => e.key === `name|${s.row}`);
		if (t?.kind !== "text") continue;
		let h = t.x, g = n.empty || Ie(n, r, s.row) ? 0 : 1, _ = fh(h, 0, st(s.text, i, "note")), v = Em(_, u) ?? _[0];
		if (u.labels.push(v), g) for (let [e, t] of l) xm(v, t) && d.add(e);
		let y = v[0] < h && h < v[0] + v[2], b = Ec(ph(`note|${o}`, "tablechart-reference", s, g), [
			h,
			y ? v[1] + v[3] : 0,
			h,
			c
		]), x = dm(e.marks, a[o] ?? [], `note${o}`);
		m.push(...x), f.push(...x.length ? fm(b, `note${o}`) : [b]), p.push(Dc(ph(`note-label|${o}`, "tablechart-badge", s, g), s.text, v, !!n.empty));
	}
	return {
		...e,
		marks: [
			...jc(Ac(e.marks, l, d, f), f),
			...m,
			...p
		]
	};
}, hh = (e, t, n, r, i, a = .05) => {
	let o = e;
	for (let s = 0; a + s * .05 <= 1.001; s++) {
		let c = Math.min(a + s * .05, 1);
		if (o = e.slice(0, 3).map((e, n) => Math.round(e + (t[n] - e) * c)), Z(i, o, n) >= r) break;
	}
	return o;
}, gh = (e, t, n) => {
	let [r, i, a] = [
		e,
		t,
		n
	].map((e) => za(e));
	return (r[0] - i[0]) * (a[0] - i[0]) < 0 ? t : Ba(r.map((e, t) => (e + a[t]) / 2));
}, _h = (e, t, n) => {
	let r = document.createElement("div");
	r.className = "tablechart-value", e.append(r);
	let i = ba(r, "currentColor").slice(0, 3), a = /* @__PURE__ */ new Map(), o = t.map((e, t) => e.map((e, o) => {
		let s = `${t}|${n[o].join(" ")}`;
		if (!a.has(s)) {
			r.className = n[o].join(" "), r.setAttribute("style", K(t));
			let c = ba(r, "var(--_color)").slice(0, 3), l = ya(e).slice(0, 3);
			a.set(s, {
				ink: l,
				through: gh(i, c, l)
			});
		}
		return a.get(s);
	}));
	return r.remove(), o;
}, vh = (e, t, n, r) => {
	if (!qf(e, "textcolor")) return [];
	let i = ep(e), a = document.createElement("span");
	t.append(a);
	let o = !1;
	for (let e = 0; e < r.length; e++) if (r[e].length) {
		o = !0;
		break;
	}
	let s = Array.from({ length: n }, (e, t) => {
		if (a.setAttribute("style", K(t)), !o) return a.className = "", Array(r.length).fill(i(ba(a, "var(--_color)")));
		let n = /* @__PURE__ */ new Map();
		return r.map((e) => {
			let t = e.length ? e.join(" ") : "", r = n.get(t);
			return r === void 0 && (a.className = t, r = i(ba(a, "var(--_color)")), n.set(t, r)), r;
		});
	});
	return a.remove(), s;
}, yh = (e, t, n) => {
	if (!qf(e, "textcolor")) return [];
	let r = Ia(e), i = Yf(e).slice(0, 3), a = ya(getComputedStyle(e).color).slice(0, 3), o = document.createElement("span");
	t.append(o);
	let s = Array.from({ length: n }, (t, n) => {
		o.setAttribute("style", K(n));
		let s = ba(o, "var(--_color)").slice(0, 3);
		return !cf(e, n) && Z(r, s, i) < r.goal ? Sa(hh(s, a, i, r.goal, r)) : "";
	});
	return o.remove(), s;
}, bh = {
	inks: [],
	fills: [],
	text: [],
	surface: [],
	method: null,
	width: 0,
	rule: ""
}, xh = (e, t, n, r, i) => {
	let a = getComputedStyle(e), o = (e) => W(a, `--tablechart-bar-border${e}`);
	if (o("") === "none") return bh;
	let s = Ia(e), c = Yf(e).slice(0, 3), l = ya(a.color).slice(0, 3), u = qf(e, "bordercolor"), d = document.createElement("span");
	t.append(d);
	let f = 0, p = [], m = Array.from({ length: r }, (t, n) => {
		d.setAttribute("style", K(n));
		let r = W(d, "--tablechart-bar-border-color"), a = xa(ba(d, "var(--_color)"), c).slice(0, 3);
		if (p.push(a), i.has(n)) return null;
		let o = u && !cf(e, n) && Z(s, a, c) < s.part, m = r ? ba(d, r).slice(0, 3) : o ? Ha([a], l, c, s) : null;
		return m && (f = Math.max(f, Z(s, xa(m, a), c))), m;
	});
	d.remove();
	let h = Number.parseFloat(o("-width")) || 1;
	return {
		inks: m,
		fills: p,
		text: l,
		surface: c,
		method: s,
		width: h,
		rule: f && u ? Sh(n, c, Math.max(f, s.text), h, e) : ""
	};
}, Sh = (e, t, n, r, i) => {
	let a = document.createElementNS("http://www.w3.org/2000/svg", "line");
	a.setAttribute("class", "tablechart-rule"), e.append(a);
	let o = getComputedStyle(a), s = Number.parseFloat(o.strokeOpacity) * Number.parseFloat(o.opacity), c = hh(t, ya(o.stroke).slice(0, 3), t, n, Ia(i), s), l = Math.max(Number.parseFloat(o.strokeWidth) || 1, r);
	return a.remove(), `--tablechart-baseline-color: ${Sa(c)}; --tablechart-baseline-opacity: 1; --tablechart-baseline-width: ${l}px;`;
}, Ch = (e, t, n, r) => {
	let i = document.createElementNS("http://www.w3.org/2000/svg", "path");
	t.append(i);
	let a = Ia(e), o = Yf(e).slice(0, 3), s = r.map((e) => {
		i.setAttribute("class", `tablechart-reference ${e}`.trim());
		let t = ya(getComputedStyle(i).stroke).slice(0, 3);
		return n.map((e) => {
			let n = Z(a, t, e);
			return n < a.thin && Z(a, o, e) > n;
		});
	});
	return i.remove(), s;
}, wh = 1.5, Th = (e, t) => {
	let n = document.createElementNS("http://www.w3.org/2000/svg", "path");
	n.setAttribute("class", "tablechart-grid"), t.append(n);
	let r = getComputedStyle(n), [i, a, o, s] = ya(r.stroke), c = s * Number.parseFloat(r.strokeOpacity || "1") * Number.parseFloat(r.opacity || "1");
	n.remove();
	let l = Yf(e).slice(0, 3);
	return Z(Pa, xa([
		i,
		a,
		o,
		c
	], l), l) >= wh;
}, Eh = (e) => e.kind === "segment" && e.class === "tablechart-grid" && e.opacity > 0, Dh = (e, t) => {
	let n = e.marks.filter(Eh);
	if (!n.length) return e;
	let r = kc(e, t), i = e.marks.map((e) => {
		let t = e.kind === "text" ? r.get(e.key) : void 0;
		return e.kind !== "text" || !t || e.halo || e.data?.place === "inside" ? e : n.some((e) => wc(t, e)) ? {
			...e,
			halo: 1,
			haloLate: !0
		} : e;
	});
	return {
		...e,
		marks: i
	};
}, Oh = (e, t, n, { count: r, classes: i, boxes: a, lines: o, endNames: s, references: c }) => {
	let l = vh(e, t, r, i), u = a ? xh(e, t, n, r, o) : void 0, d = i.findIndex((e) => !e.length), f = l.map((e) => e[d] ?? "");
	for (let e = 0; e < 12; e++) a && f[e] ? t.style.setProperty(`--_inside-${e + 1}`, f[e]) : t.style.removeProperty(`--_inside-${e + 1}`);
	return {
		inks: l,
		plainInks: f,
		over: a && o.size ? _h(t, l, i) : void 0,
		borders: u,
		nameInks: s ? yh(e, t, r) : [],
		covers: c.length && u?.fills.length ? Ch(e, n, u.fills, c) : [],
		gridHalos: Th(e, n)
	};
}, kh = (e, t) => JSON.stringify([
	e.inks,
	e.over,
	e.borders,
	e.covers,
	e.gridHalos,
	e.nameInks
]) === JSON.stringify([
	t.inks,
	t.over,
	t.borders,
	t.covers,
	t.gridHalos,
	t.nameInks
]), Ah = (e, t, n) => {
	for (let [r, i] of Array.from(e?.children ?? []).entries()) {
		let e = n(r) && t?.inks[r];
		e ? i.style.setProperty("--_border", ta(e)) : i.style.removeProperty("--_border");
	}
}, jh = (e, t, n) => {
	let r = document.createElement("p");
	r.className = s, r.hidden = !0, r.setAttribute("aria-hidden", "true");
	let i = document.createElement("span");
	i.dataset.template = "", i.hidden = !0;
	let a = n.croptext;
	i.textContent = e.dataset.chartCroptext ?? (typeof a == "string" ? a : a[t] ?? a.default ?? "Showing the last {shown} of {rows} rows. The table still contains all rows.");
	let o = e.getAttribute("data-chart-keys");
	return o && n.langattribute && i.setAttribute(n.langattribute, `${o}-crop`), r.append(i, document.createElement("span")), r;
}, Mh = (e, t, n, r) => {
	e.hidden = !n;
	let [i, a] = Array.from(e.children), o = (e) => new Intl.NumberFormat(r.locale).format(e);
	a.textContent = (i.textContent ?? "").replace("{shown}", o(t - n)).replace("{rows}", o(t));
}, Nh = {
	angle: 90,
	distance: 4,
	hold: 300
}, Ph = (e, t) => {
	let n = e.getAttribute("data-chart-touchdrag"), r = t.touchdrag;
	if (n !== null) try {
		r = n.trim() === "" || JSON.parse(n);
	} catch {
		m.log(`data-chart-touchdrag="${n}" is not true, false or an object such as {"angle": 45}.`, e);
	}
	return r === !1 ? null : {
		...Nh,
		...typeof r == "object" ? r : {}
	};
}, Fh = (e, t, n, r, i) => {
	let a = Ph(t, n);
	if (!a) return;
	let o = null, s = null, c = 0, l = () => {
		s = "chart", e.setAttribute("data-dragging", "");
	}, u = () => {
		clearTimeout(c), o = null, s = null, e.removeAttribute("data-dragging");
	};
	e.addEventListener("touchstart", (e) => {
		let t = e.touches[0];
		o = {
			x: t.clientX,
			y: t.clientY
		}, s = e.touches.length > 1 ? "page" : null, clearTimeout(c), !s && a.hold && (c = window.setTimeout(() => {
			!s && o && r() && (l(), i(o.x, o.y));
		}, a.hold));
	}, { passive: !0 }), e.addEventListener("touchmove", (e) => {
		if (o && s !== "page") {
			if (e.touches.length > 1) u(), s = "page";
			else {
				if (s === null) {
					let t = e.touches[0], n = t.clientX - o.x, i = t.clientY - o.y;
					if (Math.hypot(n, i) < a.distance) return;
					clearTimeout(c);
					let u = Math.atan2(Math.abs(i), Math.abs(n)) * 180 / Math.PI;
					(a.angle < 0 ? 90 - u : u) <= Math.abs(a.angle) / 2 && r() ? l() : s = "page";
				}
				s === "chart" && e.cancelable && (e.preventDefault(), e.stopPropagation());
			}
		}
	}, { passive: !1 }), e.addEventListener("touchend", u), e.addEventListener("touchcancel", u);
}, Ih = 300, Lh = 10, Rh = (e) => {
	let t = null;
	return (n) => {
		if (n.type === "pointerdown") return t = {
			x: n.clientX,
			y: n.clientY,
			time: n.timeStamp
		}, null;
		if (n.type === "pointermove") return t && Math.hypot(n.clientX - t.x, n.clientY - t.y) > Lh && (t = null), e.hasAttribute("data-dragging") ? "drag" : null;
		let r = t;
		return t = null, n.type !== "pointerup" || !r ? null : n.timeStamp - r.time < Ih ? "short" : "long";
	};
}, zh = 8, Bh = (e) => e.opacity > 0 && !e.into && e.source?.series !== void 0, Vh = (e, t) => e.marks.filter((e) => e.kind === "run" && Bh(e) && e.xs.length === t), Hh = (e, t) => {
	let n = /* @__PURE__ */ new Map(), r = (e, t) => {
		let r = n.get(e) ?? [];
		r.push(t), n.set(e, r);
	};
	for (let t of e.marks) Bh(t) && t.source?.row !== void 0 && (t.kind === "box" && r(t.source.row, {
		left: t.x,
		top: t.y,
		right: t.x + t.width,
		bottom: t.y + t.height
	}), t.kind === "point" && r(t.source.row, {
		left: t.x - t.size,
		top: t.y - t.size,
		right: t.x + t.size,
		bottom: t.y + t.size
	}));
	for (let n of Vh(e, t)) for (let [e, t] of n.xs.entries()) {
		if (n.gaps[e]) continue;
		let i = n.tops[e];
		r(e, {
			left: t - zh / 2,
			top: i - zh / 2,
			right: t + zh / 2,
			bottom: i + zh / 2
		});
	}
	return n;
}, Uh = (e) => ({
	left: Math.min(...e.map((e) => e.left)),
	top: Math.min(...e.map((e) => e.top)),
	right: Math.max(...e.map((e) => e.right)),
	bottom: Math.max(...e.map((e) => e.bottom))
}), Wh = (e, t) => new Map([...Hh(e, t)].map(([e, t]) => [e, Uh(t)])), Gh = (e, t, n, r, i) => {
	let a = t.plot ?? {
		left: 0,
		top: 0,
		right: t.width,
		bottom: t.height
	};
	if (n < a.left || n > a.right || r < a.top || r > a.bottom) return null;
	let o = i ? r : n, s = null, c = Infinity;
	for (let [t, n] of e) {
		let e = i ? (n.top + n.bottom) / 2 : (n.left + n.right) / 2, r = Math.abs(e - o);
		r < c && (c = r, s = t);
	}
	return s;
}, Kh = (e, t, n) => [...new Map(Vh(e, t).flatMap((e) => e.gaps[n] ? [] : [[e.source?.series ?? 0, e.tops[n]]]))].sort((e, t) => e[1] - t[1]), qh = (e, t) => {
	let n = (e) => t ? e.top + e.bottom : e.left + e.right;
	return [...e].sort((e, t) => n(e[1]) - n(t[1])).map(([e]) => e);
}, Jh = 2 * Math.PI, Yh = 8, Xh = (e) => e.marks.filter((e) => e.kind === "arc" && e.key.startsWith("slice|") && e.span > 0), Zh = (e) => new Map(Xh(e).map((e) => {
	let t = e.start + e.span / 2, [n, r] = [e.cx + Math.sin(t) * e.outer, e.cy - Math.cos(t) * e.outer];
	return [e.source?.series ?? 0, {
		left: n - zh / 2,
		top: r - zh / 2,
		right: n + zh / 2,
		bottom: r + zh / 2
	}];
})), Qh = (e, t, n) => {
	for (let r of Xh(e)) {
		let e = Math.hypot(t - r.cx, n - r.cy);
		if (!(e > r.outer + Yh || e < r.inner - Yh) && (((Math.atan2(t - r.cx, r.cy - n) + Jh) % Jh - r.start) % Jh + Jh) % Jh <= r.span) return r.source?.series ?? null;
	}
	return null;
}, $h = {
	false: "ArrowLeft",
	true: "ArrowUp"
}, eg = {
	false: "ArrowRight",
	true: "ArrowDown"
}, tg = (e, t) => {
	let { figure: n, plot: r } = e;
	r.setAttribute("role", "group"), r.setAttribute("aria-label", e.label);
	let i = () => {
		!e.auto || n.hasAttribute("data-left-out") ? r.tabIndex = 0 : r.removeAttribute("tabindex");
	};
	i(), e.auto && new MutationObserver(i).observe(n, {
		attributes: !0,
		attributeFilter: ["data-left-out"]
	});
	let a = (t) => e.slices ? [...e.areas(t).keys()].sort((e, t) => e - t) : qh(e.areas(t), e.across()), o = null, s = (n, r = null) => {
		let i = e.scene(), a = i && e.areas(i).get(n);
		if (!i || !a) return;
		let s = Kh(i, e.rows, n), [c, l] = s.find((e) => e[0] === r) ?? s[0] ?? [null, a.top];
		o = [n, c], t.show(n, l, a);
	}, c = (t, [n, r], i) => {
		let a = Kh(t, e.rows, n), o = a.findIndex((e) => e[0] === r);
		return a[Math.min(Math.max(o + (i ? 1 : -1), 0), a.length - 1)]?.[0] ?? r;
	};
	r.addEventListener("keydown", (n) => {
		let r = e.scene();
		if (!r || e.moving() || n.altKey || n.ctrlKey || n.metaKey) return;
		if (n.key === "Escape") return o && n.preventDefault(), o = null, t.hide();
		let i = e.across(), l = a(r), u = o ? l.indexOf(o[0]) : -1, d = n.key, f = d === "ArrowUp" || d === "ArrowDown";
		if (o && e.lines && !i && f) s(o[0], c(r, o, d === "ArrowDown"));
		else if (d === "Home" || d === "End") s(l[d === "Home" ? 0 : l.length - 1], o?.[1]);
		else if (d === $h[`${i}`]) s(l[Math.max(0, u < 0 ? l.length - 1 : u - 1)], o?.[1]);
		else if (d === eg[`${i}`]) s(l[Math.min(l.length - 1, u + 1)], o?.[1]);
		else return;
		n.preventDefault();
	}), r.addEventListener("focus", () => {
		if (!r.matches(":focus-visible")) return;
		let t = e.scene(), n = t && a(t)[0];
		o ? s(...o) : n != null && s(n);
	}), r.addEventListener("blur", () => {
		o && t.shown() !== null && t.hide();
	});
}, ng = (e, t, n, r = {
	x: 0,
	y: 0,
	scale: 1
}, i = 2, a = 8, o = 12) => {
	let s = e.getBoundingClientRect(), c = s.width, l = s.height, u = Number.parseFloat(getComputedStyle(e).borderLeftWidth) || 0, d = t.getBoundingClientRect().height / 2 + (i - u) * r.scale, f = o * r.scale, { clientWidth: p, clientHeight: m } = document.documentElement, h = n.top - a, g = m - n.bottom - a, _ = l + d <= h ? !0 : l + d <= g ? !1 : h >= g, v = _ ? n.top - d - l : n.bottom + d, y = n.left + n.width / 2, b = Math.max(a, Math.min(y - c / 2, p - c - a));
	e.style.left = `${(b - r.x) / r.scale}px`, e.style.top = `${(Math.max(a, Math.min(v, m - l - a)) - r.y) / r.scale}px`, e.dataset.side = _ ? "top" : "bottom", t.style.left = `${Math.max(f, Math.min(y - b, c - f)) / r.scale - u}px`;
}, rg = "tablechart-tooltip", ig = [
	"--tablechart-surface",
	"--_surface",
	"--_backdrop",
	"--tablechart-tooltip-surface",
	"--tablechart-tooltip-color",
	"--tablechart-tooltip-border",
	"--tablechart-tooltip-radius",
	"--tablechart-tooltip-padding",
	"--tablechart-tooltip-shadow",
	"--tablechart-series-cap",
	"--tablechart-bar-border-width"
], $ = null, ag, og, sg = null, cg = null, lg = 0, ug = 300, dg = 0, fg = {
	left: 0,
	top: 0,
	scale: 1
}, pg = () => {
	clearTimeout(lg), cancelAnimationFrame(dg), dg = 0, $ && sg && ($.hidden = !0, $.removeAttribute("data-leaving"), $.style.removeProperty("translate"), sg = null, cg = null);
}, mg = () => {
	if (!$ || !sg || dg) return;
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) return pg();
	let e = $, t = sg.plot, n = performance.now();
	e.setAttribute("data-leaving", "");
	let r = (i) => {
		let a = t.getBoundingClientRect();
		e.style.translate = `${(a.left - fg.left) / fg.scale}px ${(a.top - fg.top) / fg.scale}px`, i - n < ug ? dg = requestAnimationFrame(r) : pg();
	};
	dg = requestAnimationFrame(r);
}, hg = () => {
	clearTimeout(lg), lg = window.setTimeout(pg, 120);
}, gg = () => sg, _g = () => cg, vg = (e, t) => t / Number.parseFloat(getComputedStyle(e).width) || 1, yg = (e) => {
	let t = e.tooltipparent;
	return (typeof t == "string" ? document.querySelector(t) : t) ?? document.body;
}, bg = () => {
	let e = document.createElement("div");
	return e.className = rg, e.setAttribute("aria-hidden", "true"), e.hidden = !0, ag = document.createElement("div"), og = document.createElement("div"), og.className = `${rg}-arrow`, e.append(ag, og), document.body.append(e), e.addEventListener("pointerenter", () => clearTimeout(lg)), e.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && hg()), document.addEventListener("pointerdown", (t) => {
		let n = t.target;
		sg && !sg.plot.contains(n) && !e.contains(n) && mg();
	}), window.addEventListener("resize", pg), e;
}, xg = (e, t, n, r, i) => {
	if (clearTimeout(lg), sg?.figure === e.figure && cg === t && !dg) return;
	(dg || sg && sg.figure !== e.figure) && pg(), $ ??= bg(), ag.replaceChildren(...n);
	let a = getComputedStyle(e.figure);
	for (let e of ig) {
		let t = W(a, e);
		t ? $.style.setProperty(e, t) : $.style.removeProperty(e);
	}
	$.style.setProperty("--_color", a.color), $.style.colorScheme = a.colorScheme, $.style.fontFamily = a.fontFamily;
	let o = yg(i);
	$.parentElement !== o && o.append($), sg = e, cg = t, $.hidden = !1, $.style.left = "0px", $.style.top = "0px";
	let s = $.getBoundingClientRect(), c = {
		x: s.left,
		y: s.top,
		scale: vg($, s.width)
	}, l = e.plot.getBoundingClientRect();
	$.style.fontSize = `${Number.parseFloat(a.fontSize) * vg(e.plot, l.width) / c.scale}px`, ng($, og, r, c), fg = {
		left: l.left,
		top: l.top,
		scale: c.scale
	};
}, Sg = (e) => {
	sg?.figure === e && pg();
}, Cg = !1, wg = !0, Tg = NaN, Eg = NaN, Dg = !1, Og = () => Cg, kg = () => !wg, Ag = () => {
	Cg = !1;
}, jg = () => {
	if (Dg) return;
	Dg = !0, document.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (wg = e.screenX !== Tg || e.screenY !== Eg, Tg = e.screenX, Eg = e.screenY, wg && (Cg = !1));
	}, {
		capture: !0,
		passive: !0
	});
	let e = (e) => {
		Cg = !0, e.type === "scroll" ? mg() : e.target.closest?.(".tablechart-plot[tabindex]") || pg();
	};
	document.addEventListener("keydown", e, !0), window.addEventListener("scroll", e, {
		capture: !0,
		passive: !0
	});
}, Mg = (e, t) => {
	let { figure: n, plot: r } = e;
	r.setAttribute("data-hover", ""), r.addEventListener("selectstart", (e) => e.preventDefault()), jg();
	let i = null, a = (t) => {
		let n = e.own?.();
		return i?.scene !== t && (i = {
			scene: t,
			areas: n?.areas ? n.areas(t) : e.slices ? Zh(t) : Wh(t, e.rows)
		}), i.areas;
	}, o = () => t.shown() === null ? void 0 : t.hide(), s = null, c = ([n, r]) => {
		let i = e.scene(), s = i && a(i).get(n);
		return s ? t.show(n, r, s) : o();
	}, l = Rh(r), u = (t, i) => {
		let c = e.scene();
		if (!c || n.hasAttribute("data-waiting")) return null;
		if (e.auto && !n.hasAttribute("data-left-out")) return o(), null;
		let l = r.getBoundingClientRect(), u = vg(r, l.width), [d, f] = [(t - l.left) / u, (i - l.top) / u], p = c.plot ?? {
			left: 0,
			top: 0,
			right: c.width,
			bottom: c.height
		}, m = r.hasAttribute("data-dragging"), h = (e, t, n) => m ? Math.min(Math.max(e, t), n) : e, [g, _] = [h(d, p.left, p.right), h(f, p.top, p.bottom)], v = e.own?.(), y = v?.rowAt ? v.rowAt(c, g, _) : e.slices ? Qh(c, g, _) : Gh(a(c), c, g, _, e.across());
		return s = y === null ? null : [y, f], y !== null && !e.moving() ? [y, f] : (o(), null);
	}, d = (e) => {
		let n = e.pointerType !== "mouse", r = n ? l(e) : null;
		if (n && !r) return;
		if (e.type === "pointerdown" || n) Ag();
		else if (e.type === "pointerup" || kg() || Og()) return;
		if (e.target.closest?.(".tablechart-legend")) return o();
		let i = u(e.clientX, e.clientY);
		if (i !== null) {
			if (n && r !== "drag" && t.shown() === i[0]) return r === "short" ? t.hide() : void 0;
			c(i);
		}
	};
	return tg({
		figure: n,
		plot: r,
		label: e.label,
		auto: e.auto,
		scene: e.scene,
		areas: a,
		rows: e.rows,
		across: e.across,
		lines: e.lines,
		slices: e.slices,
		moving: e.moving
	}, t), r.addEventListener("pointermove", d), r.addEventListener("pointerdown", d), r.addEventListener("pointerup", d), r.addEventListener("pointercancel", (e) => {
		l(e), t.shown() !== null && t.leave();
	}), r.addEventListener("pointerleave", (e) => {
		e.pointerType === "mouse" && (s = null, t.shown() !== null && t.leave());
	}), {
		settled: () => {
			s && !Og() && c(s);
		},
		at: (e, t) => {
			let n = u(e, t);
			n && c(n);
		}
	};
}, Ng = "cross|", Pg = 1, Fg = 4, Ig = "tablechart-crosshair-line", Lg = "tablechart-crosshair-value", Rg = "tablechart-crosshair-name", zg = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.marks) {
		if (r.kind !== "run" || r.opacity <= 0 || r.into || r.source?.series === void 0) continue;
		let e = r;
		e.gaps[t] || e.xs[t] === void 0 || n.has(r.source.series) || n.set(r.source.series, {
			series: r.source.series,
			x: e.xs[t],
			y: e.tops[t]
		});
	}
	for (let r of e.marks) {
		let e = r.source?.series;
		r.kind !== "point" || r.opacity <= 0 || e === void 0 || n.has(e) || r.key !== `point|${e}|${t}` || n.set(e, {
			series: e,
			x: r.x,
			y: r.y
		});
	}
	return [...n.values()];
}, Bg = (e, t, n, r, i, a) => ({
	kind: "segment",
	key: `${Ng}${e}`,
	class: Ig,
	style: "",
	row: t,
	opacity: 1,
	x1: n,
	y1: r,
	x2: i,
	y2: a
}), Vg = (e, { series: t, x: n, y: r }, i) => {
	let a = e.marks.find((e) => e.kind === "point" && e.key === `point|${t}|${i}`);
	return a ? {
		...a,
		key: `${Ng}point|${t}`,
		class: `${a.class} tablechart-crosshair-point`,
		x: n,
		y: r,
		opacity: 1
	} : null;
}, Hg = (e, t, n) => {
	let r = qe(t, n);
	return [H(e, t, n) + .5 * r + 2, 1.2 * r + 2];
}, Ug = (e, t, n, r) => {
	let i = e.map((e, t) => t).sort((t, n) => e[t] - e[n]), a = [...e], o = n + t / 2 - t;
	for (let e of i) a[e] = Math.max(a[e], o + t), o = a[e];
	let s = Math.max(0, o - (r - t / 2));
	return a.map((e) => Math.max(n + t / 2, e - s));
}, Wg = (e, t, n) => e === "left" ? t.left - Pg - n / 2 : e === "right" ? t.right + Pg + n / 2 : t.left + n / 2, Gg = (e, t, n, r) => {
	let i = e.map(({ series: e }) => U(t.data.values[e][t.row] ?? 0, t.data.formats[e])), a = i.map((e) => Hg(e, t.layer, Lg)), o = Math.max(0, ...a.map((e) => e[1])), s = Ug(e.map((e) => e.y), o, 0, r);
	return e.map(({ series: e }, r) => {
		let o = a[r][0], c = Wg(t.axis, n, o), l = `${K(e)} --_ink: ${t.inks[e] || "currentColor"};`;
		return {
			kind: "text",
			key: `${Ng}value|${e}`,
			class: Lg,
			style: l,
			row: t.row,
			opacity: 1,
			x: c,
			y: s[r],
			text: i[r]
		};
	});
}, Kg = (e, t, n) => {
	let r = e.marks.filter((e) => e.kind === "text" && e.key.startsWith("name|")), i = r.find((e) => e.key === `name|${t.row}` && e.opacity > 0) ?? r.find((e) => e.opacity > 0), a = e.plot ?? {
		left: 0,
		top: 0,
		right: e.width,
		bottom: e.height
	}, [o, s] = Hg(t.title, t.layer, Rg), c = Math.min(Math.max(n, o / 2), e.width - o / 2), l = t.touch ? a.top - s / 2 - Fg : i?.y ?? a.bottom + s / 2;
	return {
		name: {
			kind: "text",
			key: `${Ng}name`,
			class: Rg,
			style: `--_text: ${t.text};`,
			row: t.row,
			opacity: 1,
			x: c,
			y: l,
			text: t.title
		},
		covered: new Set(e.marks.flatMap((e) => {
			if (e.kind !== "text" || !e.key.startsWith("name|") || e.opacity <= 0) return [];
			let n = H(e.text, t.layer, "tablechart-name") * (e.fit ?? 1) / 2;
			return e.x + n < c - o / 2 || e.x - n > c + o / 2 || Math.abs(e.y - l) > s ? [] : [e.key];
		}))
	};
}, qg = (e, t) => {
	let n = zg(e, t.row);
	if (!n.length) return e;
	let r = e.plot ?? {
		left: 0,
		top: 0,
		right: e.width,
		bottom: e.height
	}, i = n.reduce((e, n) => Math.abs(n.y - t.near) < Math.abs(e.y - t.near) ? n : e), a = i.x, o = t.touch ? r.top - Fg : r.top, s = [Bg("down", t.row, a, o, a, r.bottom), Bg("across", t.row, r.left, i.y, r.right, i.y)], c = n.flatMap((n) => Vg(e, n, t.row) ?? []), { name: l, covered: u } = Kg(e, t, a), d = e.marks.reduce((e, t, n) => t.class.includes("tablechart-grid") ? n : e, -1), f = e.marks.map((e) => u.has(e.key) ? {
		...e,
		opacity: 0
	} : e);
	return f.splice(d + 1, 0, ...s), {
		...e,
		marks: [
			...f,
			...c,
			...Gg(n, t, r, e.height),
			l
		]
	};
}, Jg = (e, t) => {
	let n = document.createElement("span");
	n.className = "tablechart-probe", n.dataset.series = String(t + 1), n.style.cssText = Er(t), e.append(n);
	let r = W(n, "--_color");
	return n.remove(), r;
}, Yg = ({ layer: e, samples: t, borders: n, bordered: r, legend: i }, a) => {
	let o = r(a) ? n?.inks[a] : void 0, s = (i?.children[a])?.style.getPropertyValue("--_square") || void 0;
	return {
		sample: t[a] ?? "box",
		color: Jg(e, a),
		border: o ? ta(o) : void 0,
		square: s
	};
}, Xg = (e, t, n) => d(e)?.querySelectorAll("tbody tr")[n]?.querySelector("th")?.textContent?.trim() || t.names[n] || "", Zg = ({ figure: e, data: t, off: n, waiting: r, stacked: i, totalLabel: a, keyOf: o, own: s }, c) => {
	let l = t.series.length > 1, u = t.series.flatMap((e, i) => n.has(i) || r?.(i, c) || t.values[i][c] == null ? [] : [i]);
	if (!u.length) return null;
	let d = u.map((e) => ({
		name: l ? t.series[e].name : t.rowGroups?.[c] ?? "",
		value: U(t.values[e][c] ?? 0, t.formats[e]),
		key: l ? o(e) : void 0
	}));
	if (i && d.length > 1) {
		let e = t.stack?.total(t, c, u) ?? u.reduce((e, n) => e + (t.values[n][c] ?? 0), 0);
		d.push({
			name: a,
			value: U(e, t.formats[u[0]])
		});
	}
	let f = S(e, c)?.textContent?.trim() || void 0;
	return {
		title: Xg(e, t, c),
		lines: s ? s(t, c, d) : d,
		note: f
	};
}, Qg = ({ figure: e, data: t, off: n, waiting: r, keyOf: i }, a) => {
	let o = t.values[a]?.[0];
	if (n.has(a) || r?.(a, 0) || o == null) return null;
	let s = t.slices?.rows[a] ?? a, c = d(e)?.querySelectorAll("tbody tr")[s]?.querySelector("th")?.textContent?.trim() || t.series[a].name, l = S(e, s)?.textContent?.trim() || void 0;
	return {
		title: c,
		lines: [{
			name: t.names[0] ?? "",
			value: U(o, t.formats[a]),
			key: i(a)
		}],
		note: l
	};
}, $g = "tablechart-tooltip", e_ = (e) => {
	let t = document.createElement("span");
	return t.className = `${$g}-key`, t.style.setProperty("--_color", e.color), e.sample === "box" ? (t.dataset.key = "box", e.border && t.style.setProperty("--_border", e.border), e.square && t.style.setProperty("--_square", e.square), t) : (t.dataset.key = "line", t.append(Nd(e.sample)), t);
}, t_ = (e, t, n = !1, r) => {
	let i = document.createElement("div");
	i.className = `${$g}-line`, r && i.append(e_(r));
	let a = document.createElement("span");
	if (a.className = `${$g}-${n ? "title" : "name"}`, a.textContent = e, i.append(a), t) {
		e && a.append(":");
		let n = document.createElement("span");
		n.className = `${$g}-value`, n.textContent = t, i.append(n);
	}
	return i;
}, n_ = ({ title: e, lines: t, note: n }) => {
	let r = t.length === 1 && !t[0].name, i = e ? [t_(e, r ? t[0].value : "", !0)] : [], a = r ? [] : t.map((e) => t_(e.name, e.value, !1, e.key)), o = n ? [Object.assign(document.createElement("div"), {
		className: `${$g}-note`,
		textContent: n
	})] : [];
	return [
		...i,
		...a,
		...o
	];
}, r_ = (e, t, n, r) => {
	let i = (e) => {
		let n = t.getBoundingClientRect(), r = vg(t, n.width);
		return new DOMRect(n.left + e.left * r, n.top + e.top * r, (e.right - e.left) * r, (e.bottom - e.top) * r);
	};
	return {
		show: (a, o, s) => {
			let c = r(a);
			c ? xg({
				figure: e,
				plot: t
			}, a, n_(c), i(s), n) : Sg(e);
		},
		hide: () => Sg(e),
		leave: hg,
		shown: () => gg()?.figure === e ? _g() : null
	};
}, i_ = (e, t, n) => {
	let r = null, i = () => {
		r !== null && (r = null, n());
	};
	return document.addEventListener("pointerdown", (t) => {
		e.contains(t.target) || i();
	}), {
		show: (e, n) => {
			r = e, t(e, n);
		},
		hide: i,
		leave: i,
		shown: () => r
	};
}, a_ = (e) => {
	let { figure: t, plot: n, layer: r, config: i, tooltip: a, data: o, move: s } = e;
	if (!a) return null;
	let c = a === "crosshair" && (e.lines || !!e.ownCross()), l = null, u = () => l && s.goal() === l.shown ? l.base : s.goal(), d = !1;
	n.addEventListener("pointerdown", (e) => d = e.pointerType === "touch", { passive: !0 }), n.addEventListener("pointermove", (e) => d = e.pointerType === "touch", { passive: !0 }), n.addEventListener("keydown", () => d = !1);
	let f = c ? i_(n, (n, i) => {
		let a = u();
		if (!a) return;
		let c = {
			data: o,
			row: n,
			near: i,
			layer: r,
			axis: e.axis(),
			inks: e.inks(),
			title: Xg(t, o, n),
			text: getComputedStyle(t).color,
			touch: d
		}, f = e.ownCross();
		l = {
			base: a,
			shown: (typeof f == "function" ? f : qg)(a, c)
		}, s.go(l.shown);
	}, () => {
		l && s.goal() === l.shown && s.go(l.base), l = null;
	}) : r_(t, n, i, (n) => {
		let r = {
			figure: t,
			data: o,
			off: e.off,
			waiting: e.waiting(),
			stacked: e.stacked,
			totalLabel: i.totallabel,
			keyOf: (t) => Yg(e.keys(), t),
			own: e.own()
		}, a = e.ownRows();
		return a?.tip ? a.tip(o, n, {
			off: e.off,
			title: (e) => Xg(t, o, e),
			keyOf: r.keyOf,
			scene: u() ?? void 0
		}) : e.slices ? Qg(r, n) : Zg(r, n);
	}), p = a === "auto", m = Mg({
		figure: t,
		plot: n,
		auto: p,
		scene: u,
		rows: o.names.length,
		across: e.across,
		moving: s.moving,
		label: i.keyslabel,
		lines: c,
		slices: e.slices,
		own: e.ownRows
	}, f);
	return Fh(n, t, i, () => !p || t.hasAttribute("data-left-out"), m.at), m;
}, o_ = {
	"": null,
	deuteranopia: [
		.367322,
		.860646,
		-.227968,
		.280085,
		.672501,
		.047413,
		-.01182,
		.04294,
		.968881
	],
	protanopia: [
		.152286,
		1.052583,
		-.204868,
		.114503,
		.786281,
		.099216,
		-.003882,
		-.048116,
		1.051998
	],
	tritanopia: [
		1.255528,
		-.076749,
		-.178779,
		-.078411,
		.930809,
		.147602,
		.004733,
		.691367,
		.3039
	]
}, s_ = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, c_ = (e, t) => {
	let n = e.slice(0, 3).map(s_);
	return t ? [
		0,
		1,
		2
	].map((e) => Math.min(1, Math.max(0, t[e * 3] * n[0] + t[e * 3 + 1] * n[1] + t[e * 3 + 2] * n[2]))) : n;
}, l_ = ([e, t, n]) => {
	let r = Math.cbrt(.4122214708 * e + .5363325363 * t + .0514459929 * n), i = Math.cbrt(.2119034982 * e + .6806995451 * t + .1073969566 * n), a = Math.cbrt(.0883024619 * e + .2817188376 * t + .6299787005 * n);
	return [
		.2104542553 * r + .793617785 * i - .0040720468 * a,
		1.9779984951 * r - 2.428592205 * i + .4505937099 * a,
		.0259040371 * r + .7827717662 * i - .808675766 * a
	];
}, u_ = (e, t, n) => {
	let r = o_[n] ?? null, [i, a] = [e, t].map((e) => l_(c_(e, r)));
	return Math.hypot(i[0] - a[0], i[1] - a[1], i[2] - a[2]);
}, d_ = .07, f_ = {
	"": "",
	deuteranopia: ", with deuteranopia (red and green)",
	protanopia: ", with protanopia (red and green)",
	tritanopia: ", with tritanopia (blue and yellow)"
}, p_ = (e, t) => {
	let n = Z(Pa, Uf, e) >= Z(Pa, Wf, e) ? Uf : Wf, r = (t) => Z(Pa, xa([...n, t], e), e), i = 1;
	for (let e = .05; e <= 1; e += .05) if (r(e) >= 3) {
		i = Math.round(e * 100) / 100;
		break;
	}
	return {
		contrast: r(t),
		needed: i
	};
}, m_ = 5, h_ = (e) => e.length > m_ ? `${e.slice(0, m_).join("; ")}, and ${e.length - m_} more pairs` : e.join("; "), g_ = (t, n) => {
	let r = Number.parseFloat(getComputedStyle(t).getPropertyValue("--tablechart-pattern-opacity")) || .2, i = [], a = [], o = 3, s = 0;
	for (let [e, t] of n.entries()) for (let c of n.slice(e + 1)) {
		let e = Object.keys(o_).find((e) => u_(t.colour, c.colour, e) < d_);
		if (e === void 0) continue;
		let n = `"${t.name}" and "${c.name}"${f_[e]}`;
		if (!(t.patterned && c.patterned && t.pattern !== c.pattern)) {
			i.push(n);
			continue;
		}
		let l = [t, c].map((e) => p_(e.colour, r)), u = Math.min(...l.map((e) => e.contrast));
		u >= 3 || (a.push(n), o = Math.min(o, u), s = Math.max(s, ...l.map((e) => e.needed)));
	}
	if (!i.length && !a.length) return;
	let c = [`[${e}] Some series look nearly the same.`];
	i.length && c.push(`${h_(i)}. Different patterns tell them apart: data-chart-patterns, with the patterns script.`), a.length && c.push(`${h_(a)}. Their patterns have a contrast of ${o.toFixed(2)}:1 with their colour. Telling them apart by pattern needs 3:1 (WCAG 1.4.11): --tablechart-pattern-opacity of at least ${s}.`), console.warn(c.join("\n"), t);
}, __ = (e, t, n, r) => {
	let i = document.createElement("span");
	t.append(i);
	let a = n.flatMap((t, n) => {
		if (cf(e, n)) return [];
		i.setAttribute("style", K(n));
		let a = r?.[n] ?? "none";
		return [{
			name: t,
			colour: ba(i, "var(--_color)"),
			pattern: a,
			patterned: a !== "none"
		}];
	});
	i.remove(), g_(e, a);
}, v_ = {
	show: (e) => `${(Math.floor(e * 100) / 100).toFixed(2)}:1`,
	need: (e, t) => `${e}:1`,
	partRule: "WCAG 1.4.11",
	textRule: "WCAG 1.4.3"
}, y_ = {
	show: (e) => `Lc ${Math.trunc(e)}`,
	need: (e, t) => `Lc ${t < 0 ? -e : e}`,
	partRule: "APCA",
	textRule: "APCA"
}, b_ = (e) => {
	let t = Ia(e);
	return {
		...t,
		...t === Fa ? y_ : v_
	};
}, x_ = (t, n, r) => {
	let i = b_(t), a = Yf(t).slice(0, 3), o = document.createElement("span");
	n.append(o);
	let s = r.names.map((e, t) => (o.setAttribute("style", K(t)), xa(ba(o, "var(--_color)"), a).slice(0, 3)));
	o.remove();
	let c = (e) => Math.abs(e) < i.part, l = (n, r, a) => console.warn(`[${e}] ${n} a contrast of ${i.show(r)} with ${a}. It needs at least ${i.need(i.part, r)} (${i.partRule}).`, t);
	if (r.names.forEach((e, n) => {
		if (r.patterned[n] || cf(t, n)) return;
		let o = r.borders[n], u = i.measure(o ? xa(o, s[n]) : s[n], a);
		if (!c(u)) return;
		let d = o ? " a border with" : "", f = r.kinds ? `The ${e} have${d}` : r.slices ? `Slice "${e}" has${d}` : r.bars && !r.lines?.has(n) ? `The bars of column "${e}" have${d}` : `Line "${e}" has`;
		l(f, u, "the background");
	}), !r.bars || !r.stacked) return;
	let u = r.names.flatMap((e, t) => r.lines?.has(t) ? [] : [t]);
	u.slice(1).forEach((e, t) => {
		let n = u[t], [o, d] = [n, e].filter((e) => !r.patterned[e]).map((e) => [i.measure(s[e], a), e]).sort((e, t) => Math.abs(e[0]) - Math.abs(t[0]))[0] ?? [];
		o !== void 0 && c(o) && l(`In a stack, the gap between "${r.names[n]}" and "${r.names[e]}" has`, o, `"${r.names[d]}"`);
	});
}, S_ = (e, t, n, r) => {
	let i = e.getAttribute(t), a = n;
	if (i !== null) try {
		a = i.trim() === "" || JSON.parse(i);
	} catch {
		a = !0;
	}
	return typeof a == "boolean" ? a : a[r] !== !1;
}, C_ = (e, t, n) => S_(e, "data-chart-checks", t.checks, n), w_ = (e, n) => {
	let r = t.filter((t) => !S_(e, "data-chart-autocontrast", n.autocontrast, t));
	r.length ? e.setAttribute("data-autocontrast", r.join(" ")) : e.removeAttribute("data-autocontrast");
}, T_ = (t, n, r, i) => {
	let a = b_(t), o = Yf(t), s = document.createElement("div");
	n.append(s);
	let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = (e) => {
		let t = `${e.class}|${e.style}|${e.data?.place ?? ""}`, n = u.get(t);
		if (n) return n;
		s.className = e.class, s.setAttribute("style", e.style), s.toggleAttribute("data-place", !1), e.data?.place && s.setAttribute("data-place", e.data.place), s.textContent = e.text;
		let r = getComputedStyle(s), i = {
			color: r.color,
			needed: a.isLarge(Number.parseFloat(r.fontSize), Number(r.fontWeight)) ? a.large : a.text
		};
		return u.set(t, i), i;
	}, f = /* @__PURE__ */ new Map(), p = (e) => {
		let t = f.get(e);
		if (t) return t;
		s.setAttribute("style", K(e));
		let n = xa(ba(s, "var(--_color)"), o);
		return f.set(e, n), n;
	};
	for (let e of r.marks) {
		if (e.kind !== "text" || !e.opacity || !e.text.trim() || e.source?.series !== void 0 && cf(t, e.source.series)) continue;
		let n = d(e), r = ya(n.color), s = n.needed, u = Number(e.key.split("|")[1]);
		if (pr(e)) {
			if (i.patterned[u]) continue;
			let t = p(u), o = a.measure(xa(r, t), t);
			if (Math.abs(o) >= s) continue;
			let c = l.get(`${n.color}|${t}`) ?? {
				names: [],
				contrast: o,
				needed: s
			};
			c.names.push(`"${i.names[e.row] ?? ""}" ("${e.text}")`), l.set(`${n.color}|${t}`, c);
			continue;
		}
		let f = a.measure(xa(r, o), o);
		if (Math.abs(f) >= s) continue;
		let m = c.get(n.color) ?? {
			names: [],
			contrast: f,
			needed: s
		};
		m.names.push(`"${e.text}"`), c.set(n.color, m);
	}
	s.remove();
	for (let { names: n, contrast: r, needed: i } of c.values()) console.warn(`[${e}] The text ${n.join(", ")} has a contrast of ${a.show(r)} with the background. Text needs at least ${a.need(i, r)} (${a.textRule}).`, t);
	let m = i.stacked ? `${i.shape} part` : i.shape;
	for (let { names: n, contrast: r, needed: i } of l.values()) {
		let o = n.length > 1, s = `${m}${o ? "s" : ""}`;
		console.warn(`[${e}] The text inside the ${s} of ${n.join(", ")} has a contrast of ${a.show(r)} with ${o ? "those" : "that"} ${s}. Text needs at least ${a.need(i, r)} (${a.textRule}).`, t);
	}
}, E_ = (e, t, n, r) => {
	let { names: i, boxes: a, lines: o, stacked: s, patterned: c } = r, l = C_(e, n, "contrast");
	if (l) {
		let n = i.map((e, t) => r.borders?.inks[t] ?? null);
		x_(e, t, {
			names: i,
			bars: a,
			slices: r.shape === "slice",
			kinds: r.kinds,
			lines: o,
			stacked: s,
			borders: n,
			patterned: c
		});
	}
	a && !r.kinds && m.enabled && C_(e, n, "similarcolours") && __(e, t, i, r.patterns);
	let u = !l;
	return (n) => {
		u || (u = !0, T_(e, t, n, {
			names: r.rows,
			shape: r.shape,
			stacked: s,
			patterned: c
		}));
	};
}, D_ = (e) => {
	let t = e.isConnected ? e.getScreenCTM() : null;
	if (!t?.a || !t.d) return;
	let n = window.devicePixelRatio || 1, r = (e, t) => (r) => (Math.round((e * r + t) * n) / n - t) / e;
	return {
		x: r(t.a, t.e),
		y: r(t.d, t.f),
		scale: t.a
	};
}, O_ = "http://www.w3.org/2000/svg", k_ = null, A_ = (e) => {
	k_ = e;
}, j_ = /* @__PURE__ */ new WeakMap(), M_ = 0, N_ = (e, t, n, r) => !k_?.tile || !n.boxes && !n.slices ? null : k_.order(e, r, t.series, n.boxes ?? "slice", t.names.length), P_ = (e, t) => k_?.paper?.(e, t), F_ = (e, t) => (j_.has(e) || j_.set(e, `tf-pattern-${++M_}`), `${j_.get(e)}-${t}`), I_ = (e, t) => {
	let n = document.createElement("span");
	e.append(n);
	let r = Array.from({ length: t }, (e, t) => (n.setAttribute("style", K(t)), Sa(ba(n, "var(--_color)"))));
	return n.remove(), r;
}, L_ = (e, t, n, r, i) => {
	if (!k_?.tile) return;
	let a = I_(n, i.length), o = () => L_(e, t, n, r, i), s = t.querySelector(":scope > defs");
	s?.replaceChildren();
	for (let e of i.keys()) t.style.removeProperty(`--_pattern-${e + 1}`);
	i.forEach((n, i) => {
		if (n === "none") return;
		let c = F_(e, i), l = k_?.tile?.(e, n, a[i], c, o);
		if (!l) return;
		s ??= t.insertBefore(document.createElementNS(O_, "defs"), t.firstChild);
		let u = document.createElementNS(O_, "pattern"), d = {
			id: c,
			patternUnits: "userSpaceOnUse",
			width: String(l.size),
			height: String(l.size),
			viewBox: `0 0 ${l.size} ${l.size}`
		};
		for (let [e, t] of Object.entries(d)) u.setAttribute(e, t);
		u.innerHTML = l.markup, s.append(u), t.style.setProperty(`--_pattern-${i + 1}`, `url("#${c}")`);
		let f = r?.children[i], p = k_?.square?.(e, n, a[i], `${c}-square`, o);
		f && p && f.style.setProperty("--_square", p), f?.toggleAttribute("data-pattern", !!p);
	});
}, R_ = "http://www.w3.org/2000/svg", z_ = (e) => Math.round(e * 100) / 100, B_ = (e, t = {}) => {
	let n = document.createElementNS(R_, e);
	for (let e in t) {
		let r = t[e];
		n.setAttribute(e, String(typeof r == "number" ? z_(r) : r));
	}
	return n;
}, V_ = (e, t, r) => {
	let i = document.createElement("div");
	i.className = o;
	let a = (i) => {
		let a = document.createElement("button");
		a.type = "button", a.className = `tablechart-${i}`, a.dataset.go = i;
		let o = document.createElement("span");
		o.className = "tablechart-control-icon", o.setAttribute("aria-hidden", "true");
		let s = B_("svg", {
			viewBox: "0 0 16 16",
			focusable: "false"
		});
		s.appendChild(B_("path", { d: i === "next" ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5" })), o.appendChild(s);
		let c = document.createElement("span");
		c.className = "tablechart-control-label", c.textContent = e[i];
		let l = t[i];
		l && r && c.setAttribute(r, l);
		let u = document.createElement("span");
		return u.className = n, u.textContent = e.hint, t.hint && r && u.setAttribute(r, t.hint), a.append(...i === "next" ? [
			c,
			u,
			o
		] : [
			o,
			c,
			u
		]), a;
	};
	return i.append(a("previous"), a("next")), i.addEventListener("mousedown", (e) => {
		e.detail > 1 && e.preventDefault();
	}), i;
}, H_ = [
	"axis-break",
	"trend",
	"bracket"
], U_ = (e, t = !1) => {
	let n = e.hasAttribute("data-fragment");
	if (!n && !e.querySelector("[data-fragment]")) return null;
	let r = Array.from(d(e)?.querySelectorAll("tbody tr") ?? []), i = Array.from(d(e)?.querySelector("thead tr:last-child")?.children ?? []).slice(1), a = Array.from(e.querySelectorAll("[data-annotation]")).filter((e) => H_.includes(e.getAttribute("data-annotation") ?? "")), o = (e) => e.hasAttribute("data-fragment"), s = r.map((e) => Array.from(e.querySelectorAll(":scope > td")));
	if (!n && !r.some(o) && !i.some(o) && !s.flat().some(o) && !a.some(o)) return null;
	let c = t ? i.findIndex((e) => e.hasAttribute("data-group") && o(e)) : -1;
	if (t && !n && c < 0) return null;
	let l = [], u = /* @__PURE__ */ new Map(), f = [], p = (e) => {
		let t = e === null ? void 0 : u.get(e);
		return t === void 0 && (t = l.length, l.push(e), f.push(0), e !== null && u.set(e, t)), t;
	}, m = 0, h = ["donut", "pie"].includes(e.getAttribute("data-chart") ?? ""), g = (e) => h && e.getAttribute("data-kind") === "total", _ = t && c < 0 ? p(e.getAttribute("data-fragment-index")) : -1, v = /* @__PURE__ */ new Map(), y = (e) => {
		let t = s[e]?.[c]?.textContent?.trim() ?? "", n = v.get(t) ?? p(null);
		return v.set(t, n), n;
	}, b = r.map((e, r) => {
		if (g(e)) return {
			step: null,
			slot: 0
		};
		let i = c >= 0 ? y(r) : _;
		if (t) return {
			step: i,
			slot: f[i]++
		};
		if (!n && !o(e)) return {
			step: null,
			slot: m++
		};
		let a = p(e.getAttribute("data-fragment-index"));
		return {
			step: a,
			slot: f[a]++
		};
	}), x = Math.max(-1, ...b.map((e) => e.step ?? -1));
	if (x >= 0) for (let [e, t] of r.entries()) g(t) && (b[e] = {
		step: x,
		slot: f[x]++
	});
	let S = i.map((e) => ({ step: o(e) && !t ? p(e.getAttribute("data-fragment-index")) : null })), C = s.map((e) => e.map(() => ({
		step: null,
		slot: 0
	}))), w = Math.max(0, ...s.map((e) => e.length));
	for (let e = 0; e < w; e++) for (let [t, n] of s.entries()) {
		let r = n[e];
		if (!r || !o(r)) continue;
		let i = p(r.getAttribute("data-fragment-index"));
		C[t][e] = {
			step: i,
			slot: f[i]++
		};
	}
	return {
		rows: b,
		series: S,
		cells: C,
		notes: a.map((e) => {
			let t = (t, n) => {
				let r = Number.parseInt(e.getAttribute(t) ?? "", 10);
				return Number.isFinite(r) ? r - 1 : n;
			}, [n, r] = e.getAttribute("data-annotation") === "bracket" ? [t("data-from", 0), t("data-to", b.length - 1)] : [0, b.length - 1], i = null;
			for (let e = Math.min(n, r); e <= Math.max(n, r); e++) for (let t of [b[e]?.step ?? null, ...(C[e] ?? []).map((e) => e.step)]) t !== null && (i === null || t > i) && (i = t);
			let a = S[t("data-series", 0)]?.step ?? null;
			a !== null && (i === null || a > i) && (i = a), o(e) && (i = p(e.getAttribute("data-fragment-index")));
			let s = i === null ? b.length : b.filter((e) => e.step === i).length;
			return {
				step: i,
				after: s
			};
		}),
		count: l.length,
		indexes: l
	};
}, W_ = (e, t, n) => e.cells[n]?.[t]?.step ?? e.series[t]?.step ?? e.rows[n]?.step ?? null, G_ = (e, t, n) => {
	let r = e.cells[n]?.[t];
	return r && r.step !== null ? r.slot : e.series[t]?.step == null ? e.rows[n]?.slot ?? 0 : n;
}, K_ = (e, t) => (n, r) => {
	let i = W_(e, n, r);
	return i !== null && i >= t;
}, q_ = (e, t, n) => {
	let r = e.cells.map((e) => e[t]?.step ?? Infinity), i = e.series[t]?.step ?? Math.min(...r);
	return Number.isFinite(i) && i >= n;
}, J_ = (e, t, n, r, i, a) => {
	let o = tn(e, t) ? U_(e, !!i) : null;
	if (!o) return null;
	let s = 0, c = !1, l = (e, t) => r ? [0, r[e]] : [e, t], u = (e) => {
		if (r) return K_(o, s)(...l(e, 0));
		let t = i?.(e);
		return t ? t.length > 0 && t.every((t) => K_(o, s)(e, t)) : q_(o, e, s);
	};
	e.setAttribute("data-steps", "");
	let d = e.getAttribute("data-chart-keys"), f = {
		previous: t.previouslabel,
		next: t.nextlabel,
		hint: t.stephint
	}, p = t.controls ? V_(f, {
		previous: d && `${d}-previous`,
		next: d && `${d}-next`,
		hint: d && `${d}-step`
	}, t.langattribute) : null, m = Array.from(p?.querySelectorAll("button") ?? []);
	p && e.querySelector(":scope > table")?.before(p);
	let h = () => {
		let [e, t] = m;
		e && (e.disabled = s === 0), t && (t.disabled = s === o.count);
		for (let [e, t] of Array.from(n?.children ?? []).entries()) t.toggleAttribute("data-waiting", u(e));
	}, g = (t) => {
		let n = Math.min(Math.max(Math.round(t), 0), o.count);
		if (n === s) return;
		let r = s;
		s = n, h(), a(r), e.dispatchEvent(new CustomEvent("tablechart:step", {
			bubbles: !0,
			detail: {
				step: s,
				steps: o.count
			}
		}));
	};
	return p?.addEventListener("click", (e) => {
		let t = e.target.closest("button")?.dataset.go;
		t && g(s + (t === "next" ? 1 : -1));
	}), h(), {
		get step() {
			return s;
		},
		count: o.count,
		indexes: o.indexes,
		waiting: () => {
			let e = K_(o, s);
			return c ? void 0 : (t, n) => e(...l(t, n));
		},
		arriving: (e) => (t, n) => {
			let r = W_(o, ...l(t, n));
			return r !== null && r >= e && r < s ? G_(o, ...l(t, n)) : null;
		},
		to: g,
		printing: (e) => {
			c = e;
		}
	};
}, Y_ = (e) => {
	let t = e.split("|"), n = (e) => e && /^\d+$/.test(e) ? Number(e) : null;
	return t[0] === "total" || t[0] === "name" && t[1] !== "end" ? [null, n(t[1])] : t[0] === "name" ? [n(t[2]), null] : [n(t[1]), n(t[2])];
}, X_ = (e) => e.filter((e) => e !== null), Z_ = (e, t, n, r) => {
	let i = (e) => {
		let r = X_(Array.from({ length: n }, (n, r) => t(r, e)));
		return r.length ? Math.max(...r) : null;
	}, a = ([e, n]) => n === null ? null : (e === null ? null : t(e, n)) ?? i(n), o = (n, i) => {
		let a = X_(e.marks.map((e) => e.kind === "point" && Y_(e.key)[0] === i ? t(i, e.row) : null));
		if (!a.length) return n;
		let [o, s] = [Math.min(...a), Math.max(...a)];
		return {
			...n,
			delay: o * r,
			length: (s - o) * r + 1,
			ease: "linear"
		};
	};
	return {
		...e,
		marks: e.marks.map((e) => {
			let t = Y_(e.key);
			if (e.kind === "run" && t[0] !== null) return o(e, t[0]);
			let n = a(t);
			return n === null ? e : {
				...e,
				delay: n * r
			};
		})
	};
}, Q_ = (e, t, n, r) => {
	let i = (e) => Array.from({ length: n }, (e, t) => t).filter((n) => t(e, n) !== null), a = (e, t) => {
		let n = i(e)[0] ?? t;
		return (t - n + +(n > 0)) * r;
	};
	return {
		...e,
		marks: e.marks.map((e) => {
			let [t, n] = Y_(e.key);
			if (t === null) return e;
			let o = i(t);
			if (!o.length) return e;
			if (e.kind === "run") return {
				...e,
				length: Math.max(a(t, o[o.length - 1]), r),
				ease: "linear"
			};
			let s = n ?? (e.key.startsWith("name") ? o[o.length - 1] : null);
			return s === null || !o.includes(s) ? e : {
				...e,
				delay: Math.max(0, a(t, s) - r),
				length: r,
				ease: "ease"
			};
		})
	};
}, $_ = (e, t, n, r, i, a) => {
	let o = n.names.map((e, t) => t), s = n.series.map((e, t) => t);
	if (r) {
		let n = s.flatMap((e) => o.map((n) => t(e, n) ?? -1)), r = ud(a, Math.max(0, ...n) + 1);
		return [Z_(e, t, s.length, r.stagger / r.duration), {
			duration: r.duration,
			ease: a.ease
		}];
	}
	if (i) return [e, {
		duration: dd(a).duration,
		ease: a.ease
	}];
	let c = pd(a, Math.max(1, ...s.map((e) => o.filter((n) => t(e, n) !== null).length)));
	return [Q_(e, t, o.length, c.stagger / c.duration), {
		duration: c.duration,
		ease: a.ease
	}];
}, ev = (e, t, n) => {
	let r = {
		figure: e,
		refresh: n.refresh,
		replay: n.replay,
		reset: n.reset,
		show: n.show,
		hide: n.hide,
		next: () => t?.to(t.step + 1),
		previous: () => t?.to(t.step - 1),
		stepTo: (e) => t?.to(e),
		get step() {
			return t?.step ?? 0;
		},
		get steps() {
			return t?.count ?? 0;
		},
		get stepIndexes() {
			return t?.indexes ?? [];
		},
		destroy: () => {
			n.destroy(), e.tablechart === r && delete e.tablechart;
		}
	};
	return r;
}, tv = 0, nv = (e) => e.hasAttribute("aria-label") || e.hasAttribute("aria-labelledby"), rv = (e) => {
	let t = "";
	for (let n = e.previousSibling; n && (t = (n.textContent ?? "") + t, !t.trim()); n = n.previousSibling);
	return t.trim();
}, iv = (e) => {
	for (let t of e.querySelectorAll("br")) {
		if (t.previousElementSibling?.classList.contains("tablechart-sr") || /[.!?:;,…]$/.test(rv(t))) continue;
		let e = document.createElement("span");
		e.className = n, e.textContent = ". ", t.before(e);
	}
}, av = (e) => {
	let t = e.querySelector(":scope > figcaption");
	if (!t) return;
	iv(t);
	let n = (e) => {
		t.id ||= `tablechart-title-${++tv}`, e.setAttribute("aria-labelledby", t.id);
	};
	nv(e) || n(e);
	let r = d(e);
	r && !nv(r) && !r.querySelector(":scope > caption") && n(r);
}, ov = (e, t, n) => {
	let r = ["aria-labelledby", "aria-label"].find((t) => e.hasAttribute(t));
	!r || e.hasAttribute("role") && e.getAttribute("role") !== "group" || (n ? (e.setAttribute("role", "group"), t.removeAttribute("aria-hidden"), t.setAttribute("role", "img"), t.setAttribute(r, e.getAttribute(r) ?? "")) : (e.removeAttribute("role"), t.setAttribute("aria-hidden", "true"), t.setAttribute("role", "presentation"), t.removeAttribute(r)));
}, sv = [
	"never",
	"auto",
	"print",
	"always"
], cv = (e, t, n) => {
	let r = e.getAttribute(t);
	return r && sv.includes(r) ? r : n;
}, lv = (e, t, n) => {
	let r = cv(e, "data-chart-table", n.table);
	r === "never" ? e.removeAttribute("data-table") : e.setAttribute("data-table", r), e.setAttribute("data-summary", cv(e, "data-chart-summary", n.summary)), e.toggleAttribute("data-long", t.names.length * t.series.length > n.tablelimit);
}, uv = (e, t, { off: n, waiting: r }) => {
	let i = ({ key: e, row: t, source: n, until: r }) => r === void 0 ? [e] : Array.from({ length: r - t + 1 }, (e, r) => `value|${n?.series}|${t + r}`), a = new Set(e.marks.flatMap((e) => e.kind === "text" && e.opacity > 0 ? i(e) : [])), o = (e, i) => t.values[e][i] !== null && !n.has(e) && !r?.(e, i), s = (e, n) => t.values.every((t, r) => r === e || !o(r, n) || !t[n]);
	return t.values.some((e, t) => e.some((e, n) => o(t, n) && !a.has(`value|${t}|${n}`) && !(a.has(`total|${n}`) && s(t, n))));
}, dv = null, fv = /* @__PURE__ */ new Set(), pv = () => dv, mv = (e) => (fv.add(e), () => fv.delete(e)), hv = (e) => {
	let t = e.replace(/\s+/g, " ").trim();
	return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
}, gv = (e) => (e.querySelector(":scope > figcaption")?.textContent ?? "").replace(/\s+/g, " ").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "chart", _v = (e) => {
	let t = d(e);
	return t ? Array.from(t.querySelectorAll("tr")).map((e) => Array.from(e.children).filter((e) => e.tagName === "TH" || e.tagName === "TD")).filter((e) => e.length > 0).map((e) => e.map((e) => hv(e.textContent ?? "")).join(",")).join("\r\n") : "";
}, vv = (e, t) => {
	let n = _v(e);
	if (!n) return;
	let r = new Blob(["﻿" + n], { type: "text/csv;charset=utf-8" }), i = URL.createObjectURL(r), a = document.createElement("a");
	a.href = i, a.download = t ?? `${gv(e)}.csv`, document.body.append(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 0);
}, yv = "http://www.w3.org/2000/svg", bv = [
	"table",
	"csv",
	"svg",
	"plot"
], xv = {
	button: "Chart options",
	showTable: "Show data table",
	hideTable: "Hide data table",
	csv: "Download CSV",
	svg: "Download SVG",
	plot: "Download SVG (chart only)"
}, Sv = (e) => bv.includes(e), Cv = (e, t) => {
	let n = e.getAttribute("data-chart-menu");
	return n === "false" ? [] : n === "" || n === "true" ? [...bv] : n === null ? t.menu === !0 ? [...bv] : Array.isArray(t.menu) ? t.menu.filter(Sv) : [] : n.split(/[\s,]+/).map((e) => e.trim().toLowerCase()).filter(Sv);
}, wv = () => {
	let e = document.createElementNS(yv, "svg");
	e.setAttribute("aria-hidden", "true"), e.setAttribute("viewBox", "0 0 16 16"), e.setAttribute("width", "16"), e.setAttribute("height", "16");
	for (let t of [
		3,
		8,
		13
	]) {
		let n = document.createElementNS(yv, "circle");
		n.setAttribute("cx", String(t)), n.setAttribute("cy", "8"), n.setAttribute("r", "1.4"), e.append(n);
	}
	return e;
}, Tv = (e, t) => {
	let n = !!d(e), r = e.getAttribute("data-table") === "always", i = !!pv();
	return t.filter((e) => e === "table" ? n && !r : e === "csv" ? n : e === "svg" || e === "plot" ? i : !1);
}, Ev = (e, t) => {
	let n = Cv(e, t);
	if (!n.length) return () => {};
	let r = {
		...xv,
		...t.menulabels
	}, i = null, a = null, o = null, s = !1, c = (e = !1) => {
		s && a && o && (s = !1, a.setAttribute("aria-expanded", "false"), o.hidden = !0, e && a.focus());
	}, l = (t) => {
		t === "table" ? e.toggleAttribute("data-menu-table") : t === "csv" ? vv(e) : t === "svg" ? pv()?.downloadSvg(e, void 0, { padding: 12 }) : t === "plot" && pv()?.downloadSvg(e, `${gv(e)}-chart.svg`, {
			title: !1,
			background: !1,
			decorative: !0
		}), c(!0);
	}, u = (t) => t === "table" ? e.hasAttribute("data-menu-table") ? r.hideTable : r.showTable : t === "csv" ? r.csv : t === "svg" ? r.svg : r.plot, d = () => {
		if (!o) return [];
		let t = Tv(e, n).map((e) => {
			let t = document.createElement("button");
			return t.type = "button", t.setAttribute("role", "menuitem"), t.tabIndex = -1, t.dataset.action = e, t.textContent = u(e), t.addEventListener("click", () => l(e)), t;
		});
		return o.replaceChildren(...t), t;
	}, f = (e) => {
		if (!a || !o) return;
		let t = d();
		t.length && (s = !0, a.setAttribute("aria-expanded", "true"), o.hidden = !1, e && t[e === "first" ? 0 : t.length - 1].focus());
	}, p = (e) => {
		s && i && !i.contains(e.target) && c(!1);
	}, m = (e) => {
		if (!s || !o) return;
		let t = Array.from(o.querySelectorAll("[role=\"menuitem\"]"));
		if (!t.length) return;
		if (e.key === "Tab") {
			c(!1);
			return;
		}
		if (e.key === "Escape") {
			e.preventDefault(), c(!0);
			return;
		}
		let n = t.indexOf(document.activeElement);
		e.key === "ArrowDown" ? (e.preventDefault(), t[(n + 1) % t.length].focus()) : e.key === "ArrowUp" ? (e.preventDefault(), t[(n < 0 ? t.length : n) - 1].focus()) : e.key === "Home" ? (e.preventDefault(), t[0].focus()) : e.key === "End" && (e.preventDefault(), t[t.length - 1].focus());
	}, h = () => {
		!i && Tv(e, n).length && (i = document.createElement("div"), i.className = "tablechart-menu", a = document.createElement("button"), a.type = "button", a.className = "tablechart-menu-button", a.setAttribute("aria-haspopup", "menu"), a.setAttribute("aria-expanded", "false"), a.setAttribute("aria-label", r.button), a.append(wv()), o = document.createElement("div"), o.className = "tablechart-menu-list", o.setAttribute("role", "menu"), o.hidden = !0, a.addEventListener("click", (e) => {
			s ? c(!1) : f(e.detail === 0 ? "first" : null);
		}), a.addEventListener("keydown", (e) => {
			s || e.key !== "ArrowDown" && e.key !== "ArrowUp" || (e.preventDefault(), e.stopPropagation(), f(e.key === "ArrowUp" ? "last" : "first"));
		}), i.addEventListener("keydown", m), i.addEventListener("focusout", (e) => {
			s && i && !i.contains(e.relatedTarget) && c(!1);
		}), i.append(a, o), e.setAttribute("data-menu", ""), e.prepend(i), document.addEventListener("click", p));
	};
	h();
	let g = mv(h);
	return () => {
		g(), document.removeEventListener("click", p), i?.remove(), e.removeAttribute("data-menu"), e.removeAttribute("data-menu-table");
	};
}, Dv = /* @__PURE__ */ new WeakMap(), Ov = (e, t) => {
	Dv.set(e, t);
}, kv = (e) => {
	Dv.delete(e);
}, Av = 4, jv = (e) => {
	let t = e.closest("[data-chart-group]");
	if (!t) return null;
	let n = t.getAttribute("data-chart-group"), r = n ? Array.from(document.querySelectorAll(`[data-chart-group="${CSS.escape(n)}"]`)) : [t];
	return {
		figures: r.flatMap((e) => e.matches("figure") ? [e] : Array.from(e.querySelectorAll("figure"))).filter((e) => Dv.has(e)),
		shared: r.some((e) => e.hasAttribute("data-chart-group-scale"))
	};
}, Mv = (e) => Dv.get(e), Nv = (e, t) => {
	let n = e.getBoundingClientRect().top;
	return t.filter((e) => Math.abs(e.getBoundingClientRect().top - n) < Av);
}, Pv = (e) => e.reduce((e, t) => Math.max(e, t), -Infinity), Fv = (e) => {
	let t = jv(e);
	if (!t?.shared || !Dv.has(e) || t.figures.length < 2) return;
	let n = t.figures.flatMap((e) => {
		let t = Mv(e).needs();
		return t ? [{
			one: e,
			needs: t
		}] : [];
	});
	if (n.length < 2) return;
	let r = new Set(Nv(e, t.figures)), i = n.flatMap(({ one: e, needs: t }) => r.has(e) ? [t] : []), a = i.length ? i : n.map(({ needs: e }) => e);
	return {
		low: -Pv(n.map(({ needs: e }) => -e.low)),
		high: Pv(n.map(({ needs: e }) => e.high)),
		plot: Pv(a.map((e) => e.plot)),
		above: Pv(a.map((e) => e.above)),
		below: Pv(a.map((e) => e.below))
	};
}, Iv = (e) => {
	let t = jv(e);
	if (t?.shared) for (let n of t.figures) n !== e && Mv(n).follow();
}, Lv = (e) => Pv(Array.from(e.children).flatMap((e) => getComputedStyle(e).position === "absolute" ? [] : [e.getBoundingClientRect().bottom])), Rv = (e) => {
	let t = jv(e);
	if (!t) return;
	for (let e of t.figures) Mv(e).plot.style.marginBottom = "";
	let n = t.figures.filter((e) => !Mv(e).apart), r = (e) => Mv(e).foot?.() ?? Mv(e).plot.getBoundingClientRect().bottom, i = new Map(n.map((e) => [e, Lv(e) - r(e)])), a = new Map(n.map((e) => [e, Nv(e, n)]));
	for (let e of n) {
		let t = a.get(e) ?? [], n = t.length > 1 ? Pv(t.map((e) => i.get(e) ?? 0)) - (i.get(e) ?? 0) : 0;
		n > .5 && (Mv(e).plot.style.marginBottom = `${Math.round(n * 100) / 100}px`);
	}
}, zv = (e, t, n, r, i = !0) => {
	let a = new IntersectionObserver((e) => {
		let t = e[e.length - 1];
		t.isIntersecting ? t.intersectionRatio >= r && n.inView() : n.outOfView();
	}, { threshold: [0, r] }), o = new IntersectionObserver((e) => e.some((e) => e.isIntersecting) && n.inView(), { rootMargin: "-35% 0px -35% 0px" }), s = t.clientWidth, c = 0, l = () => t.clientWidth > 0 && t.clientWidth !== s, u = new ResizeObserver(() => {
		l() && !c && (c = requestAnimationFrame(() => {
			c = 0, l() && (s = t.clientWidth, n.resized());
		}));
	}), d = (e) => {
		hf(e), n.print(e);
	}, [f, p] = [() => d(!0), () => d(!1)], m = matchMedia("print"), h = (e) => n.paper(e.matches), g = i ? [a, o] : [];
	for (let t of g) t.observe(e);
	return u.observe(t), window.addEventListener("resize", n.scaled), window.addEventListener("beforeprint", f), window.addEventListener("afterprint", p), m.addEventListener("change", h), {
		again: () => {
			for (let t of g) t.unobserve(e), t.observe(e);
		},
		rest: () => {
			for (let t of g) t.unobserve(e);
		},
		stop: () => {
			cancelAnimationFrame(c);
			for (let e of [...g, u]) e.disconnect();
			window.removeEventListener("resize", n.scaled), window.removeEventListener("beforeprint", f), window.removeEventListener("afterprint", p), m.removeEventListener("change", h);
		}
	};
}, Bv = "http://www.w3.org/2000/svg", Vv = 3e3, Hv = (e) => e.marks.filter((e) => e.opacity > 0).length;
ml();
var Uv = (e, t) => {
	let n = getComputedStyle(e).getPropertyValue("--tablechart-type").trim();
	return (t === "column" || t === "bar") && (n === "column" || n === "bar") ? n : t;
}, Wv = (e, t, n) => {
	let r = Tl(e, n.langattribute);
	return t.read ? t.read(e, r) : t.kinds ? Al(e, r, n.langattribute) : t.slices ? El(e, r, n.langattribute) : r;
}, Gv = [
	"rising steps",
	"falling steps",
	"totals"
], Kv = 700, qv = (e, t) => e.length === t.length && e.every((e, n) => e.length === t[n].length && e.every((e, r) => e === t[n][r])), Jv = ({ values: e, points: t }) => t ? [
	...e,
	t.x,
	t.y,
	...t.size ? [t.size] : []
] : e, Yv = 500, Xv = (e, t = u) => {
	e.toggleAttribute("data-huge", f(d(e)) > Yv), e.dispatchEvent(new CustomEvent("tablechart:table", { bubbles: !0 })), av(e), w_(e, t);
	let n = e.getAttribute("data-chart") || "column", r = fl(n);
	if (!r) return console.warn(`[Tablechart] Unknown chart type "${n}" in data-chart.`, e), null;
	let o = fl(Uv(e, n)) ?? r, s = o.build === "rows", c = en(e, t), l = !s && c === "grow", p = !!o.boxes, m = Wv(e, o, t), h = Gd(m, o, n), g = vt(e, Kd(e, m, o, h, t), o, n, e.hasAttribute("data-chart-stack")), _ = g.data, v = g.groups ?? (_.waterfall ? _.series.length : null), y = /* @__PURE__ */ new Set(), b = $t(e, t), x = pp(e), S = mp(x, _.points ? !0 : void 0), C = _.points ? mp(x, !1) : void 0, w = vp(e), T = Xp(e), E = sh(e);
	T && (T.from !== null || T.to !== null) && !o.boxes && console.warn("[tablechart] This kind of chart cannot break its scale.");
	let D = 0, O = xo(e, t), k = document.createElement("div");
	k.className = "tablechart-plot";
	let A = document.createElementNS(Bv, "svg"), j = document.createElement("div");
	j.className = "tablechart-values", k.append(A, j);
	let M = o.minBand ? jh(e, n, t) : null;
	A.setAttribute("aria-hidden", "true"), j.setAttribute("aria-hidden", "true"), A.setAttribute("role", "presentation"), lv(e, m, t);
	let ee = Ev(e, t);
	e.style.setProperty("--_series-count", String(_.series.length));
	let te = Number.parseFloat(e.dataset.chartAspect ?? "");
	te > 0 && e.style.setProperty("--_room", String(te));
	let ne = v === null ? void 0 : _.series, re = rf(e, t, ne), N = af(re, y, _.series.length);
	sf(e, N, _.series.length), Jf(e);
	let ie = o.slices ? "--tablechart-slice-color-end" : "--tablechart-series-color-end";
	e.toggleAttribute("data-series-range", !!getComputedStyle(e).getPropertyValue(ie).trim());
	let ae = lf(_, o), oe = (!!o.stacked || e.hasAttribute("data-chart-stack")) && !ae.size;
	k.toggleAttribute("data-side-by-side", p && !oe && !_.grouped && !_.waterfall && _.series.length - h.size > 1);
	let se = Hd(e, _, o, ae.size > 0, O, t), ce = !!o.lines && _.series.length > 1 && !se, P = _.series.length, le = N_(e, _, o, t), ue = le?.map((t, n) => t === "none" ? null : F_(e, n)), F = {
		inks: [],
		plainInks: [],
		nameInks: [],
		covers: [],
		gridHalos: !1
	}, I = null, de, fe = "", pe = 0, me = () => {
		let e = I?.waiting();
		return e && v !== null ? (t, n) => e(0, n) : e;
	}, he = (n = !1) => ({
		off: y,
		agreed: de,
		muted: N,
		grows: l,
		empty: n,
		hidden: v === null ? void 0 : mt(_, y),
		waiting: me(),
		namesInSequence: (e.getAttribute("data-chart-names-entrance") ?? t.namesEntrance) === "in-sequence",
		stacked: oe,
		smooth: b === "smooth",
		flat: b === "step",
		floats: !!o.floats,
		ringFill: t.ringfill,
		right: ae,
		width: k.clientWidth,
		axis: uf(e, t, o.axis),
		grid: Zt(e, "data-chart-grid", t.grid),
		ticks: Zt(e, "data-chart-ticks", t.ticks),
		inks: F.inks,
		plainInks: F.plainInks,
		overInks: F.over,
		borders: F.borders,
		patterns: ue,
		endNames: ce,
		nameInks: F.nameInks,
		halos: qf(e, "texthalos"),
		lines: h,
		lineHalos: {
			line: qf(e, "linehalos"),
			point: qf(e, "markerhalos")
		},
		valueAlign: df(e),
		labels: ff(e, t),
		pick: O,
		scale: je(e.dataset.chartScaleY ?? e.dataset.chartScale) ?? void 0,
		scaleX: je(e.dataset.chartScaleX) ?? void 0,
		names: e.hasAttribute("data-chart-names") ? e.getAttribute("data-chart-names") !== "false" : t.names,
		ordered: e.hasAttribute("data-chart-ordered"),
		reach: S,
		reachX: C,
		cut: o.boxes && !ae?.size && T ? {
			...T,
			gap: Yp(e)
		} : void 0,
		snap: p ? D_(A) : void 0,
		css: Pn(e),
		aspect: t.aspect,
		barFill: t.barfill
	}), ge = (e) => e, _e = null, ve = () => !y.size && (!I?.waiting() || I.step === I.count), ye = () => {
		de = Fv(e);
		let t = JSON.stringify(de ?? null);
		return t !== fe && (fe = t, _e = null, !0);
	}, be = () => {
		let e = k.clientWidth;
		return _e?.width !== e && (_e = {
			scene: o.scene(_, {
				...he(),
				off: /* @__PURE__ */ new Set(),
				hidden: void 0,
				muted: af(re, /* @__PURE__ */ new Set(), P),
				waiting: void 0
			}, j),
			width: e
		}), _e.scene;
	}, xe = /* @__PURE__ */ new Set(), Se = (e) => {
		let t = o.scene(_, e, j);
		return xe = new Set(t.marks.map((e) => e.key)), t;
	}, Ce = (e) => w.length || x.length || E.length || T ? {
		...e,
		marks: e.marks.map((e) => xe.has(e.key) || e.into || e.frame ? e : {
			...e,
			note: !0
		})
	} : e, we = (t, n) => {
		let r = {
			...t,
			outerRoom: t.empty ? D : 0
		}, i = qp(n(r), {
			specs: w,
			data: _,
			ask: r,
			layer: j
		});
		for (let e = 0; !t.empty && i.overflow > 0 && e < 3; e++) r = {
			...r,
			outerRoom: (r.outerRoom ?? 0) + i.overflow
		}, i = qp(n(r), {
			specs: w,
			data: _,
			ask: r,
			layer: j
		});
		return !t.empty && D !== (r.outerRoom ?? 0) && queueMicrotask(() => Iv(e)), t.empty || (D = r.outerRoom ?? 0), {
			scene: i.scene,
			asked: r
		};
	}, L = (n = !1, r = !1) => {
		ye(), e.style.setProperty("--_counter", `${Qe(j, "tablechart-value").toFixed(4)}em`);
		let i = !n && !ve(), a = {
			...he(n),
			whole: i ? be() : null
		}, s = Km(x, _, {
			...a,
			off: /* @__PURE__ */ new Set(),
			hidden: void 0
		}, j, pl(o)), c = Km(x, _, a, j, pl(o)), l = s.side, u = l === "beside" ? Math.max(s.room, c.room) : 0, d = E.length && !pl(o) ? {
			...a,
			noteRoom: lh(j)
		} : a, f = u ? {
			...d,
			endRoom: Math.max(a.endRoom ?? 0, u)
		} : d, p = (e) => ah(lm(Se(e), T, e), {
			specs: x,
			data: _,
			ask: e,
			layer: j,
			covered: F.covers,
			side: l
		}), m = (e) => mh(p(e), {
			specs: E,
			ask: e,
			count: _.series.length,
			layer: j,
			covered: F.covers.slice(x.length)
		}), h = (e) => e.grid && e.halos && F.gridHalos ? Dh(m(e), j) : m(e), { scene: g, asked: v } = w.length ? we(f, h) : {
			scene: h(f),
			asked: f
		};
		return g.needs?.plot && (pe = g.needs.plot), !n && !i && (_e = {
			scene: g,
			width: v.width
		}), n || e.toggleAttribute("data-left-out", (o.pointing?.leavesOut ? o.pointing.leavesOut(g) : uv(g, _, v)) || !!o.omits?.(g)), !n && M && Mh(M, _.names.length, g.cropped ?? 0, t), mr(ge(Ce(g), r && !n, v.css ?? kn), _.classes);
	}, Te = {
		svg: A,
		layer: j
	}, Ee = null, De = () => {}, Oe = () => {
		let n = e.classList.contains(i);
		e.classList.toggle(a, n), n && !t.replay && De();
	}, ke = !1, Ae = ku((e) => {
		_a(Te, e), le && ke && P_(A, !0);
	}, () => {
		Ee?.settled(), Oe();
	}), Me = {
		...Ae,
		go: (e, t, n) => {
			Ae.go(e, t, n), Ae.moving() || Oe();
		}
	}, Ne = null, R = (e, t, n) => {
		Ne = null, Me.go(e, t, n);
	}, Pe = (n, r) => gf() || !tn(e, t) || Hv(n) > Vv ? null : r ?? { duration: ld(e).element }, Fe = (n) => {
		let r = L(!1, !0);
		if (We(r), n === void 0 && (Ne = null, On(e), e.classList.remove(a)), !nn(e, t)) return R(r);
		let i = ld(e), u = r.marks.reduce((e, t) => Math.max(e, t.row + 1), 1), d = zu(L(!0), n === void 0 ? Me.shown() : null, r);
		if (o.slices && c === "sweep") {
			let [e, t] = vd(r, i), a = n ?? performance.now(), o = Pe(e, {
				...t,
				since: a
			});
			Me.go(e, d, o), o && (Ne = {
				began: a,
				ends: a + t.duration * Le(e)
			});
			return;
		}
		if (o.kinds) {
			let [e, t] = Td(r, i, c === "sweep", d), a = n ?? performance.now(), o = Pe(e, {
				...t,
				since: a
			});
			Me.go(e, d, o), o && (Ne = {
				began: a,
				ends: a + t.duration * Le(e)
			});
			return;
		}
		let f = s && c === "sweep" ? kd(r, i, u) : null;
		if (f) {
			let [e, t] = td(d, f[0], f[1].ease), r = n ?? performance.now(), i = Pe(t, {
				...f[1],
				since: r
			});
			Me.go(t, e, i), i && (Ne = {
				began: r,
				ends: r + f[1].duration * Le(t)
			});
			return;
		}
		let p = !s && !l, m = p ? fd(i, u) : s ? ud(i, u) : dd(i), h = s ? Iu(r, m.stagger / m.duration) : r, [g, _] = p ? td(...ad(d, r, fd(i, u)), i.ease) : td(d, h, i.ease), v = n ?? performance.now(), y = Pe(_, {
			duration: m.duration,
			ease: i.ease,
			since: v
		});
		Me.go(_, g, y), y && (Ne = {
			began: v,
			ends: v + m.duration * Le(_)
		});
	}, Ie = () => {
		Fe(), Nf(e, Ne ? Ne.ends - Ne.began : 0);
	}, Le = (e) => e.marks.reduce((e, t) => Math.max(e, (t.delay ?? 0) + (t.length ?? 1)), 1), Re = () => !Ne || performance.now() >= Ne.ends ? !1 : (Fe(Ne.began), !0), ze = (n) => {
		y.has(n) ? y.delete(n) : (v ?? P) - y.size > 1 && y.add(n), z && Id(z, y), o.slices && Ml(e, _, y, t), Ke();
		let r = L();
		R(r, null, Pe(r)), Iv(e);
	};
	o.slices && Ml(e, _, y, t);
	let Be = _.series.slice(0, v ?? P), Ve = e.getAttribute("data-chart-legend") === "false" ? null : o.legendMore?.(_) ?? null, He = se || Ve ? {
		names: se ? Be.map((e) => e.name) : [],
		samples: se?.samples.slice(0, v ?? P) ?? []
	} : null, z = He && Pd({
		...He,
		toggles: !!se?.toggles,
		press: ze,
		keys: Be.map((e) => e.key),
		keyAttribute: _.keyAttribute
	});
	z && Ve && z.append(Ve), z && z.toggleAttribute("data-key", !!o.slices), e.querySelector(":scope > table")?.before(k), M && k.after(M), F = Oh(e, j, A, {
		count: P,
		classes: _.classes,
		boxes: p || !!o.slices,
		lines: h,
		endNames: ce,
		references: [...x, ...E].map((e) => e.classes)
	});
	let Ue = (e) => !ue?.[e] && !h.has(e);
	Ah(z || null, F.borders, Ue);
	let We = E_(e, j, t, {
		names: o.kinds ? Gv : _.series.map((e) => e.name),
		kinds: o.kinds,
		rows: o.slices ? _.series.map((e) => e.name) : _.names,
		boxes: p || !!o.slices,
		shape: o.slices ? "slice" : o.boxes === "bar" ? "bar" : "column",
		lines: h,
		stacked: oe,
		borders: F.borders,
		patterns: le,
		patterned: _.series.map((e, t) => !!ue?.[t])
	}), Ge = () => {
		le && L_(e, A, j, z, le);
		let t = Oh(e, j, A, {
			count: P,
			classes: _.classes,
			boxes: p || !!o.slices,
			lines: h,
			endNames: ce,
			references: [...x, ...E].map((e) => e.classes)
		}), n = kh(t, F);
		return F = t, n || Ah(z || null, F.borders, Ue), !n;
	};
	ap(e, () => {
		Ge() && !Re() && R(L(B));
	});
	let Ke = () => {
		let t = af(re, y, P);
		return t.size === N.size && [...t].every((e) => N.has(e)) ? !1 : (N = t, sf(e, N, P), Ge(), !0);
	};
	z && se?.place === "top" ? (z.dataset.place = "top", k.before(z)) : z && k.after(z), le && L_(e, A, j, z, le), z && se?.place === "inside" && (ge = ef(k, z, j), L(!1, !0));
	let B = !0, qe = (n) => {
		B = n, e.toggleAttribute("data-waiting", n && nn(e, t)), e.classList.toggle(i, !n), n && e.classList.remove(a);
	}, V = !1, Je = !1, Ye = 0, Xe = !1, Ze = () => !nn(e, t);
	qe(!Ze()), B && R(L(!0)), I = J_(e, t, z || null, _.slices?.rows, _.points ? (e) => _.names.flatMap((t, n) => _.values[e]?.[n] == null ? [] : [n]) : null, (t) => {
		if (B || !I) return;
		let n = L();
		if (I.step < t) return R(n, null, Pe(n));
		if (_.points) {
			let t = ld(e), r = ud(t, n.marks.reduce((e, t) => Math.max(e, t.row + 1), 1)), i = Iu(n, r.stagger / r.duration);
			return R(i, Bu(Me.shown(), i, !0), Pe(i, {
				duration: r.duration,
				ease: t.ease
			}));
		}
		let r = I.arriving(t), [i, a] = $_(n, v === null ? r : (e, t) => r(0, t), _, s, l, ld(e));
		R(i, Bu(Me.shown(), i, s || l), Pe(i, a));
	}), Ee = a_({
		figure: e,
		plot: k,
		layer: j,
		config: t,
		tooltip: pf(e, t),
		data: _,
		move: Me,
		lines: !!o.lines,
		slices: !!o.slices,
		across: () => pl(o),
		off: y,
		stacked: oe,
		waiting: me,
		keys: () => ({
			layer: j,
			samples: Vd(e, _, o, O, t),
			borders: F.borders,
			bordered: Ue,
			legend: z || null
		}),
		inks: () => F.plainInks,
		own: () => o.tooltip,
		ownRows: () => o.pointing,
		ownCross: () => o.crosshair,
		axis: () => uf(e, t, o.axis)
	});
	let $e = D_(A)?.scale, H = zv(e, k, {
		inView: () => {
			Je = !0, B && !V && (V = !0, Hf(e, t).then(() => {
				V = !1, B && Je && (qe(!1), Jf(e), Ge(), Ie());
			}));
		},
		outOfView: () => {
			Je = !1, Ne = null, Me.finish(), !(!t.replay || B || Ze()) && (I?.to(0), qe(!0), R(L(!0)));
		},
		print: (t) => {
			I?.printing(t), ov(e, A, t), k.style.maxWidth = t ? `${Kv}px` : "", ke = t, le && !t && P_(A, !1), Jf(e), Ge(), R(L(B && !t));
		},
		paper: (t) => {
			ke = t, le && !t && P_(A, !1), Jf(e);
			let n = Ge();
			t ? (k.style.maxWidth = "", R(L(!1))) : n && R(L(B));
		},
		resized: () => {
			let t = fl(Uv(e, n));
			if (t && t !== o && (o = t, _e = null, tt = null), Re()) return Iv(e);
			let r = L(B, !0), i = Pe(r);
			R(r, Vu(Me.shown(), r), i && {
				...i,
				keepClock: !0
			}), Iv(e), Rv(e), On(e);
		},
		scaled: () => {
			let e = D_(A)?.scale;
			!p || !e || !$e || Math.abs(e / $e - 1) < .002 || ($e = e, Re() || R(L(B)));
		}
	}, t.threshold, t.watch);
	De = H.rest, e.classList.contains("is-built") && !t.replay && De();
	let et = () => {
		B = !0, I?.to(0), B = !1, Fe();
	}, tt = null;
	mn(e, {
		plot: k,
		plotHeight: () => pe,
		again: () => {
			_e = null, tt = null, Re() || R(L(B));
		}
	}), Ov(e, {
		needs: () => {
			let t = `${k.clientWidth}|${qt(e)}|${[...y].join()}|${D}`;
			return tt?.key !== t && (tt = {
				key: t,
				needs: k.clientWidth ? o.scene(_, {
					...he(),
					agreed: void 0,
					outerRoom: D
				}, j).needs ?? null : null
			}), tt.needs;
		},
		apart: !!o.slices || pl(o),
		foot: () => {
			let e = Me.goal()?.plot?.bottom, t = A.getBoundingClientRect();
			return e === void 0 || !A.viewBox.baseVal?.height ? null : t.top + e * t.height / A.viewBox.baseVal.height;
		},
		follow: () => {
			if (!ye()) return;
			let e = L(B);
			R(e, null, Pe(e));
		},
		plot: k
	});
	let nt = ye();
	B ? nt && R(L(!0)) : Fe(), Iv(e), Rv(e), On(e);
	let rt = () => {
		let r = vt(e, Kd(e, Wv(e, o, t), o, h, t), o, n, e.hasAttribute("data-chart-stack")).data, i = !qv(Jv(_), Jv(r)), { names: a, keys: s, values: c, formats: l, classes: u, pinned: d, rowGroups: f, slices: p, points: m, more: g } = r;
		Object.assign(_, {
			names: a,
			keys: s,
			values: c,
			formats: l,
			classes: u,
			pinned: d,
			rowGroups: f,
			slices: p,
			more: g
		}), m && (_.points = m), o.slices && Ml(e, _, y, t);
		for (let [e, t] of _.series.entries()) Object.assign(t, {
			name: r.series[e]?.name ?? t.name,
			key: r.series[e]?.key ?? t.key
		});
		return x.splice(0, x.length, ...pp(e)), w.splice(0, w.length, ...vp(e)), E.splice(0, E.length, ...sh(e)), z && Fd(z, _.series.slice(0, v ?? P).map((e) => e.name)), i;
	}, it = Bd(e, () => e.tablechart?.refresh()), at = ev(e, I, {
		refresh: () => {
			let n = rt();
			_e = null, tt = null, w_(e, t), lv(e, m, t), O = xo(e, t), Jf(e), e.toggleAttribute("data-series-range", !!getComputedStyle(e).getPropertyValue(ie).trim()), re = rf(e, t, ne);
			let r = Ke();
			r || Ge();
			let i = L(B);
			R(i, null, !B && (r || n) ? Pe(i) : null), Iv(e), Rv(e);
		},
		replay: et,
		reset: () => {
			if (I?.to(0), Ze()) return Fe();
			qe(!0), R(L(!0)), H.again();
		},
		show: (n = !1) => {
			if (!B || Xe && !n) return;
			let r = ++Ye;
			Xe = !n;
			let i = () => {
				if (r !== Ye || (Xe = !1, !B)) return;
				if (qe(!1), Jf(e), Ge(), !n) return Ie();
				let t = L(!1, !0);
				We(t), On(e), R(t);
			};
			if (n || Ze()) return i();
			Hf(e, t).then(i);
		},
		hide: (e = !1) => {
			if (Ye += 1, Xe = !1, B || Ze()) return;
			qe(!0);
			let t = L(!0);
			R(t, null, e ? null : Pe(t));
		},
		destroy: () => {
			H.stop(), it(), ee(), Sg(e), kv(e);
		}
	});
	return e.tablechart = at, at;
}, Zv = null, Qv, $v = () => {
	Zv?.init(Qv);
}, ey = "[data-chart]:not(th)", ty = "data-tablechart-ready", ny = (e) => {
	let t = {
		...u,
		...e
	};
	return t.debug && (m.enabled = !0), op(), $v(), t;
}, ry = !1, iy = (e) => {
	let t = e.find((e) => e.tagName !== "FIGURE");
	!ry && t && (ry = !0, console.warn(`[tablechart] A chart is a <${t.tagName.toLowerCase()}>. Use a <figure> with a <figcaption>, so the chart has a title, also for screen readers.`, t));
}, ay = async (e, t) => {
	let n = xe(e.filter((e) => !e.tablechart));
	iy(n);
	let r = await I(n, t), i = n.filter((e) => !r.has(e) && !e.tablechart);
	return we(i), O(i, t.langattribute), i.flatMap((e) => Xv(e, t) ?? []);
}, oy = 0, sy = async (e = {}, t = document) => {
	let n = ny(e);
	oy += 1, document.documentElement.removeAttribute(ty);
	let r = await ay(Array.from(t.querySelectorAll(e.selector ?? ey)).filter((e) => !e.tablechart && e.tagName !== "TH"), n);
	return --oy, oy || (document.documentElement.setAttribute(ty, ""), document.dispatchEvent(new CustomEvent("tablechart:ready"))), {
		charts: r,
		refresh: () => {
			for (let e of r) e.refresh();
		},
		destroy: () => {
			for (let e of r) e.destroy();
		}
	};
}, cy = [
	"top left",
	"top right",
	"bottom left",
	"bottom right"
], ly = (t) => {
	let n = t.querySelector(":scope > .chart-annotations > [data-annotation=\"quadrant\"]");
	if (!n) return;
	let r = Array.from(n.querySelectorAll("[data-corner]")).flatMap((t) => {
		let n = (t.getAttribute("data-corner") ?? "").toLowerCase().split(/\s+/), r = `${n.find((e) => e === "top" || e === "bottom")} ${n.find((e) => e === "left" || e === "right")}`;
		return cy.includes(r) ? [{
			corner: r,
			markup: lp(t)
		}] : (console.warn(`[${e}] A quadrant has a corner "${t.getAttribute("data-corner")}". It takes ${cy.join(", ")}.`), []);
	});
	return {
		x: n.getAttribute("data-x"),
		y: n.getAttribute("data-y"),
		corners: r
	};
}, uy = (e, t, n) => {
	let r = Array.from(e.querySelectorAll("thead tr:last-child > *")).findIndex((e) => e.hasAttribute("data-group"));
	if (!n || r < 0) return t.map(() => null);
	let i = Array.from(e.querySelectorAll(`tbody tr > :nth-child(${r + 1})`));
	return t.map((e) => i.find((t) => t.textContent?.trim() === e)?.getAttribute(n) ?? null);
}, dy = (e, t) => {
	let [n, r, i] = [
		0,
		1,
		2
	].map((e) => t.values[e] ?? null), a = n ?? t.names.map(() => null), o = r ?? t.names.map(() => null), s = t.rowGroups ?? [], c = [...new Set(s.filter(Boolean))], l = c.length > 1 ? s.every(Boolean) ? c : [...c, ""] : [""], u = l.length > 1 ? uy(e, l, t.keyAttribute) : [t.series[1]?.key ?? null], d = t.series[1] ?? t.series[0], f = {
		x: a,
		y: o,
		size: i,
		formats: {
			x: t.formats[0],
			y: t.formats[1] ?? t.formats[0],
			size: i ? t.formats[2] : null
		},
		titles: {
			x: t.series[0]?.name ?? "",
			y: t.series[1]?.name ?? "",
			size: i ? t.series[2]?.name ?? "" : null
		},
		keys: {
			x: t.series[0]?.key ?? null,
			y: t.series[1]?.key ?? null,
			size: i ? t.series[2]?.key ?? null : null
		},
		quadrant: ly(e)
	}, p = t.names.length, m = Array.from({ length: l.length }, () => Array(p).fill(null));
	if (l.length === 1) {
		let e = m[0];
		for (let t = 0; t < p; t++) a[t] !== null && o[t] !== null && (e[t] = o[t]);
	} else {
		let e = /* @__PURE__ */ new Map();
		l.forEach((t, n) => e.set(t, n));
		for (let t = 0; t < p; t++) if (a[t] !== null && o[t] !== null) {
			let n = e.get(s[t] ?? "");
			n !== void 0 && (m[n][t] = o[t]);
		}
	}
	return {
		...t,
		points: f,
		rowGroups: void 0,
		pinned: void 0,
		series: l.map((e, t) => ({
			...d,
			name: e || d.name,
			key: u[t],
			focus: !1,
			pattern: null,
			marker: null
		})),
		values: m,
		formats: l.map(() => f.formats.y)
	};
}, [fy, py, my, hy] = [
	0,
	1,
	2,
	3
], gy = (e, t) => {
	let n = t.values.slice(0, 4), r = t.names.length, i = n;
	if (n.length < 4) i = n.map(() => Array(r).fill(null));
	else {
		let [e, t, a, o] = n, s = !1;
		for (let n = 0; n < r; n++) if (e[n] === null || t[n] === null || a[n] === null || o[n] === null) {
			s = !0;
			break;
		}
		if (s) {
			i = Array.from({ length: 4 }, () => Array(r).fill(null));
			for (let n = 0; n < r; n++) e[n] !== null && t[n] !== null && a[n] !== null && o[n] !== null && (i[0][n] = e[n], i[1][n] = t[n], i[2][n] = a[n], i[3][n] = o[n]);
		}
	}
	return {
		...t,
		rowGroups: void 0,
		pinned: void 0,
		series: t.series.slice(0, 4),
		values: i,
		formats: t.formats.slice(0, 4)
	};
}, _y = (e, t) => {
	let n = [
		fy,
		py,
		my,
		hy
	].map((n) => e.values[n]?.[t] ?? null);
	return n.every((e) => e !== null) ? n : null;
}, vy = (e) => e.series.map((e) => e.side ?? "right"), yy = (e, t) => {
	let n = vy(e), r = n.indexOf("middle"), i = n.flatMap((e, t) => e === "left" ? [t] : []).reverse(), a = n.flatMap((e, t) => e === "right" ? [t] : []), o = e.names.length, s = e.values.length, c = Array.from({ length: s }, () => Array(o)), l = Array.from({ length: s }, (e, n) => t.empty || t.off.has(n)), u = t.waiting;
	for (let t = 0; t < o; t++) {
		let n = 0;
		r >= 0 && (n = (l[r] || u?.(r, t) ? 0 : Math.abs(e.values[r][t] ?? 0)) / 2, c[r][t] = {
			from: -n,
			to: n
		});
		let o = -n;
		for (let n = 0; n < i.length; n++) {
			let r = i[n], a = l[r] || u?.(r, t) ? 0 : Math.abs(e.values[r][t] ?? 0);
			c[r][t] = {
				from: o - a,
				to: o
			}, o -= a;
		}
		let s = n;
		for (let n = 0; n < a.length; n++) {
			let r = a[n], i = l[r] || u?.(r, t) ? 0 : Math.abs(e.values[r][t] ?? 0);
			c[r][t] = {
				from: s,
				to: s + i
			}, s += i;
		}
	}
	return c;
}, by = (e, t, n) => {
	let r = vy(e), i = {
		left: -1,
		middle: 0,
		right: 1
	};
	return n.reduce((n, a) => n + i[r[a]] * Math.abs(e.values[a][t] ?? 0), 0);
}, xy = (e, t) => ({
	...t,
	rowGroups: void 0,
	stack: {
		levels: yy,
		total: by
	}
}), Sy = (e, t, n, r, i, a) => {
	let o = _y(e, n);
	if (!o) return [];
	let s = o[hy] >= o[fy], c = (a(o[fy]) + a(o[hy])) / 2, l = Math.max(Math.abs(a(o[fy]) - a(o[hy])), 1), [u, d, f, p] = [
		a(o[py]),
		c - l / 2,
		c + l / 2,
		a(o[my])
	], m = t.empty || !!t.waiting?.(0, n);
	m && ([u, d, f, p] = [
		,
		,
		,
		,
	].fill(s ? p : u));
	let h = {
		style: "",
		row: n,
		source: { row: n },
		data: { move: s ? "up" : "down" },
		opacity: +!m
	}, g = (e, t, i) => ({
		...h,
		kind: "segment",
		key: `${e}|${n}`,
		class: "tablechart-candle-wick",
		x1: r,
		y1: t,
		x2: r,
		y2: i
	}), _ = {
		...h,
		kind: "box",
		key: `candle|${n}`,
		class: "tablechart-candle-body",
		x: r - i / 2,
		y: d,
		width: i,
		height: f - d
	};
	return [
		g("wick-high", u, d),
		g("wick-low", f, p),
		_
	];
}, Cy = (e, t) => t ? {
	...e,
	names: e.names.slice(t),
	values: e.values.map((e) => e.slice(t)),
	classes: e.classes.slice(t),
	keys: e.keys?.slice(t)
} : e, wy = (e, t) => e.map((e) => {
	let n = e.row + t, r = e.key.replace(/\|\d+$/, `|${n}`);
	return {
		...e,
		key: r,
		row: n,
		...e.source ? { source: {
			...e.source,
			row: n
		} } : {}
	};
}), Ty = (e, t) => Math.max(0, e - Math.max(1, Math.floor(t / 4))), Ey = (e, t, n) => {
	let r = {
		...t,
		floats: !0,
		unnumbered: !0
	}, i = lr(e, r, n), a = Ty(e.names.length, i.right - i.left), o = Cy(e, a), s = a ? lr(o, r, n) : i, c = Ty(e.names.length, s.right - s.left);
	c > a && ([a, o, s] = [
		c,
		Cy(e, c),
		lr(Cy(e, c), r, n)
	]);
	let l = (s.right - s.left) / Math.max(o.names.length, 1), u = z(l, 1, !1, (t.css ?? kn).barMax).size, d = Math.max(2 * Math.floor(Math.min(u, l - 2) / 2), 1), f = (e) => Math.round(s.left + (e - a + .5) * l) + .5, p = e.names.slice(a).flatMap((n, r) => Sy(e, t, a + r, f(a + r), d, s.at)), m = t.waiting, h = m && a ? {
		...t,
		waiting: (e, t) => m(e, t + a)
	} : t, { axes: g, names: _, rowMarks: v } = Fs(s, o, h, n, {
		across: !1,
		band: l,
		gutter: 0
	}), y = {
		left: s.left,
		top: s.top,
		right: s.right,
		bottom: s.bottom
	}, b = [
		...g.under,
		...wy(v, a),
		...p,
		...g.over,
		...g.texts,
		...wy(_, a)
	];
	return {
		width: s.width,
		height: s.height,
		marks: b,
		plot: y,
		needs: s.needs,
		value: {
			atOf: s.atOf,
			across: !1,
			low: s.low,
			cut: s.cut
		},
		cropped: a
	};
}, Dy = /^(candle|wick-high|wick-low)\|/, Oy = (e) => e.kind === "box" ? {
	left: e.x,
	top: e.y,
	right: e.x + e.width,
	bottom: e.y + e.height
} : e.kind === "segment" ? {
	left: e.x1,
	top: Math.min(e.y1, e.y2),
	right: e.x2,
	bottom: Math.max(e.y1, e.y2)
} : null, ky = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.marks) {
		let e = Dy.test(n.key) && n.opacity && n.source?.row !== void 0 ? Oy(n) : null;
		if (!e || n.source?.row === void 0) continue;
		let r = t.get(n.source.row) ?? e;
		t.set(n.source.row, {
			left: Math.min(r.left, e.left),
			top: Math.min(r.top, e.top),
			right: Math.max(r.right, e.right),
			bottom: Math.max(r.bottom, e.bottom)
		});
	}
	return t;
}, Ay = (e, t, n) => Gh(ky(e), e, t, n, !1), jy = (e, t, { title: n }) => {
	let r = _y(e, t);
	if (!r) return null;
	let i = document.documentElement.lang || void 0, a = new Intl.NumberFormat(i, {
		style: "percent",
		signDisplay: "exceptZero",
		maximumFractionDigits: 1
	}), o = r[fy] ? ` (${a.format((r[hy] - r[fy]) / r[fy])})` : "", s = r.map((t, n) => ({
		name: e.series[n]?.name ?? "",
		value: `${U(t, e.formats[n])}${n === hy ? o : ""}`
	}));
	return {
		title: n(t),
		lines: s
	};
}, My = 8, Ny = 4, Py = (e, t) => {
	let n = e.value?.atOf(0) ?? ((e) => e), r = e.value?.low ?? 0;
	return r + (t - n(r)) / (n(r + 1) - n(r));
}, Fy = (e, t, n, r, i) => {
	let a = e.layer.closest("figure"), o = a ? ep(a)(ya(i)) : "var(--_backdrop)", s = Wg(e.axis, t, Hg(n, e.layer, Lg)[0]);
	return {
		kind: "text",
		key: `${Ng}value`,
		class: Lg,
		style: `--_color: ${i}; --_ink: ${o};`,
		row: e.row,
		opacity: 1,
		x: s,
		y: r,
		text: n
	};
}, Iy = (e, t) => {
	let n = _y(t.data, t.row), r = e.marks.find((e) => e.key === `candle|${t.row}` && e.kind === "box");
	if (!n || !r || r.kind !== "box") return e;
	let i = e.plot ?? {
		left: 0,
		top: 0,
		right: e.width,
		bottom: e.height
	}, a = e.value?.atOf(0) ?? ((e) => e), o = r.x + r.width / 2, s = n.map(a), c = s.reduce((e, n, r) => Math.abs(n - t.near) < Math.abs(s[e] - t.near) ? r : e, 0), l = Math.abs(s[c] - t.near) <= My, u = l ? s[c] : Math.min(Math.max(t.near, i.top), i.bottom), [d, f] = [Math.min(...s), Math.max(...s)], p = [...[Bg("down", t.row, o, i.top, o, d - Ny), Bg("down-low", t.row, o, f + Ny, o, i.bottom)].filter((e) => e.y2 > e.y1), Bg("across", t.row, i.left, u, i.right, u)], m = t.layer.parentElement?.querySelector(`.tablechart-candle-body[data-row="${t.row + 1}"]`), h = l && m ? getComputedStyle(m).stroke : t.text, g = t.data.formats.reduce((e, t) => Math.max(e, t.decimals), 0), _ = l ? U(n[c], t.data.formats[c]) : U(Py(e, u), t.data.formats[hy], g), v = {
		kind: "point",
		key: `${Ng}point`,
		class: "tablechart-point tablechart-crosshair-point",
		style: `--_color: ${h};`,
		row: t.row,
		opacity: 1,
		x: o,
		y: u,
		shape: "circle",
		open: !1,
		size: 3
	}, { name: y, covered: b } = Kg(e, t, o), x = e.marks.reduce((e, t, n) => t.class.includes("tablechart-grid") ? n : e, -1), S = e.marks.map((e) => b.has(e.key) ? {
		...e,
		opacity: 0
	} : e);
	return S.splice(x + 1, 0, ...p), {
		...e,
		marks: [
			...S,
			...l ? [v] : [],
			Fy(t, i, _, u, h),
			y
		]
	};
}, Ly = .5, Ry = (e, t) => {
	let n = e.length % 2 ? [...e, ...e] : e, r = n.reduce((e, t, n) => n % 2 ? e : e + t, 0), i = n.reduce((e, t, n) => n % 2 ? e + t : e, 0), a = Math.max(1, Math.round(t / (r + i))), o = Math.max(0, t / a - r) / i, s = n.map((e, t) => t % 2 ? e * o : e);
	return {
		dash: s,
		offset: -(s[s.length - 1] ?? 0) / 2
	};
}, zy = (e, t, n) => {
	let [r, i] = [Math.min(e, t), Math.max(e, t)], a = n.filter((e) => e > r + Ly && e < i - Ly);
	return [.../* @__PURE__ */ new Set([
		r,
		...a,
		i
	])].sort((e, t) => e - t);
}, By = (e, t, n, r, i) => {
	let a = Math.abs(e.x1 - e.x2) < Ly, o = Ry(t, r - n), s = a ? {
		y1: n,
		y2: r
	} : {
		x1: n,
		x2: r
	}, c = `stroke-dasharray:${o.dash.map((e) => e.toFixed(2)).join(" ")};stroke-dashoffset:${o.offset.toFixed(2)}`;
	return {
		...e,
		...s,
		key: `${e.key}|${i}`,
		style: c,
		span: !1
	};
}, Vy = (e, t, n, r) => (t.length % 2 ? [...t, ...t] : t).some((e, t) => t % 2 == 1 && e > 0) ? e.flatMap((e) => {
	let i = Math.abs(e.x1 - e.x2) < Ly ? zy(e.y1, e.y2, n) : zy(e.x1, e.x2, r);
	return i.slice(1).map((n, r) => By(e, t, i[r], n, r));
}) : e, Hy = .62, Uy = (e, t) => {
	let n = e.reduce((e, t) => Math.max(e, Te(String(t))), 0);
	return (e) => U(e, t, n);
}, Wy = (e, t) => {
	let n = e.points;
	if (!n) return [];
	let r = [], { x: i, y: a } = n;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		n !== null && i[e] !== null && a[e] !== null && r.push(n);
	}
	return r;
}, Gy = (e, t, n) => {
	let r = e.points;
	if (!r) return null;
	let i = t.width, [a, o] = Zn(t.css ?? kn, i, Hy), s = qe(n, "tablechart-tick") || 16, [c, l] = [[...Wy(e, r.x), ...t.reachX ?? []], [...Wy(e, r.y), ...t.reach ?? []]], u = Me(c.length ? c : [0, 1], Math.max(i / (s * 9), 4), t.scaleX ?? null), d = Me(l.length ? l : [0, 1], Math.max(o / (s * 4), 4), t.scale ?? null), [f, p] = [Uy(u.ticks, r.formats.x), Uy(d.ticks, r.formats.y)], m = (e, t) => H(t(e), n, "tablechart-tick"), h = V(n, "tablechart-tick"), g = V(n, "tablechart-axis-title"), [_, v] = [r.titles.x ? g : 0, r.titles.y ? g : 0], y = (e, t) => e.ticks.reduce((e, n) => Math.max(e, m(n, t)), 0), b = v + y(d, p) + 12, x = h / 2, S = i - Math.max(y(u, f) / 2, t.endRoom ?? 0), C = a - _ - h - 12, w = (e) => b + (e - u.min) / (u.max - u.min || 1) * (S - b), T = (e) => C - (e - d.min) / (d.max - d.min || 1) * (C - x), E = (e, t) => w(t) - w(e) > (m(t, f) + m(e, f)) / 2 + 6, D = (e, t) => T(e) - T(t) > h + 3, O = Ne(u, (e) => e.every((t, n) => !n || E(e[n - 1], t))).ticks, k = Ne(d, (e) => e.every((t, n) => !n || D(e[n - 1], t))).ticks;
	return {
		width: i,
		height: a,
		left: b,
		right: S,
		top: x,
		bottom: C,
		x: {
			at: w,
			ticks: O,
			text: f
		},
		y: {
			at: T,
			ticks: k,
			text: p
		}
	};
}, Ky = 4, qy = (e, t, n, r) => ({
	kind: "text",
	key: e,
	class: "tablechart-tick",
	style: "",
	row: 0,
	opacity: 1,
	frame: !0,
	x: t,
	y: n,
	text: r
}), Jy = (e, t, n, r) => {
	let i = e.points, [a, o] = i ? [i.titles[t], i.keys[t]] : ["", null];
	if (!a) return [];
	let s = o && e.keyAttribute ? { translation: [e.keyAttribute, o] } : {};
	return [{
		kind: "text",
		key: `title|${t}`,
		class: "tablechart-axis-title",
		style: "",
		data: { axis: t },
		row: 0,
		opacity: 1,
		frame: !0,
		x: n,
		y: r,
		text: a,
		...s
	}];
}, Yy = (e, t, n, r) => {
	let { left: i, right: a, top: o, bottom: s, x: c, y: l } = e, u = V(r, "tablechart-tick"), d = (e, t, n, r, i) => ({
		...Os(e, "tablechart-grid", t, n, r, i, 1),
		span: !0
	}), f = n.grid ? [...c.ticks.map((e) => d(`grid|x|${e}`, c.at(e), o, c.at(e), s)), ...l.ticks.map((e) => d(`grid|y|${e}`, i, l.at(e), a, l.at(e)))] : [], p = [Os("axis|y", "tablechart-axis", i, o, i, s, 1), Os("axis|x", "tablechart-axis", i, s, a, s, 1)], m = [];
	for (let e of c.ticks) p.push(Os(`mark|x|${e}`, "tablechart-axis", c.at(e), s, c.at(e), s + Ky, 1)), m.push(qy(`tick|x|${e}`, c.at(e), s + 6 + u / 2, c.text(e)));
	for (let e of l.ticks) {
		let t = l.text(e);
		p.push(Os(`mark|y|${e}`, "tablechart-axis", i, l.at(e), i - Ky, l.at(e), 1)), m.push(qy(`tick|y|${e}`, i - 6 - H(t, r, "tablechart-tick") / 2, l.at(e), t));
	}
	let h = V(r, "tablechart-axis-title");
	return m.push(...Jy(t, "x", (i + a) / 2, e.height - h / 2), ...Jy(t, "y", h / 2, (o + s) / 2)), {
		under: f,
		over: p,
		texts: m
	};
}, Xy = [
	"right",
	"left",
	"above",
	"below",
	"right",
	"left",
	"right",
	"left"
], Zy = 4, Qy = 12, $y = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of t.filter((e) => e.on)) {
		let t = `${e.points?.x[r.row]} ${e.points?.y[r.row]}`;
		n.get(t)?.push(r) ?? n.set(t, [r]);
	}
	let r = /* @__PURE__ */ new Map(), i = (t) => Math.abs(e.points?.size?.[t.row] ?? 0);
	for (let e of n.values()) {
		if (e.length < 2) continue;
		let t = e.reduce((e, t) => i(t) > i(e) || i(t) === i(e) && t.row < e.row ? t : e);
		for (let n of e) r.set(n.row, n === t ? e.length - 1 : -1);
	}
	return r;
}, eb = ({ x: e, y: t, radius: n }, [r, i], a) => {
	let [o, s, c, l] = a, u = i * .1, d = n * .7 + Zy / 2, f = (e, t) => [
		Math.max(o, Math.min(e, o + c - r)),
		Math.max(s, Math.min(t, s + l - i)) + u,
		r,
		i - 2 * u
	];
	return [
		f(e + n + Zy, t - i / 2),
		f(e - n - Zy - r, t - i / 2),
		f(e - r / 2, t - n - Zy - i),
		f(e - r / 2, t + n + Zy),
		f(e + d, t - d - i),
		f(e - d - r, t - d - i),
		f(e + d, t + d),
		f(e - d - r, t + d)
	];
}, tb = (e, t, n) => {
	let r = V(n, "tablechart-name"), i = Qy * qe(n, "tablechart-name");
	return new Map(e.map((e) => {
		let a = t(e.row), o = H(a, n, "tablechart-name");
		return [e.row, o > i ? [i, rt(a, n, "tablechart-name", i)] : [o, r]];
	}));
}, nb = (e, t, n, r, i, a) => {
	let o = $y(e, r), s = V(i, "tablechart-name"), c = (e) => o.get(e) ?? 0, l = (t) => `${e.names[t] ?? ""}${c(t) > 0 ? ` +${c(t)}` : ""}`, u = [
		n.left + 1.5 * Zy,
		n.top,
		n.right - n.left - 1.5 * Zy,
		n.bottom - n.top - 1.5 * Zy
	], d = r.filter((e) => e.on && c(e.row) >= 0), f = tb(d, l, i), p = d.map((e) => eb(e, f.get(e.row) ?? [0, s], u)), m = r.filter((e) => e.on).map(({ x: e, y: t, radius: n }) => [
		e - n,
		t - n,
		2 * n,
		2 * n
	]), h = t.names === !1 ? d.map(() => null) : _r(p, [...m, ...a.taken], u), g = new Map(d.map((e, t) => [e.row, {
		pick: h[t],
		boxes: p[t]
	}]));
	return r.map((n) => {
		let r = g.get(n.row), i = r?.pick ?? null, [o, l, u, d] = i === null || !r ? [
			n.x,
			n.y,
			0,
			0
		] : r.boxes[i], p = c(n.row), m = i !== null && a.lines.some((e) => wc([
			o,
			l,
			u,
			d
		], e)), h = (f.get(n.row)?.[1] ?? 0) > s + .5;
		return {
			kind: "text",
			key: `name|${n.row}`,
			class: "tablechart-name",
			style: h ? `--_wrap: ${Math.round(u * 100) / 100}px;` : "",
			row: n.step,
			source: { row: n.row },
			data: {
				...i === null ? {} : { side: Xy[i] },
				...p > 0 ? { more: String(p) } : {},
				...p < 0 ? { same: "" } : {}
			},
			opacity: i === null || t.empty ? 0 : 1,
			x: o + u / 2,
			y: l + d / 2,
			text: e.names[n.row] ?? "",
			...m ? {
				halo: 1,
				haloLate: !0
			} : {},
			...Dr(e, n.row)
		};
	});
}, rb = 6, ib = (e, t) => {
	if (!e) return null;
	if (e === "mean") return t.length ? t.reduce((e, t) => e + t, 0) / t.length : null;
	if (e === "median") {
		let e = [...t].sort((e, t) => e - t), n = e.length / 2;
		return e.length ? e.length % 2 ? e[Math.floor(n)] : (e[n - 1] + e[n]) / 2 : null;
	}
	let n = Number.parseFloat(e);
	return Number.isFinite(n) ? n : null;
}, ab = (e, t, n) => {
	let r = e.points?.quadrant;
	if (!r || !e.points) return {
		lines: [],
		corners: [],
		boxes: []
	};
	let { left: i, right: a, top: o, bottom: s } = t, c = (e) => e.filter((e) => e !== null), [l, u] = [ib(r.x, c(e.points.x)), ib(r.y, c(e.points.y))], d = l === null ? (i + a) / 2 : Math.min(Math.max(t.x.at(l), i), a), f = u === null ? (o + s) / 2 : Math.min(Math.max(t.y.at(u), o), s), p = [Os("quadrant|x", "tablechart-quadrant", d, o, d, s, 1), Os("quadrant|y", "tablechart-quadrant", i, f, a, f, 1)], m = V(n, "tablechart-quadrant-name"), h = [];
	return {
		lines: p,
		corners: r.corners.map(({ corner: e, markup: t }) => {
			let r = H(dp(t), n, "tablechart-quadrant-name"), [c, l] = [e.includes("right"), e.includes("bottom")], [u, d] = [c ? a - rb - r : i + rb, l ? s - rb - m : o + rb];
			return h.push([
				u,
				d,
				r,
				m
			]), {
				kind: "text",
				key: `corner|${e}`,
				class: "tablechart-quadrant-name",
				style: "",
				data: { corner: e },
				row: 0,
				opacity: 1,
				frame: !0,
				x: u + r / 2,
				y: d + m / 2,
				text: t,
				markup: !0
			};
		}),
		boxes: h
	};
}, ob = [
	"circle",
	"triangle",
	"square",
	"diamond"
], sb = 6, cb = (e, t) => {
	let { radius: n, least: r, most: i } = (t.css ?? kn).scatter, a = e.points?.size;
	if (!a) return () => n;
	let o = a.reduce((e, t) => Math.max(e, Math.abs(t ?? 0)), 0);
	return (e) => a[e] === null || !o ? n : Math.max(r, Math.sqrt(Math.abs(a[e] ?? 0) / o) * i);
}, lb = 3e3, ub = (e, t, n, r) => {
	let i = Math.max(2, r * .5);
	return ((e * 4096 + (Math.round(t / i) & 4095)) * 4096 + (Math.round(n / i) & 4095)) * 256 + (Math.round(r * 2) & 255);
}, db = (e, t, n, r) => {
	let i = cb(e, t), a = e.points, o = e.names.length, s = e.values.length, c = !!a.size, l = s === 1, u = e.values[0], d = t.off.has(0), f = t.waiting, p = o > lb, m = p ? /* @__PURE__ */ new Map() : null, h = [], g = Infinity, _ = -Infinity;
	for (let p = 0; p < o; p++) {
		let o = -1;
		if (l) u[p] !== null && (o = 0);
		else for (let t = 0; t < s; t++) if (e.values[t][p] !== null) {
			o = t;
			break;
		}
		if (o < 0) continue;
		let v = n(a.x[p] ?? 0), y = r(a.y[p] ?? 0), b = i(c ? p : 0), x = m ? ub(o, v, y, b) : 0, S = m?.get(x);
		if (S) {
			(S.merged ??= []).push(p);
			continue;
		}
		v < g && (g = v), v > _ && (_ = v);
		let C = l ? !d && !f?.(0, p) : !t.off.has(o) && !f?.(o, p), w = {
			row: p,
			x: v,
			y,
			radius: b,
			series: o,
			step: 0,
			on: C
		};
		m?.set(x, w), h.push(w);
	}
	let v = Math.min(h.length - 1, sb);
	if (v > 0) {
		if (p) {
			let e = _ - g || 1;
			for (let t = 0; t < h.length; t++) h[t].step = (h[t].x - g) / e * v;
		} else {
			let e = [...h].sort((e, t) => e.x - t.x || e.row - t.row);
			for (let t = 0; t < e.length; t++) e[t].step = t * v / (h.length - 1);
		}
	}
	return c ? h.sort((e, t) => t.radius - e.radius || e.row - t.row) : h;
}, fb = (e, t, n) => {
	let r = Gy(e, t, n), i = e.points;
	if (!r || !i) return {
		width: t.width,
		height: 0,
		marks: []
	};
	let a = db(e, t, r.x.at, r.y.at), o = e.series.length > 1, s = (t.css ?? kn).scatter.ease || void 0, c = a.map((e) => ({
		kind: "point",
		key: `point|${e.row}`,
		class: "tablechart-point",
		style: "",
		row: e.step,
		source: {
			series: e.series,
			row: e.row
		},
		data: { marker: o ? ob[e.series % ob.length] : "circle" },
		opacity: e.on && !t.empty ? 1 : 0,
		x: e.x,
		y: e.y,
		shape: o ? ob[e.series % ob.length] : "circle",
		open: !1,
		size: e.radius,
		ease: s,
		...e.merged ? { merged: e.merged } : {}
	})), l = Yy(r, e, t, n), u = ab(e, r, n), d = (e, t) => Math.abs(e - t) < .5, f = l.under.filter((e) => !u.lines.some((t) => d(t.x1, t.x2) === d(e.x1, e.x2) && d(t.x1, e.x1) && d(t.y1, e.y1))), p = [...f, ...u.lines], m = p.filter((e) => d(e.y1, e.y2)).map((e) => e.y1), h = p.filter((e) => d(e.x1, e.x2)).map((e) => e.x1), g = Vy(f, Je(n, "tablechart-grid"), m, h), _ = nb(e, t, r, a, n, {
		taken: u.boxes,
		lines: [...u.lines, ...g]
	}), v = {
		left: r.left,
		top: r.top,
		right: r.right,
		bottom: r.bottom
	};
	return {
		width: r.width,
		height: r.height,
		marks: [
			...g,
			...u.lines,
			...c,
			...l.over,
			...l.texts,
			...u.corners,
			..._
		],
		plot: v,
		value: {
			atOf: () => r.x.at,
			across: !0,
			atY: r.y.at
		}
	};
}, pb = 6, mb = 2, hb = (e) => e.marks.filter((e) => e.kind === "point" && e.opacity > 0 && e.source?.row !== void 0), gb = (e) => new Map(hb(e).map(({ x: e, y: t, size: n, source: r }) => [r?.row ?? 0, {
	left: e - n,
	top: t - n,
	right: e + n,
	bottom: t + n
}])), _b = (e, t, n) => {
	let [r, i] = [null, pb];
	for (let a of hb(e)) {
		let e = Math.max(Math.hypot(a.x - t, a.y - n) - a.size, 0);
		(e < i || e === i && r && a.size < r.size) && ([r, i] = [a, e]);
	}
	return r?.source?.row ?? null;
}, vb = (e, t) => e?.marks.find((e) => e.kind === "point" && e.source?.row === t)?.merged ?? [], yb = {
	scene: fb,
	build: "rows",
	read: dy,
	legendMore: (e) => {
		let t = e.points;
		if (!t?.titles.size) return null;
		let n = document.createElement("span");
		n.dataset.size = "", n.style.setProperty("--n", "0"), n.setAttribute("aria-hidden", "true"), n.innerHTML = "<svg class=\"tablechart-sample\" data-size viewBox=\"0 0 24 12\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"8\" r=\"2.6\"/><circle cx=\"15.5\" cy=\"6\" r=\"4.8\"/></svg><span></span>";
		let r = n.lastElementChild;
		return r.textContent = t.titles.size, t.keys.size && e.keyAttribute && r.setAttribute(e.keyAttribute, t.keys.size), n;
	},
	pointing: {
		rowAt: _b,
		areas: gb,
		tip: (e, t, { off: n, title: r, keyOf: i, scene: a }) => {
			let o = e.points;
			if (!o) return null;
			let s = (t) => e.values.findIndex((e) => e[t] !== null), c = (e) => o.x[e] === o.x[t] && o.y[e] === o.y[t] && s(e) >= 0 && !n.has(s(e)), l = e.names.flatMap((e, n) => n === t || c(n) ? [n] : []), u = (e) => Math.abs(o.size?.[e] ?? 0), d = l.reduce((e, t) => u(t) > u(e) ? t : e, l[0]), f = vb(a, d), p = [...l.filter((e) => e !== d), ...f.filter((e) => !l.includes(e))], m = f.length ? p.slice(0, mb) : p, h = m.length < p.length ? `+${p.length - m.length}` : void 0, [g, _] = [d, m];
			return e.series.length > 1 ? {
				title: "",
				lines: [g, ..._].map((e) => ({
					name: r(e),
					value: "",
					key: i(s(e))
				})),
				note: h
			} : {
				title: r(g),
				lines: _.map((e) => ({
					name: r(e),
					value: ""
				})),
				note: h
			};
		},
		leavesOut: (e) => {
			let t = new Set(hb(e).map((e) => e.source?.row));
			return e.marks.some((e) => e.kind === "text" && e.key.startsWith("name|") && !e.opacity && e.data?.same === void 0 && t.has(e.source?.row));
		}
	},
	sample: (e) => ({
		shape: ob[e % ob.length],
		open: !1,
		line: "none"
	})
}, bb = {
	scene: Ey,
	build: "rows",
	read: gy,
	floats: !0,
	axis: !0,
	legend: !1,
	minBand: 4,
	pointing: {
		rowAt: Ay,
		areas: ky,
		tip: jy,
		leavesOut: () => !0
	},
	crosshair: Iy
}, xb = {
	base: "bar",
	read: xy,
	stacked: !0,
	mixes: !1,
	twoAxes: !1
}, Sb = /* @__PURE__ */ new Map(), Cb = (e) => {
	let t = e.match(/^url\(\s*["']?(.*?)["']?\s*\)$/);
	return t ? t[1] : null;
}, wb = (e) => e.replace(/\b(fill|stroke)="(?!none")[^"]*"/g, "$1=\"currentColor\"").replace(/(^|[;{\s"'])(fill|stroke)\s*:\s*(?!none\b)[^;}"']+/g, "$1$2: currentColor"), Tb = (e, t) => {
	let n = t ? new DOMParser().parseFromString(t, "image/svg+xml").documentElement : null, r = n?.nodeName === "svg";
	Sb.set(e, r ? {
		viewBox: n.getAttribute("viewBox") ?? "0 0 20 20",
		inner: wb(n.innerHTML)
	} : { href: e });
}, Eb = (e) => "inner" in e, Db = (e, t) => Sb.has(e) ? Sb.get(e) ?? null : (Sb.set(e, null), (/\.svg(?:[?#]|$)/i.test(e) || e.startsWith("data:image/svg") ? fetch(e).then((e) => e.ok ? e.text() : null) : Promise.resolve(null)).catch(() => null).then((n) => {
	Tb(e, n), t();
}), null), Ob = (e, t, n, r, i, a = "") => {
	let o = i ? ` transform="rotate(${i} ${t + r / 2} ${n + r / 2})"` : "", s = ` x="${t}" y="${n}" width="${r}" height="${r}"`;
	return "inner" in e ? `<g${o}><svg viewBox="${e.viewBox}"${s}${a}>${e.inner}</svg></g>` : `<image href="${e.href}"${s}${o}/>`;
}, kb = -10, Ab = (e) => `stroke="${e.ink}" stroke-opacity="${e.opacity}" stroke-width="${e.width}" fill="none"`, jb = (e) => `fill="${e.ink}" fill-opacity="${e.opacity}"`, Mb = (e, t) => e(t / 4, t / 4) + e(t * 3 / 4, t * 3 / 4), Nb = (e, t, n) => `M${e},${t - n * .58} L${e + n / 2},${t + n * .29} L${e - n / 2},${t + n * .29}Z`, Pb = (e, t, n, r, i) => Eb(e) ? i(` color="${t.ink}" fill="currentColor" fill-opacity="${t.opacity}" stroke-opacity="${t.opacity}"`) : `<mask id="${n}-mask" style="mask-type: alpha">${i("")}</mask><rect width="${r}" height="${r}" ${jb(t)} mask="url(#${n}-mask)"/>`, Fb = (e, t, n, r, i) => {
	let a = Ab(n), o = jb(n), s = n.distance * Math.SQRT2, c = s, l;
	if (e === "stripes" || e === "backstripes" || e === "cross") {
		let t = `<path d="M-1,1 l2,-2 M0,${c} L${c},0 M${c - 1},${c + 1} l2,-2" ${a}/>`, n = `<path d="M-1,${c - 1} l2,2 M0,0 L${c},${c} M${c - 1},-1 l2,2" ${a}/>`;
		l = e === "stripes" ? t : e === "backstripes" ? n : t + n;
	} else if (e === "dots") l = Mb((e, t) => `<circle cx="${e}" cy="${t}" r="${n.dot}" ${o}/>`, c);
	else if (e === "rings") c = s * 1.2, l = Mb((e, t) => `<circle cx="${e}" cy="${t}" r="${n.dot * 1.6}" ${a}/>`, c);
	else if (e === "triangles") c = s * 1.5, l = Mb((e, t) => `<path d="${Nb(e, t, n.dot * 5)}" stroke-linejoin="round" ${a}/>`, c);
	else {
		let t = Cb(e), a = t ? Db(t, i) : null;
		if (!a) return null;
		c = n.distance * 1.6 * Math.SQRT2;
		let o = n.distance * 1.12;
		l = Pb(a, n, r, c, (e) => Mb((t, n) => Ob(a, t - o / 2, n - o / 2, o, kb, e), c));
	}
	return {
		size: c,
		markup: `<rect width="${c}" height="${c}" fill="${t}"/>${l}`
	};
}, Ib = (e, t, n, r, i) => {
	let a = {
		...n,
		width: .8,
		dot: 1.1
	}, o = `${Ab(a)} stroke-linecap="butt"`, s = jb(a), c = "";
	if (e === "stripes") c = `<path d="M0,10 L10,0" ${o}/>`;
	else if (e === "backstripes") c = `<path d="M0,0 L10,10" ${o}/>`;
	else if (e === "cross") c = `<path d="M0,10 L10,0 M0,0 L10,10" ${o}/>`;
	else if (e === "dots") c = `<circle cx="5" cy="5" r="1.1" ${s}/>`;
	else if (e === "rings") c = `<circle cx="5" cy="5" r="2.1" ${o}/>`;
	else if (e === "triangles") c = `<path d="${Nb(5, 5.3, 5.2)}" stroke-linejoin="round" ${o}/>`;
	else {
		let t = Cb(e), n = t ? Db(t, i) : null;
		if (!n) return null;
		c = Pb(n, a, r, 10, (e) => Ob(n, 1.5, 1.5, 7, kb, e));
	}
	let l = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="${t}"/>${c}</svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(l)}")`;
}, Lb = "http://www.w3.org/2000/svg", Rb = {
	up: 0,
	down: 1,
	total: 2
}, zb = /* @__PURE__ */ new WeakMap(), Bb = 0, Vb = (e, t) => {
	let n = ya(e);
	return Z(t, Uf, n) >= Z(t, Wf, n) ? "#fff" : "#000";
}, Hb = (e, t) => {
	for (let e of t.querySelectorAll("pattern[data-tile]")) e.remove();
	for (let e of t.querySelectorAll("[data-plain]")) e.style.removeProperty(e.classList.contains("tablechart-slice") ? "stroke" : "fill"), e.removeAttribute("data-plain");
	for (let t of e.querySelectorAll("[data-pattern]:not(th)")) t.removeAttribute("data-pattern"), t.style.removeProperty("--_pattern");
	for (let t of e.querySelectorAll("[data-on-pattern]")) t.removeAttribute("data-on-pattern"), t.style.removeProperty("--_under");
}, Ub = (e, t) => t.classList.contains("tablechart-slice") ? Number(t.getAttribute("data-slice") ?? 1) - 1 : t.hasAttribute("data-group-index") ? Number(t.getAttribute("data-group-index")) - 1 : e.dataset.chart === "waterfall" ? Rb[t.getAttribute("data-kind") ?? "up"] ?? 0 : Number(t.getAttribute("data-series") ?? 1) - 1, Wb = (e) => {
	let t = getComputedStyle(e), n = (e, n) => Number.parseFloat(t.getPropertyValue(e)) || n, r = G(e, 1, "--tablechart-pattern-width", "1px") ?? 1;
	return {
		marks: {
			opacity: n("--tablechart-pattern-opacity", .2),
			distance: G(e, 1, "--tablechart-pattern-size", "10px") ?? 10,
			width: r,
			dot: r * 1.1
		},
		squares: n("--tablechart-legend-pattern-opacity", .5)
	};
}, Gb = (e, t = e.querySelector("svg")) => {
	if (!t) return;
	Hb(e, t);
	let n = JSON.parse(e.getAttribute("data-patterns") ?? "null"), r = t.getBoundingClientRect().width;
	if (!n || !r) return;
	let i = t.viewBox.baseVal.width / r, a = Wb(e), o = Ia(e), s = () => Gb(e);
	zb.has(e) || zb.set(e, `tablechart-pattern-${++Bb}`);
	let c = zb.get(e), l = t.querySelector(":scope > defs"), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
	for (let r of t.querySelectorAll(":is(.tablechart-bar, .tablechart-piece):not(g), circle.tablechart-slice")) {
		let p = Ub(e, r), m = n[p];
		if (!m || m === "none") continue;
		let h = r.classList.contains("tablechart-slice") ? "stroke" : "fill", g = getComputedStyle(r)[h];
		if (!g || g.startsWith("url")) continue;
		let _ = `${p}|${g}`, v = u.get(_);
		if (!v) {
			let e = d.get(p) ?? 0;
			d.set(p, e + 1), v = `${c}-${p}${e ? `-${e}` : ""}`;
			let n = Fb(m, g, {
				...a.marks,
				ink: Vb(g, o)
			}, v, s);
			if (!n) continue;
			l ??= t.insertBefore(document.createElementNS(Lb, "defs"), t.firstChild);
			let r = document.createElementNS(Lb, "pattern");
			r.setAttribute("id", v), r.setAttribute("data-tile", ""), r.setAttribute("patternUnits", "userSpaceOnUse"), r.setAttribute("width", String(n.size * i)), r.setAttribute("height", String(n.size * i)), r.setAttribute("viewBox", `0 0 ${n.size} ${n.size}`), r.innerHTML = n.markup, l.append(r), u.set(_, v);
		}
		r.setAttribute("data-plain", g), r.style.setProperty(h, `url(#${v})`), f.has(p) || f.set(p, g);
	}
	let p = [
		...Array.from(e.querySelectorAll(".tablechart-name[data-place=\"legend\"][data-swatch=\"box\"][data-series]")).map((e) => [
			e,
			Number(e.dataset.series) - 1,
			Sa(ba(e, "var(--_sample)"))
		]),
		...Array.from(e.querySelectorAll(".tablechart-name[data-place=\"legend\"][data-swatch=\"box\"][data-group-index]")).map((e) => [
			e,
			Number(e.dataset.groupIndex) - 1,
			Sa(ba(e, "var(--_sample)"))
		]),
		...Array.from(e.querySelectorAll(".tablechart-categories span[data-slice]")).map((e) => [
			e,
			Number(e.dataset.slice) - 1,
			void 0
		])
	];
	for (let [e, t, r] of p) {
		let i = n[t], l = f.get(t) ?? r;
		if (!i || i === "none" || !l) continue;
		let u = Ib(i, l, {
			...a.marks,
			opacity: a.squares,
			ink: Vb(l, o)
		}, `${c}-square-${t}`, s);
		u && (e.setAttribute("data-pattern", ""), e.style.setProperty("--_pattern", u));
	}
	if (qf(e, "texthalos")) for (let t of e.querySelectorAll(".tablechart-value[data-place=\"inside\"]")) {
		let n = Xf(e, t)?.getAttribute("data-plain");
		n && (t.setAttribute("data-on-pattern", ""), t.style.setProperty("--_under", n));
	}
}, Kb = (e, t, n, r, i) => Fb(t, n, {
	...Wb(e).marks,
	ink: Vb(n, Ia(e))
}, r, i), qb = (e, t, n, r, i) => {
	let a = Wb(e);
	return Ib(t, n, {
		...a.marks,
		opacity: a.squares,
		ink: Vb(n, Ia(e))
	}, r, i);
}, Jb = [
	"stripes",
	"dots",
	"backstripes",
	"rings",
	"cross"
], Yb = (t, n) => {
	let r = t.closest("[data-chart-patterns]")?.getAttribute("data-chart-patterns"), i = n.patterns;
	if (r != null) try {
		i = r.trim() === "" || JSON.parse(r);
	} catch {
		console.warn(`[${e}] data-chart-patterns needs true, false or a JSON list, such as ["stripes", "dots"].`, t);
	}
	return i === !0 ? Jb : Array.isArray(i) && i.length ? i : null;
}, Xb = (e, t, n, r, i) => {
	let a = Yb(e, t), o = (e) => a ? a[e % a.length] : "none";
	if (r === "donut" || r === "pie") return a ? Array.from({ length: i }, (e, t) => o(t)) : null;
	if (r === "waterfall") return a ? [
		0,
		1,
		2
	].map(o) : null;
	let s = n.map((e, t) => e.pattern ?? (e.chart ? "none" : o(t)));
	return s.some((e) => e !== "none") ? s : null;
}, Zb = "http://www.w3.org/2000/svg", Qb = "data-paper-pattern", $b = /* @__PURE__ */ new WeakMap(), ex = (e, t) => {
	let n = document.createElementNS(Zb, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n.setAttribute(Qb, ""), n;
}, tx = (e) => {
	for (let t of e.querySelectorAll(`[${Qb}]`)) t.remove();
	for (let [t, n] of $b.get(e) ?? []) e.style.setProperty(t, n);
	$b.delete(e);
}, nx = (e, t, n) => {
	let r = `${t.id}-paper`, i = Number(t.getAttribute("width"));
	if (!e.getElementById(r)) {
		let e = ex("symbol", {
			id: r,
			viewBox: `0 0 ${i} ${i}`
		});
		e.innerHTML = t.innerHTML, n.append(e);
	}
	return {
		id: r,
		size: i
	};
}, rx = ({ mark: e, box: t, opacity: n, stroked: r }, i, a, o) => {
	let s = `${i.id}-clip-${o}`, c = ex("clipPath", { id: s }), l = e.cloneNode(!1);
	l.removeAttribute("id"), c.append(l), a.append(c);
	let u = ex("g", {
		"clip-path": `url(#${s})`,
		opacity: n
	}), { size: d } = i;
	for (let e = Math.floor(t.y / d) * d; e < t.y + t.height; e += d) for (let n = Math.floor(t.x / d) * d; n < t.x + t.width; n += d) u.append(ex("use", {
		href: `#${i.id}`,
		x: n,
		y: e,
		width: d,
		height: d
	}));
	if (e.after(u), !r) return;
	let f = e.cloneNode(!1);
	f.removeAttribute("id"), f.setAttribute(Qb, ""), f.style.fill = "none", u.after(f);
}, ix = {
	order: Xb,
	apply: Gb,
	tile: Kb,
	square: qb,
	paper: (e, t) => {
		if (tx(e), !t) return;
		let n = [];
		for (let t of e.querySelectorAll(":scope > [data-series]")) {
			let r = getComputedStyle(t), i = /url\("?#([^")]+)"?\)/.exec(r.fill)?.[1], a = i ? e.getElementById(i) : null;
			if (!(a instanceof SVGPatternElement) || r.visibility === "hidden" || !(Number(r.opacity) > 0)) continue;
			let o = t.getBBox();
			o.width && o.height && n.push({
				mark: t,
				pattern: a,
				box: o,
				opacity: r.opacity,
				stroked: r.stroke !== "none" && !!Number.parseFloat(r.strokeWidth)
			});
		}
		let r = ex("defs", {});
		e.append(r);
		let i = Array.from(e.style).filter((e) => e.startsWith("--_pattern-"));
		$b.set(e, i.map((t) => [t, e.style.getPropertyValue(t)]));
		for (let t of i) e.style.removeProperty(t);
		n.forEach((t, n) => rx(t, nx(e, t.pattern, r), r, n));
	}
}, ax = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}, ox = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]), sx = (...e) => {
	let t = {};
	for (let n of e) if (ax(n)) for (let e of Object.keys(n)) {
		if (ox.has(e)) continue;
		let r = n[e];
		t[e] = ax(r) ? sx(t[e], r) : r;
	}
	return t;
}, cx = [
	".js",
	".min.js",
	".mjs"
], lx = (() => {
	let e = import.meta;
	if (typeof e?.url == "string" && e.url !== "") return e.url;
	let t = typeof document < "u" ? document.currentScript : null;
	return t && "src" in t && t.src ? t.src : "";
})(), ux = (e) => {
	let t = e.lastIndexOf("/");
	return t === -1 ? "" : e.slice(0, t + 1);
}, dx = (e) => {
	let t = e.split(/[?#]/)[0];
	return t.slice(t.lastIndexOf("/") + 1);
}, fx = (e, t) => cx.some((n) => e === `${t}${n}`), px = [
	/\/@fs\//,
	/\/@id\//,
	/\/\.vite\/deps\//,
	/[?&][vt]=/
], mx = (e) => px.some((t) => t.test(e)), hx = (e) => {
	if (typeof document < "u") {
		let t = cx.map((t) => `script[src$="${e}${t}"]`).join(", "), n = document.querySelector(t)?.getAttribute("src");
		if (n) return { directory: ux(n) };
	}
	return lx && !mx(lx) && fx(dx(lx), e) ? { directory: ux(lx) } : { directory: null };
}, gx = (e) => hx(e).directory !== null, _x = /* @__PURE__ */ new Map(), vx = (e = "") => {
	let t = _x.get(e);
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
	let l = e !== "" && gx(e), u = {
		hasResolvableSource: l,
		hasWindow: n,
		hasDocument: r,
		isBundled: !l,
		isDevelopment: s || c,
		hasHMR: s,
		isViteDev: c
	};
	return _x.set(e, u), u;
}, yx = class {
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
		this.userConfigData = n, this.mergedConfig = sx(t, n);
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
	getEnvironmentInfo = () => vx(this.pluginId);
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
}, bx = "data-css-id", xx = (e, t) => new Promise((n, r) => {
	let i = document.createElement("link");
	i.rel = "stylesheet", i.href = t, i.setAttribute(bx, e);
	let a = setTimeout(() => {
		i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Timeout loading CSS from: ${t}`));
	}, 5e3);
	i.onload = () => {
		clearTimeout(a), n();
	}, i.onerror = () => {
		clearTimeout(a), i.parentNode && i.parentNode.removeChild(i), r(/* @__PURE__ */ Error(`[${e}] Failed to load CSS from: ${t}`));
	}, document.head.appendChild(i);
}), Sx = (e) => document.querySelectorAll(`[${bx}="${e}"]`).length > 0, Cx = 1e4, wx = (e) => new Promise((t) => {
	if (Tx(e)) return t(!0);
	if (typeof MutationObserver > "u") return t(!1);
	let n = !1, r = (e) => {
		n || (n = !0, i.disconnect(), clearTimeout(o), window.removeEventListener("load", a), t(e));
	}, i = new MutationObserver(() => {
		Tx(e) && r(!0);
	});
	i.observe(document.documentElement, {
		childList: !0,
		subtree: !0,
		attributeFilter: ["href", "rel"]
	});
	let a = () => requestAnimationFrame(() => r(Tx(e)));
	document.readyState === "complete" ? a() : window.addEventListener("load", a, { once: !0 });
	let o = setTimeout(() => r(Tx(e)), Cx);
}), Tx = (e) => {
	if (Sx(e)) return !0;
	try {
		return window.getComputedStyle(document.documentElement).getPropertyValue(`--cssimported-${e}`).trim() !== "";
	} catch {
		return !1;
	}
}, Ex = ((e) => new Proxy(e, { get: (e, t) => {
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
}()), Dx = /* @__PURE__ */ new Set(), Ox = (e, t) => {
	let n = `${e}::${t}`;
	Dx.has(n) || (Dx.add(n), console.warn(`[${e}] ${t}`));
}, kx = (e) => [`dist/plugin/${e}/${e}.css`, `plugin/${e}/${e}.css`], Ax = (e) => typeof e == "string" && e.trim() !== "", jx = async (e, t) => {
	let { cssautoload: n, csspath: r, debug: i = !1 } = t;
	if (n === !1 || r === !1) return i && console.log(`[${e}] CSS loading is switched off`), { status: "skipped" };
	if (Ax(r)) {
		let t = r.trim(), n = Tx(e), a = n && !!document.querySelector(`[data-css-id="${e}"]`);
		try {
			return await xx(e, t), i && console.log(`[${e}] CSS loaded from: ${t}`), n && Ox(e, `Loaded CSS from ${t}, but a stylesheet for this plugin was already on the page (${a ? "a tagged <link>" : "an import or inline <style>"}) — csspath adds one, it cannot remove one. Both are live and the cascade decides. Remove the other import or <link>, or drop csspath.`), {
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
	if (Tx(e)) return i && console.log(`[${e}] CSS is already imported, skipping`), { status: "present" };
	let { directory: a } = hx(e);
	if (a !== null || n === !0) {
		let t = [...a === null ? [] : [`${a}${e}.css`], ...kx(e)].filter((e, t, n) => n.indexOf(e) === t);
		for (let n of t) try {
			return await xx(e, n), i && console.log(`[${e}] CSS loaded from: ${n}`), {
				status: "loaded",
				path: n
			};
		} catch {
			i && console.log(`[${e}] No CSS at: ${n}`);
		}
		return console.warn(`[${e}] Could not load CSS. Tried: ${t.join(", ")}. Import the stylesheet yourself, or set csspath to where it is.`), { status: "failed" };
	}
	return wx(e).then((t) => {
		t || Ox(e, `CSS could not be autoloaded here, because the plugin is part of a bundle. Import it once in your own code: import 'reveal.js-${e}/${e}.css'`);
	}), { status: "advised" };
};
async function Mx(e, t) {
	if ("getEnvironmentInfo" in e && t) {
		let n = e, r = n.userConfig, i = "cssautoload" in r && r.cssautoload !== "auto" ? t.cssautoload : void 0;
		return jx(n.pluginId, {
			...t,
			cssautoload: i
		});
	}
	let { id: n, cssautoload: r, csspath: i, debug: a } = e;
	return jx(n, {
		cssautoload: r === "auto" ? void 0 : r,
		csspath: i,
		debug: a
	});
}
// src/plugin/js/config.ts
var Nx = "tablechart", Px = "tablechart-steps", Fx = "is-shown", Ix = {
	...u,
	controls: !1,
	watch: !1,
	replay: !0,
	buildonload: !0,
	cssautoload: !0,
	csspath: ""
}, Lx = "em, i, .fragment", Rx = (e, t) => {
	e.setAttribute("data-fragment", "");
	let n = t.getAttribute("data-fragment-index");
	n !== null && e.setAttribute("data-fragment-index", n), t.classList.remove("fragment"), t.removeAttribute("data-fragment-index"), t.classList.length || t.removeAttribute("class");
}, zx = (e) => {
	let t = Array.from(e.childNodes).filter((e) => e.nodeType === Node.ELEMENT_NODE || e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
	return t.length === 1 && t[0] instanceof Element ? t[0] : null;
}, Bx = (e) => {
	let t = [...Array.from(e.querySelectorAll("tbody tr")).map((e) => ({
		owner: e,
		cells: Array.from(e.children)
	})), ...Array.from(e.querySelector("thead tr:last-child")?.children ?? []).slice(1).map((e) => ({
		owner: e,
		cells: [e]
	}))];
	for (let { owner: e, cells: n } of t) {
		for (let t of n) t.classList.contains("fragment") && Rx(e, t);
		let t = n[0];
		if (t) for (let n = zx(t); n?.matches(Lx); n = zx(t)) Rx(e, n), n.replaceWith(...n.childNodes);
	}
}, Vx = (e, t) => {
	if (!t.length) return;
	let n = document.createElement("span");
	n.className = Px, n.setAttribute("aria-hidden", "true");
	for (let e of t) {
		let t = document.createElement("span");
		t.className = "fragment", e !== null && t.setAttribute("data-fragment-index", e), n.appendChild(t);
	}
	e.appendChild(n);
}, Hx = (e) => {
	let t = e.querySelectorAll(`:scope > .${Px} > .fragment`);
	if (!t.length) return null;
	let n = 0;
	for (let e of t) e.classList.contains("visible") && n++;
	return n;
}, Ux = "tablechart-measuring";
dl("scatter", yb), dl("candlestick", bb), dl("diverging", xb), A_(ix);
var Wx = (e) => {
	for (let t = e.parentElement; t && t.tagName !== "SECTION"; t = t.parentElement) if (t.dataset.entrance) return !0;
	return !1;
}, Gx = (e) => Math.max(0, ...getComputedStyle(e ?? document.body).transitionDuration.split(",").map((e) => Number.parseFloat(e) * 1e3 || 0)), Kx = async (e, t, n) => {
	let r = t.getConfig(), i = r.view === "print" || /print-pdf/gi.test(window.location.search);
	Ex && (n.debug || r.debug) && (Ex.initialize(!0, Nx), Ex.log("Tablechart debugging enabled."));
	let a = t.getViewportElement() ?? document.body, o = Array.from(a.querySelectorAll(n.selector)).filter((e) => e.tagName !== "TH");
	if (n.tooltipparent ??= a.querySelector(".slides"), !o.length) return;
	await Mx(e, n), n.langattribute = r.internation?.langattribute || n.langattribute;
	let s = n.animate && !i;
	if (s) for (let e of o) Bx(e);
	let c = /* @__PURE__ */ new Set();
	for (let e of o) c.add(e.closest("section") ?? a);
	let l = s ? n : {
		...n,
		animate: !1
	}, u = (await Promise.all([...c].map((e) => sy(l, e)))).flatMap((e) => e.charts);
	for (let { figure: e } of u) getComputedStyle(e).getPropertyValue("--tablechart-tooltip-surface").trim() || e.style.setProperty("--tablechart-tooltip-surface", "oklch(from var(--tablechart-surface, var(--_surface, Canvas)) calc(l + 0.06) c h)");
	for (let e of u) Vx(e.figure, e.stepIndexes);
	let d = (e) => {
		let t = e.key === " " || e.key === "Enter";
		(e.defaultPrevented || t && e.target.closest("button")) && e.stopPropagation();
	};
	for (let { figure: e } of u) e.addEventListener("keydown", d);
	for (let { figure: e } of u) {
		let t = e.querySelector(":scope > figcaption");
		if (!t?.id || t.dataset.name) continue;
		let n = t.parentElement?.closest("[id], [data-name]"), r = n?.dataset.name || n?.id;
		r && (t.dataset.name = r);
	}
	let f = () => {
		a.classList.add(Ux), t.layout(), a.classList.remove(Ux);
	};
	window.addEventListener("load", f, { once: !0 });
	let p = !1;
	t.on("ready", () => {
		p = !0;
	});
	let m = !1, h = !1, g = () => {
		p && !m && (b ? (m = !0, requestAnimationFrame(() => {
			m = !1, f();
		})) : h = !0);
	}, _ = (e) => {
		if (!e.figure.closest("section")?.classList.contains("present")) return !1;
		let t = e.figure.closest(".fragment");
		return !t || t.classList.contains("visible");
	}, v = () => {
		if (!i) for (let e of u) e.figure.inert = !_(e);
	};
	v();
	for (let e of [
		"ready",
		"slidechanged",
		"fragmentshown",
		"fragmenthidden"
	]) t.on(e, v);
	let y = (e) => e.figure.clientWidth > 0, b = !0, x = !0, S = () => {
		for (let e of u) {
			let t = Hx(e.figure);
			if (t !== null && e.stepTo(t), !(y(e) && _(e))) {
				let t = e.figure.classList.contains(Fx);
				if (t && !n.replay && !e.steps) continue;
				e.hide(t && !e.figure.closest("section")?.classList.contains("present"));
			} else e.figure.classList.contains("is-shown") || (x && !n.buildonload && !Wx(e.figure) ? e.show(!0) : e.show());
		}
	}, C = !1, w = () => {
		C || (C = !0, requestAnimationFrame(() => {
			C = !1, S();
		}));
	};
	for (let e of u) {
		let t = !1, r = e.figure.offsetHeight, i = e.figure.clientWidth;
		new ResizeObserver(() => {
			t || (t = !0, requestAnimationFrame(() => {
				t = !1, e.figure.offsetHeight !== r && (r = e.figure.offsetHeight, g());
				let a = !i && e.figure.clientWidth > 0;
				i = e.figure.clientWidth, a && n.animate && b && w();
			}));
		}).observe(e.figure);
	}
	if (n.animate) {
		let e, n = () => {
			clearTimeout(e), b = !0, h && (h = !1, g()), S();
		};
		t.on("slidetransitionend", async () => {
			let e = t.getCurrentSlide(), r = [e, e?.parentElement?.matches("section.stack") ? e.parentElement : null].flatMap((e) => e ? e.getAnimations() : []).filter((e) => e.playState === "running");
			await Promise.all(r.map((e) => e.finished.catch(() => void 0))), t.getCurrentSlide() === e && n();
		}), t.on("slidechanged", () => {
			p && (x = !1), b = !1, clearTimeout(e), e = setTimeout(n, Gx(t.getCurrentSlide()) + 50);
		}), t.on("ready", n);
		let r = () => {
			x = !1, S();
		};
		t.on("fragmentshown", r), t.on("fragmenthidden", r), S();
	}
	Ex?.log?.(`Tablechart started ${u.length} chart(s).`);
}, qx = () => new yx(Nx, Kx, Ix).createInterface();
export { qx as default };
