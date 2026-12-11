import { type TablechartConfig, defaultConfig as tablechartDefaults } from "@martinomagnifico/tablechart";

// The plugin id, and the prefix on anything this plugin prints to the console.
export const PLUGIN_ID = "tablechart";

// The hidden fragments that drive the steps of a stepped chart.
export const STEPS_CLASS = "tablechart-steps";

// A chart in a sequence that waits for its turn, hidden.
export const QUEUED_CLASS = "tablechart-queued";

// Tablechart sets this on a chart once its build starts.
export const SHOWN_CLASS = "is-shown";

/** The options of Tablechart, and the ones only a presentation needs. */
export interface Config extends TablechartConfig {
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
	buildonload: true,
	cssautoload: true,
	csspath: "",
};
