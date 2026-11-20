import { createEffect, createSignal, createUniqueId, on, Show } from "solid-js";
import { DotGridLoader } from "~/components/DotGridLoader";
import { type BackgroundLoad, useScreenshotEditorContext } from "./context";

const LOAD_TIMEOUT_MS = 20_000;
const FADE_OUT_MS = 450;

type Rect = { x: number; y: number; width: number; height: number };

export function BackgroundLoadOverlay(props: {
	bounds: Rect;
	imageRect: Rect;
	cssWidth: number;
	cssHeight: number;
}) {
	const { backgroundLoad, setBackgroundLoad } = useScreenshotEditorContext();
	const [shown, setShown] = createSignal<BackgroundLoad | null>(null);
	const [leaving, setLeaving] = createSignal(false);
	const id = createUniqueId();

	let fadeTimer: ReturnType<typeof setTimeout> | undefined;
	let timeoutTimer: ReturnType<typeof setTimeout> | undefined;

	createEffect(
		on(backgroundLoad, (load) => {
			clearTimeout(fadeTimer);
			clearTimeout(timeoutTimer);
			if (load) {
				setLeaving(false);
				setShown(load);
				timeoutTimer = setTimeout(
					() => setBackgroundLoad(null),
					LOAD_TIMEOUT_MS,
				);
				return;
			}
			if (!shown()) return;
			setLeaving(true);
			fadeTimer = setTimeout(() => {
				setShown(null);
				setLeaving(false);
			}, FADE_OUT_MS);
		}),
	);

	const blur = () => Math.max(props.bounds.width, props.bounds.height) / 40;

	return (
		<Show when={shown()}>
			{(load) => (
				<div
					class="absolute top-0 left-0 pointer-events-none"
					style={{
						width: `${props.cssWidth}px`,
						height: `${props.cssHeight}px`,
						"z-index": 11,
						opacity: leaving() ? 0 : 1,
						transition: `opacity ${FADE_OUT_MS}ms ease-out`,
					}}
				>
					<style>{`
						@keyframes capt-bg-sweep {
							from { transform: translateX(-120%); }
							to { transform: translateX(120%); }
						}
						@keyframes capt-bg-breathe {
							0%, 100% { opacity: 0.85; }
							50% { opacity: 1; }
						}
						@keyframes capt-bg-in {
							from { opacity: 0; transform: scale(1.04); }
							to { opacity: 1; transform: scale(1); }
						}
					`}</style>
					<svg
						viewBox={`${props.bounds.x} ${props.bounds.y} ${props.bounds.width} ${props.bounds.height}`}
						width="100%"
						height="100%"
						aria-hidden="true"
						style={{ animation: "capt-bg-in 320ms ease-out both" }}
					>
						<defs>
							<mask id={`${id}-hole`}>
								<rect
									x={props.bounds.x}
									y={props.bounds.y}
									width={props.bounds.width}
									height={props.bounds.height}
									fill="white"
								/>
								<rect
									x={props.imageRect.x}
									y={props.imageRect.y}
									width={props.imageRect.width}
									height={props.imageRect.height}
									fill="black"
								/>
							</mask>
							<filter
								id={`${id}-blur`}
								x="-10%"
								y="-10%"
								width="120%"
								height="120%"
							>
								<feGaussianBlur stdDeviation={blur()} />
							</filter>
							<linearGradient id={`${id}-sweep`} x1="0" x2="1" y1="0" y2="0">
								<stop offset="0" stop-color="white" stop-opacity="0" />
								<stop offset="0.5" stop-color="white" stop-opacity="0.35" />
								<stop offset="1" stop-color="white" stop-opacity="0" />
							</linearGradient>
						</defs>
						<g mask={`url(#${id}-hole)`}>
							<rect
								x={props.bounds.x}
								y={props.bounds.y}
								width={props.bounds.width}
								height={props.bounds.height}
								fill={load().color ?? "#1b2d6b"}
							/>
							<image
								href={load().thumbUrl}
								x={props.bounds.x}
								y={props.bounds.y}
								width={props.bounds.width}
								height={props.bounds.height}
								preserveAspectRatio="xMidYMid slice"
								filter={`url(#${id}-blur)`}
								style={{
									animation: "capt-bg-breathe 1.6s ease-in-out infinite",
								}}
							/>
							<rect
								x={props.bounds.x}
								y={props.bounds.y}
								width={props.bounds.width}
								height={props.bounds.height}
								fill={`url(#${id}-sweep)`}
								style={{
									"transform-box": "fill-box",
									animation: "capt-bg-sweep 1.4s ease-in-out infinite",
								}}
							/>
						</g>
					</svg>
					<div class="flex absolute bottom-3 left-1/2 gap-2 items-center px-2.5 h-7 text-[11px] font-medium text-white rounded-md -translate-x-1/2 bg-black/55 backdrop-blur-sm">
						<DotGridLoader class="size-3.5" />
						<span>
							{load().targetRevision == null
								? "Downloading photo"
								: "Applying photo"}
						</span>
					</div>
				</div>
			)}
		</Show>
	);
}
