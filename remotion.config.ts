import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs
 */

Config.setVideoImageFormat("jpeg");
Config.setDelayRenderTimeoutInMilliseconds(1200000);
Config.overrideWebpackConfig(enableTailwind);
