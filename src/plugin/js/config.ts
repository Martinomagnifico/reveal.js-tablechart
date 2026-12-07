import { type TablechartConfig, defaultConfig as tablechartDefaults } from "@martinomagnifico/tablechart";

// The plugin id, and the prefix on anything this plugin prints to the console.
export const PLUGIN_ID = "tablechart";

// The hidden fragments that drive the steps of a stepped chart.
export const STEPS_CLASS = "tablechart-steps";

// A chart in a sequence that waits for its turn, hidden.
export const QUEUED_CLASS = "tablechart-queued";

// Tablechart sets these on a chart once its build starts and once it has ended.
export const SHOWN_CLASS = "is-shown";
export const BUILT_CLASS = "is-built";

/** How the charts in one group follow each other. See `Config.sequence`. */
export type Sequence = "together" | "delay" | "after";
export const SEQUENCES: readonly Sequence[] = ["together", "delay", "after"];

/** The options of Tablechart, and the ones only a presentation needs. */
export interface Config extends TablechartConfig {
	/**
	 * How the charts on one slide follow each other, as PowerPoint puts it:
	 * `together` starts them all at once, `delay` starts each `sequencedelay`
	 * milliseconds after the one before it started, and `after` starts each once
	 * the one before it has finished, `sequencedelay` later. A slide, or any
	 * element holding charts, says otherwise with `data-chart-sequence` and
	 * `data-chart-delay`.
	 */
	sequence: Sequence;
	/** Milliseconds between two charts in a `delay` or an `after` sequence. */
	sequencedelay: number;
	/**
	 * Build the charts on the slide the deck opens on, also after a reload. `false`
	 * shows them whole, as they are when you get back to a slide you left built.
	 */
	buildonload: boolean;
	/** Load the stylesheet of the plugin by itself. */
	cssautoload: boolean;
	/** Where the stylesheet is, if it is not next to the plugin. */
	csspath: string;
}

export const defaultConfig: Config = {
	...tablechartDefaults,
	// Reveal's fragments step a chart, so it has no buttons of its own.
	controls: false,
	// The plugin builds a chart when its slide or fragment is shown, not when it is in view.
	watch: false,
	// A chart builds again each time its slide comes back. `false` builds it once: it stays built after that.
	// A chart with steps follows its fragments either way.
	replay: true,
	sequence: "together",
	sequencedelay: 0,
	buildonload: true,
	cssautoload: true,
	csspath: "",
};
