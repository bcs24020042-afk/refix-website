export type DeviceCategory = "Smartphone" | "Laptop" | "Tablet" | "Handheld Console";
export type RepairType = "Screen" | "Battery" | "Charging Port" | "Thermal Paste/Fan";
export type Difficulty = "Easy" | "Moderate" | "Advanced";
export type ComponentId =
  | "chassis" | "screen" | "battery" | "board" | "speaker" | "charging-port"
  | "fan" | "heatsink" | "shield" | "card-reader";

export interface RepairStep {
  readonly title: string;
  readonly instruction: string;
  readonly targetId: ComponentId;
  /** Schematic anchor within the named view. Percent from top left, x right and y down. */
  readonly callout: {
    readonly view: "front" | "rear" | "interior" | "underside";
    readonly x: number;
    readonly y: number;
  };
}

export interface Diagnostic {
  readonly symptom: string;
  readonly check: string;
  readonly interpretation: string;
}

type Range = readonly [min: number, max: number];
type Steps = readonly [RepairStep, RepairStep, RepairStep, RepairStep, RepairStep, RepairStep?];

export interface RepairGuide {
  readonly id: string;
  readonly device: DeviceCategory;
  readonly model: string;
  readonly repairType: RepairType;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly estimatedMinutes: Range;
  /** Planning estimates. DIY covers parts and consumables. Shop includes parts and labor. */
  readonly cost: { readonly currency: "USD"; readonly diy: Range; readonly retailShop: Range };
  readonly tools: readonly string[];
  readonly parts: readonly string[];
  readonly warnings: { readonly esd: string; readonly battery: string; readonly handling: string };
  readonly diagnostics: readonly [Diagnostic, ...Diagnostic[]];
  readonly steps: Steps;
  readonly referenceUrl: string;
}

function step(
  title: string, targetId: ComponentId, view: RepairStep["callout"]["view"],
  x: number, y: number, instruction: string,
): RepairStep {
  return { title, targetId, callout: { view, x, y }, instruction };
}

const electricalSafety = {
  esd: "Work on a grounded ESD mat with a grounded wrist strap. Handle boards by their edges and keep fingers off connector contacts.",
  battery: "Unplug external power before opening. Stop if the pack is swollen, leaking or unusually hot. Keep metal tools away from its terminals and never bend or puncture the cell.",
} as const;

const phone = { device: "Smartphone", model: "Fairphone 5" } as const;
const phoneTools = ["Phillips #00 driver", "Nylon spudger", "Screw organizer"];
const openPhone = step("Open the rear cover", "chassis", "rear", 95, 92,
  "Shut down and unplug the phone. Rest the screen on a clean soft surface. Lift the cover at the lower-right notch and release its clips around the perimeter.");
const removePhoneBattery = step("Isolate the battery", "battery", "interior", 50, 68,
  "Hook a fingernail into the recess at the lower edge of the battery. Pivot the pack out of its bay and set it on a clean surface away from screws.");

export const repairGuides = [
  {
    ...phone, id: "fairphone-5-screen", repairType: "Screen", title: "Replace the OLED display module",
    difficulty: "Moderate", estimatedMinutes: [20, 40],
    cost: { currency: "USD", diy: [100, 145], retailShop: [145, 220] },
    tools: phoneTools, parts: ["Fairphone 5 display assembly"],
    warnings: { ...electricalSafety, handling: "Cover fractured glass with clear tape and wear eye protection before turning the phone face down." },
    diagnostics: [
      { symptom: "Fixed stripe across the image", check: "View a screenshot from the phone on another display.", interpretation: "A clean screenshot with a stripe on the handset points to the panel or its connection." },
      { symptom: "Touches fail along one edge", check: "Remove the protector and draw lines across that edge in a drawing app. Rotate the phone and repeat.", interpretation: "A break at the same physical edge in both orientations points to the digitizer." },
    ],
    steps: [
      openPhone, removePhoneBattery,
      step("Free the display frame", "chassis", "interior", 91, 48,
        "Remove the eight black display screws with the #00 driver. Support the frame as you separate it from the screen, leaving slack in the attached ribbon."),
      step("Exchange the display cable", "board", "interior", 48, 40,
        "Lift the press connector off the core module with the nylon tip. Support the new panel beside the frame, align its plug squarely over the socket and press until it sits level."),
      step("Secure the panel", "screen", "front", 50, 50,
        "Guide the ribbon into its recess while lowering the frame onto the panel. Check for an even perimeter, then return the eight black screws to their original holes."),
      step("Check pixels and touch", "screen", "front", 50, 75,
        "Install the battery and clip on the back. Boot and inspect solid light and dark images. Draw a continuous line around all four edges and across the former fault."),
    ],
    referenceUrl: "https://support.fairphone.com/hc/en-us/articles/41339137863570",
  },
  {
    ...phone, id: "fairphone-5-usb-c", repairType: "Charging Port", title: "Replace the USB-C port module",
    difficulty: "Moderate", estimatedMinutes: [20, 35],
    cost: { currency: "USD", diy: [20, 45], retailShop: [65, 115] },
    tools: phoneTools, parts: ["Fairphone 5 USB-C port module"],
    warnings: { ...electricalSafety, handling: "Disconnect the battery before releasing the speaker or the USB-C flex. Lift the plug by its reinforced end." },
    diagnostics: [
      { symptom: "Charging cuts out with ordinary handling", check: "Inspect the socket under light for packed lint or a bent tongue. Compare two known-good cables and a working charger.", interpretation: "An unobstructed socket that drops both cables while the same charger works elsewhere implicates the port." },
      { symptom: "Charges but never appears on a computer", check: "Unlock the phone, select file transfer and retry with a verified data cable and another computer.", interpretation: "Persistent failure across hosts can indicate damaged data contacts. A successful transfer points back to the original cable or host." },
    ],
    steps: [
      openPhone, removePhoneBattery,
      step("Lift out the lower speaker", "speaker", "interior", 50, 85,
        "Remove the five silver speaker screws. Ease the speaker housing up with the plastic tip and set it aside with its screws."),
      step("Release the USB-C module", "charging-port", "interior", 50, 94,
        "Find the flex plug marked by a silver triangle above the socket. Lift the plug vertically with the spudger, then ease the socket out of its molded seat."),
      step("Seat and secure the replacement", "charging-port", "interior", 50, 94,
        "Place the new socket in the opening before attaching its flex. Check that the plug lies flat, reinstall the speaker and its five screws, then refit the battery and cover."),
      step("Test power, data and sound", "charging-port", "front", 50, 99,
        "Boot and check charging with the plug in each orientation. Transfer a small file to a computer using a data cable, then play audio through the reinstalled speaker."),
    ],
    referenceUrl: "https://support.fairphone.com/hc/en-us/articles/41346563082258",
  },
  {
    ...phone, id: "fairphone-5-battery", repairType: "Battery", title: "Exchange the removable battery",
    difficulty: "Easy", estimatedMinutes: [5, 10],
    cost: { currency: "USD", diy: [40, 65], retailShop: [60, 95] },
    tools: [], parts: ["Fairphone 5 battery"],
    warnings: { ...electricalSafety, handling: "Use the molded finger recess. A pack that binds or pushes the cover outward needs professional handling." },
    diagnostics: [
      { symptom: "Short runtime after a full charge", check: "Compare battery usage and screen-on time on two similar days.", interpretation: "Repeated short runtime without a dominant app suggests capacity loss. A single busy app warrants checking its settings first." },
      { symptom: "Shuts down with charge remaining", check: "Compare behavior at room temperature using a known-good Fairphone 5 pack if available.", interpretation: "Stable operation on the second pack isolates the original battery as the likely cause." },
    ],
    steps: [
      openPhone, removePhoneBattery,
      step("Inspect the empty bay", "battery", "interior", 50, 49,
        "Check the contact area for debris or corrosion and confirm the replacement is labeled for Fairphone 5. Stop if the contacts are bent or the bay shows liquid damage."),
      step("Fit the replacement", "battery", "interior", 50, 55,
        "Match the contact end of the pack to the phone contacts, lower the opposite edge and check that the pack lies flush. Engage the cover clips around the perimeter."),
      step("Check charge and runtime", "battery", "rear", 50, 52,
        "Boot on battery power, attach a known-good charger and confirm the percentage rises. Repeat the workload that previously caused shutdown and record the remaining charge."),
    ],
    referenceUrl: "https://www.fairphone.com/wp-content/uploads/2024/02/Fairphone5_Information-on-how-to-repair-and-recycle-SCH-09-02-2024.pdf",
  },
  {
    id: "framework-13-intel12-cooling", device: "Laptop", model: "Framework Laptop 13 (12th Gen Intel Core)",
    repairType: "Thermal Paste/Fan", title: "Replace the heatsink and fan assembly",
    difficulty: "Moderate", estimatedMinutes: [30, 55],
    cost: { currency: "USD", diy: [40, 65], retailShop: [95, 165] },
    tools: ["Torx T5 driver", "Plastic opening tool", "Lint-free wipes"],
    parts: ["12th Gen Intel-compatible heatsink and fan kit with factory thermal interface"],
    warnings: { ...electricalSafety, handling: "Allow at least five minutes for the cooling assembly to cool after shutdown. Support the input cover until its ribbon is disconnected." },
    diagnostics: [
      { symptom: "Fan rattles as speed increases", check: "Check for debris at the vents and compare the noise at idle and under a brief workload.", interpretation: "Speed-dependent scraping with clear vents points to contact at the impeller or a worn bearing." },
      { symptom: "Clock speed falls during sustained work", check: "Log temperature, utilization and fan speed using the same workload on a hard surface with clear vents.", interpretation: "Rapid thermal throttling despite fan response warrants checking fin blockage and heatsink contact." },
    ],
    steps: [
      step("Release the input cover", "chassis", "underside", 50, 78,
        "Shut down, unplug the charger and accessories, then loosen the five captive T5 base screws. Turn the laptop upright, open the lid and lift the input cover from the released corner."),
      step("Isolate the board", "battery", "interior", 50, 65,
        "Use the pull loop at the board end of the touchpad cable to detach the input cover. Slide the battery plug horizontally out of its socket by its body, keeping the plug level."),
      step("Remove the cooling module", "fan", "interior", 76, 24,
        "Release the two fan fasteners, then the captive heatsink screws in order 3, 2, 1. Gently rotate the cold plate to release the paste. Shift it just enough to slide the fan plug out by its housing."),
      step("Prepare the contact area", "heatsink", "interior", 48, 23,
        "Wipe residual paste from the processor with a lint-free wipe. Compare the new module with the old one and remove any old pads left where the kit supplies replacements. Keep the factory paste clean."),
      step("Install the matched module", "heatsink", "interior", 48, 23,
        "Connect the fan lead and lower the cold plate squarely. Tighten the numbered screws in order 1, 2, 3, then secure the fan mounts. Check cable clearance and reconnect the battery and touchpad."),
      step("Verify cooling under load", "fan", "interior", 76, 24,
        "Settle the input cover evenly and tighten the five base screws. Connect power, boot and repeat the baseline workload. Check fan response, exhaust airflow and temperatures. Shut down if temperature climbs without airflow."),
    ],
    referenceUrl: "https://guides.frame.work/Guide/Heatsink+and+Fan+Replacement+Guide/84",
  },
  {
    id: "tab-active2-battery", device: "Tablet", model: "Samsung Galaxy Tab Active2",
    repairType: "Battery", title: "Replace the removable tablet battery",
    difficulty: "Easy", estimatedMinutes: [5, 15],
    cost: { currency: "USD", diy: [25, 50], retailShop: [55, 95] },
    tools: [], parts: ["Galaxy Tab Active2-compatible battery"],
    warnings: { ...electricalSafety, handling: "Open the tablet in a dry area. Inspect the back-cover seal and clips before closing it." },
    diagnostics: [
      { symptom: "Runtime has declined between shifts", check: "Compare two shifts at similar brightness and network coverage. Check battery usage for background sync.", interpretation: "Short runtime even at light use supports battery wear. Heavy sync or poor reception can account for a single short shift." },
      { symptom: "Turns off when undocked", check: "Verify the charge level rises on a known-good adapter, then repeat with a charged compatible spare pack.", interpretation: "If the spare keeps the tablet running, replace the original pack. Shutdown with both packs warrants inspecting the tablet contacts." },
    ],
    steps: [
      step("Remove external power and case", "chassis", "rear", 90, 90,
        "Power the tablet off, lift it out of its dock and unplug USB accessories. Remove its protective outer case to expose the separate snap-on battery cover."),
      step("Unclip the battery cover", "chassis", "rear", 88, 20,
        "Place the glass on a clean cloth. Lift at the back-cover groove with a fingernail and work around the clips, keeping the cover close to the housing until it releases."),
      step("Inspect the bay and pack", "battery", "interior", 50, 65,
        "Lift the accessible edge of the pack from its recess. Check the bay for moisture, inspect the spring contacts visually and compare the replacement label with the removed battery."),
      step("Install and close", "battery", "interior", 50, 55,
        "Align the gold contacts, lower the pack and check that it sits level. Inspect the seal for lint, align the camera opening and press the back cover around its entire perimeter."),
      step("Check docked and portable use", "battery", "rear", 50, 52,
        "Refit the protective case and start the tablet on battery. Check that charging begins in its normal dock or on USB, then unplug and repeat the task that previously caused shutdown."),
    ],
    referenceUrl: "https://www.samsung.com/uk/support/mobile-devices/how-to-replace-the-battery-in-the-galaxy-tab-active2/",
  },
  {
    id: "switch-hac-001-fan", device: "Handheld Console", model: "Nintendo Switch (2017, HAC-001)",
    repairType: "Thermal Paste/Fan", title: "Replace the blower and renew the thermal interfaces",
    difficulty: "Advanced", estimatedMinutes: [60, 100],
    cost: { currency: "USD", diy: [30, 60], retailShop: [85, 145] },
    tools: ["Tri-point Y00 driver", "JIS #00 driver", "Nylon spudger", "Fine ESD tweezers", "Screw organizer", "Lint-free swabs"],
    parts: ["HAC-001 revision-matched fan", "Nonconductive thermal paste", "Shield-to-heat-pipe thermal putty", "90% or higher isopropyl alcohol"],
    warnings: { ...electricalSafety, handling: "Keep each screw with its location. The battery remains connected until the metal shield comes off. Use a nylon tool near the board." },
    diagnostics: [
      { symptom: "Grinding at the top vent", check: "Mute audio and listen during the same game in handheld mode with the intake clear.", interpretation: "Noise that follows airflow after the speakers are muted points toward blower wear or trapped debris." },
      { symptom: "Heat warning during play", check: "Check for blocked vents and feel for exhaust during a brief normal session. Stop at a heat warning.", interpretation: "A hot console with little exhaust warrants inspecting the fan and duct. Strong exhaust calls for checking the thermal interfaces too." },
    ],
    steps: [
      step("Remove the rear shell", "chassis", "rear", 50, 70,
        "Shut down fully, undock and remove Joy-Cons, game card and microSD. Map the four rear Y00 screws and JIS screws at the top, bottom, center of each rail and kickstand recess. Open the cartridge flap and lift the shell straight off."),
      step("Expose and isolate the board", "shield", "interior", 50, 52,
        "Unscrew and unplug the microSD reader. Release the shield screws and free any exhaust foam overlapping the shield. Ease the plate off the putty, then lift the battery press plug vertically with the spudger."),
      step("Clear the fan housing", "card-reader", "interior", 76, 23,
        "Remove the three heatsink screws, peel the duct foam back and lift the pipe. Open the digitizer ribbon latch and slide the ribbon out. Disconnect the game-card board press plug, remove its three screws and lift the jack bracket and board."),
      step("Exchange the blower", "fan", "interior", 57, 29,
        "Open the fan ribbon latch, withdraw the ribbon and remove the three blower screws. Transfer any missing rubber bushings to the matched fan. Mount it, insert its ribbon squarely and close the latch. Refit the reader board, bracket and both connections."),
      step("Restore thermal contact", "heatsink", "interior", 43, 42,
        "Clean the old paste from both mating surfaces with a lightly dampened alcohol swab and let them dry. Apply fresh paste at the processor contact, seat the heatsink, tighten its screws evenly and restore the foam duct. Renew the gap-filling putty where the pipe meets the shield."),
      step("Close and test disturbed parts", "chassis", "rear", 50, 70,
        "Reconnect the battery, refit the shield and microSD reader, then close the shell with the mapped screws. Boot and test touch, game-card and microSD detection. Run the same game briefly and check for smooth exhaust and normal operation."),
    ],
    referenceUrl: "https://www.ifixit.com/Guide/Nintendo+Switch+Fan+Replacement/113058",
  },
] as const satisfies readonly RepairGuide[];

export type RepairGuideId = (typeof repairGuides)[number]["id"];
