import log from "@engine/modules/logger.ts";
import { listener, Events } from "@engine/systems/events";

const Plugin: GamePlugin = {
    async register(_engine: EngineAPI, manifest: PluginManifest) {
        listener.on(Events.PLAYER_CHAT, ({ player, message, mapName }: {
            player: PlayerData;
            message: string;
            mapName: string;
        }) => { log.info(`[${manifest.name}] ${player.username} @ ${mapName}: ${message}`); });
    },

    // Optional, only needed if you want to do some cleanup when the plugin is unregistered
    async unregister(manifest: PluginManifest) {
        log.info(`[${manifest.name}] Unregistering...`);
    },
};

export default Plugin;