import "@martinomagnifico/tablechart/style.css";
import "../css/index.scss";

import { addType, init as makeCharts, type TablechartChart, usePatterns } from "@martinomagnifico/tablechart";
import { candlestick, diverging, scatter } from "@martinomagnifico/tablechart/additional-types";
import { patterns } from "@martinomagnifico/tablechart/patterns";
import {
	pluginDebug as debug,
	PluginBase,
	pluginCSS,
	type RevealInstance,
} from "reveal.js-plugintoolkit";
import {
	type Config,
	defaultConfig,
	PLUGIN_ID,
	SHOWN_CLASS,
} from "./config";
import { createSteps, readMarkdownSteps, restep } from "./functions/steps";

// On the viewport while the deck measures its slides. See `measure` below.
const MEASURING_CLASS = "tablechart-measuring";

// The additional types and the patterns of Tablechart: a presentation has them all, without loading another script.
addType("scatter", scatter);
addType("candlestick", candlestick);
addType("diverging", diverging);
usePatterns(patterns);

// A figure inside something that announces its entrance, such as an Appearance
// container. It builds when the container is in, not at once.
const inContainer = (figure: HTMLElement): boolean => {
	for (
		let node = figure.parentElement;
		node && node.tagName !== "SECTION";
		node = node.parentElement
	) {
		if (node.dataset.entrance) return true;
	}
	return false;
};

// The longest transition the browser reports for a slide, in milliseconds. Read
// rather than assumed, so a deck's transition speed, a slide's own
// `data-transition-speed`, and `transition: "none"` all come out right.
const transitionMS = (section: HTMLElement | null): number =>
	Math.max(
		0,
		...getComputedStyle(section ?? document.body)
			.transitionDuration.split(",")
			.map((duration) => Number.parseFloat(duration) * 1000 || 0)
	);

const init = async (
	plugin: PluginBase<Config>,
	deck: RevealInstance,
	config: Config
): Promise<void> => {
	const deckConfig = deck.getConfig() as {
		debug?: boolean;
		view?: string;
		internation?: { langattribute?: string };
	};

	// Reveal settles this from the query string before a plugin starts, so a chart
	// knows it is going to paper while it is still being made. The older spelling is
	// read too, since a deck may still be linked to with it.
	const printing = deckConfig.view === "print" || /print-pdf/gi.test(window.location.search);

	if (debug && (config.debug || deckConfig.debug)) {
		debug.initialize(true, PLUGIN_ID);
		debug.log("Tablechart debugging enabled.");
	}

	const viewport = deck.getViewportElement() ?? document.body;
	const found = Array.from(viewport.querySelectorAll<HTMLElement>(config.selector)).filter(
		(element) => element.tagName !== "TH"
	);

	// The tooltip goes in the slides, so it has their scale on every screen, unless a deck says otherwise.
	config.tooltipparent ??= viewport.querySelector<HTMLElement>(".slides");
	if (!found.length) return;

	await pluginCSS(plugin, config);

	// Internation names the attribute it translates by; a deck using it with a
	// renamed attribute should get its chart labels tagged the same way.
	config.langattribute = deckConfig.internation?.langattribute || config.langattribute;

	// On paper, and without animation, nobody steps through a chart, so it has no steps and is shown whole.
	const stepping = config.animate && !printing;
	if (stepping) for (const element of found) readMarkdownSteps(element);

	// A chart from Markdown or from a JSON file becomes the same figure an HTML chart
	// has, and translation keys are added. This is awaited here, in init, because
	// Reveal starts the next plugin only once this one is done: a translation plugin
	// after Tablechart still finds every label. A slide at a time: Internation
	// translates per slide, so two charts may use the same translation keys on
	// different slides.
	const slides = new Set<HTMLElement>();
	for (const element of found) slides.add(element.closest("section") ?? viewport);
	const options = stepping ? config : { ...config, animate: false };
	const charts = (
		await Promise.all([...slides].map((slide) => makeCharts(options, slide)))
	).flatMap((made) => made.charts);

	// Tablechart measures the colour behind a chart, such as a card or the slide. A dark theme does not set
	// `color-scheme: dark`, so the tooltip is that colour, a little lighter, rather than white with light text.
	for (const { figure } of charts) {
		if (getComputedStyle(figure).getPropertyValue("--tablechart-tooltip-surface").trim()) continue;
		figure.style.setProperty(
			"--tablechart-tooltip-surface",
			"oklch(from var(--tablechart-surface, var(--_surface, Canvas)) calc(l + 0.06) c h)"
		);
	}

	// Tablechart plans the steps of a chart; Reveal's fragments drive them, one hidden fragment per step.
	for (const chart of charts) createSteps(chart.figure, chart.stepIndexes);

	// A key that a chart uses does not reach Reveal: an arrow key on a focused plot, Escape that closes its tooltip,
	// and Space or Enter on a button such as a name in the legend.
	const keepKey = (event: KeyboardEvent) => {
		const pressed = event.key === " " || event.key === "Enter";
		if (event.defaultPrevented || (pressed && (event.target as Element).closest("button"))) event.stopPropagation();
	};
	for (const { figure } of charts) figure.addEventListener("keydown", keepKey);

	// Internation before 2.1.0 looked up keys under the caption's generated id; `data-name` points it back to the slide.
	// TODO: remove once decks use Internation 2.1.0 or later, which always looks up keys under the slide.
	for (const { figure } of charts) {
		const caption = figure.querySelector<HTMLElement>(":scope > figcaption");
		if (!caption?.id || caption.dataset.name) continue;
		const scope = caption.parentElement?.closest<HTMLElement>("[id], [data-name]");
		const name = scope?.dataset.name || scope?.id;
		if (name) caption.dataset.name = name;
	}

	// Reveal centres a slide on the height it measures, and it measures before pass
	// 3 has given the figure one. Whatever pass 3 then adds hangs below the centre
	// the deck settled on, so the deck is asked to measure again. Only a deck that
	// opens straight onto a chart slide sees it — a reload with `history: true` —
	// because every later slide change lays the deck out anyway.
	//
	// Reveal measures the height a slide's content reaches, and an element that
	// another plugin such as Appearance is sliding in reaches further while it
	// moves. So while the deck measures, transforms on the slides are switched off,
	// and the slide is centred on where everything ends up. It is switched on again
	// before the browser draws anything, so nothing moves on screen.
	const measure = () => {
		viewport.classList.add(MEASURING_CLASS);
		// `layout()` has been on the deck since 3.x; the toolkit's interface only
		// names what the toolkit itself calls.
		(deck as unknown as { layout(): void }).layout();
		viewport.classList.remove(MEASURING_CLASS);
	};

	// Reveal lays the deck out again when the page has loaded, while elements may
	// be moving in. This runs right after it, so the slide is centred again before
	// it is drawn.
	window.addEventListener("load", measure, { once: true });

	// Deck-wide, and once a frame: a re-layout can resize the very figures that
	// asked for it, and one pass settles every chart that moved in that frame. Only
	// once the deck is ready: before that, the deck's own first layout measures the
	// charts as they are.
	let ready = false;
	deck.on("ready", () => {
		ready = true;
	});
	let recentring = false;
	// Not while the deck is moving. A chart on a slide that has just come within
	// reach is laid out then, and asks for this, but the slides that move are laid
	// out again in the middle of their transition, and Safari shows that as a jump.
	// The settle below measures once they have come to rest.
	let recentreLater = false;
	const recentre = () => {
		if (!ready || recentring) return;
		if (!settled) {
			recentreLater = true;
			return;
		}
		recentring = true;
		requestAnimationFrame(() => {
			recentring = false;
			measure();
		});
	};

	// What counts as a chart being up. A figure inside a fragment waits for that
	// fragment rather than for the slide: the same rule a list follows, where the
	// container opens and what is inside it builds. The nearest fragment decides, so
	// a figure in a fragmented panel follows the panel rather than itself.
	const shown = (chart: TablechartChart): boolean => {
		if (!chart.figure.closest("section")?.classList.contains("present")) return false;
		const fragment = chart.figure.closest(".fragment");
		return fragment ? fragment.classList.contains("visible") : true;
	};

	// A chart that is not showing cannot get focus: the Tab key would move the deck to it and open its tooltip there.
	const reach = () => {
		if (printing) return;
		for (const chart of charts) chart.figure.inert = !shown(chart);
	};
	reach();
	for (const event of ["ready", "slidechanged", "fragmentshown", "fragmenthidden"]) deck.on(event, reach);

	// A figure is only shown once it has a width: a slide that is not showing has
	// none, and a chart built at no width has nothing to animate.
	const placed = (chart: TablechartChart): boolean => chart.figure.clientWidth > 0;

	// False while the deck is moving. A chart drawn mid-transition is left to the
	// settle below, so that it animates on a slide that has come to rest.
	let settled = true;

	// True until the presenter first moves: a slide change or a fragment. With
	// `buildonload: false`, a chart on the slide the deck opens on is simply there,
	// as a reload leaves it, rather than building.
	let opening = true;

	const sync = () => {
		for (const chart of charts) {
			const taken = restep(chart.figure);
			if (taken !== null) chart.stepTo(taken);

			if (!(placed(chart) && shown(chart))) {
				const up = chart.figure.classList.contains(SHOWN_CLASS);
				// With `replay: false`, a chart that has built stays built. Not one with
				// steps, which follows its fragments.
				if (up && !config.replay && !chart.steps) continue;
				// On a slide that has gone, nobody sees the marks move back, so they are
				// back at once, rather than building backwards off screen for seconds.
				chart.hide(up && !chart.figure.closest("section")?.classList.contains("present"));
				continue;
			}

			if (chart.figure.classList.contains(SHOWN_CLASS)) continue;

			// On the slide the deck opens on, without `buildonload`: there at once, its
			// text and annotations too. Not in a container that comes in, such as an
			// Appearance panel, which builds when it is in.
			if (opening && !config.buildonload && !inContainer(chart.figure)) {
				chart.show(true);
				continue;
			}

			// Tablechart waits for a container that animates in, such as an Appearance panel, and for its turn in a `data-chart-sequence`.
			chart.show();
		}
	};

	// Once a frame, so the charts placed in the same frame, as on a page that opens
	// on their slide, start together.
	let syncing = false;
	const syncSoon = () => {
		if (syncing) return;
		syncing = true;
		requestAnimationFrame(() => {
			syncing = false;
			sync();
		});
	};

	// Tablechart renders a chart again at a new width. The plugin only follows the
	// height, so the deck centres the slide again, and a chart that gets its first
	// width takes its turn to build. The work is a frame after the observer speaks:
	// a write inside a resize callback makes a browser report a loop that did not settle.
	for (const chart of charts) {
		let queued = false;
		let height = chart.figure.offsetHeight;
		let width = chart.figure.clientWidth;
		new ResizeObserver(() => {
			if (queued) return;
			queued = true;
			requestAnimationFrame(() => {
				queued = false;
				if (chart.figure.offsetHeight !== height) {
					height = chart.figure.offsetHeight;
					recentre();
				}
				const first = !width && chart.figure.clientWidth > 0;
				width = chart.figure.clientWidth;
				if (first && config.animate && settled) syncSoon();
			});
		}).observe(chart.figure);
	}

	if (config.animate) {
		// A chart waits for its slide to come to rest: bars growing while the slide
		// they sit on is still moving read as one smeared gesture. Reveal only fires
		// slidetransitionend when a transition actually ran, so a timer as long as the
		// slide's own transition stands in for the decks and the steps that have none.
		// Whichever comes first wins, and the grace keeps that normally being the event.
		let settling: ReturnType<typeof setTimeout>;
		const settle = () => {
			clearTimeout(settling);
			settled = true;
			if (recentreLater) {
				recentreLater = false;
				recentre();
			}
			sync();
		};
		// Reveal sends slidetransitionend for the first transition that ends on any
		// section while a change runs, not only on the slide that moved. A section
		// elsewhere in the deck can end one straight away, and then the event comes
		// long before this slide has arrived. So the slide's own transitions, and its
		// stack's, are waited for. With none running this settles at once.
		deck.on("slidetransitionend", async () => {
			const slide = deck.getCurrentSlide();
			const stack = slide?.parentElement?.matches("section.stack")
				? slide.parentElement
				: null;
			const moving = [slide, stack]
				.flatMap((el) => (el ? el.getAnimations() : []))
				.filter((animation) => animation.playState === "running");
			// A transition that is cancelled, because the deck moved on, rejects.
			await Promise.all(moving.map((animation) => animation.finished.catch(() => undefined)));
			if (deck.getCurrentSlide() === slide) settle();
		});
		deck.on("slidechanged", () => {
			// Reveal goes to the slide in the address as it starts, before it is ready:
			// that is still the slide the deck opens on.
			if (ready) opening = false;
			settled = false;
			clearTimeout(settling);
			settling = setTimeout(settle, transitionMS(deck.getCurrentSlide()) + 50);
		});
		deck.on("ready", settle);

		// A fragment is a keypress rather than a move: nothing is sliding, so the
		// chart it holds can build at once. Going back hides it again, which resets
		// the marks so that the step can be played a second time.
		const step = () => {
			opening = false;
			sync();
		};
		deck.on("fragmentshown", step);
		deck.on("fragmenthidden", step);

		sync();
	}

	debug?.log?.(`Tablechart started ${charts.length} chart(s).`);
};

export default () => {
	const plugin = new PluginBase(PLUGIN_ID, init, defaultConfig);
	return plugin.createInterface();
};
