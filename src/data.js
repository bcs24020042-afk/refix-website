export const catalogue={
 Phone:{'Apple iPhone':['iPhone 16','iPhone 16 Pro Max','iPhone 17','iPhone 17 Pro','iPhone 17 Pro Max'],'Android Phone':['Android smartphone']},
 'PC Laptop':{'Asus ROG Laptop':['ASUS ROG Strix GL503VD-DB71','Asus GL551JW-AH71','Asus G501JW-BHI7N12'],'Asus VivoBook':['Asus VivoBook'],'Asus ZenBook':['Asus ZenBook'],'Acer Laptop':['Acer Laptop'],'HP Laptop':['HP Laptop']},
 Mac:{MacBook:['MacBook Core Duo','MacBook Core 2 Duo','MacBook Unibody A1278'],'MacBook Air':['MacBook Air'],'MacBook Pro':['MacBook Pro']}
}
export function components(laptop){
return [
 ['Display Assembly','Cracked screen','Flickering pixels, dark patches, or a screen that fails to respond.','Moderate','45–75 min','screen','Test brightness and inspect the panel against a solid background.','Check the replacement panel for uniform brightness and dead pixels.'],
 ['Lithium Battery','Battery drain','Short runtime, unexpected shutdowns, or trouble holding a charge.','Moderate','30–60 min','battery','Review battery health and compare runtime under a normal workload.','Confirm the charge level rises with a known-good charger.'],
 [laptop?'Motherboard':'Logic Board','Power issues','No startup response or repeated restarts with a known-good power source.','Advanced','90–150 min','board','Try a known-good power adapter and record any startup indicators.','Check startup, ports, storage access, and wireless connectivity.'],
 laptop?['Cooling Module','Overheating','Fan noise or thermal shutdowns during light tasks.','Moderate','35–60 min','fan','Check ventilation and listen for scraping or irregular fan speed.','Check fan speed and temperature during a short workload.']:['Camera Module','Camera issues','Blurry focus, a black preview, or an unresponsive camera.','Moderate','30–50 min','camera','Clean the lens and compare front and rear camera previews.','Test near and distant focus, video recording, and each lens.'],
 ['Aluminum Chassis','Frame damage','Bent edges, loose fittings, or a panel that sits unevenly.','Advanced','90–120 min','chassis','Inspect the corners and seams on a flat surface.','Inspect the panel fit and check every external button.']
]}
export const extraParts={
 'iPhone 16':[['Microphone','Poor recording','Audio recordings sound muffled.','Advanced','60–90 min','microphone','Compare a voice memo with a recording from a headset.','Record a voice memo and play it back.'],['Loudspeaker','Distorted sound','Media sounds quiet or distorted.','Moderate','40–60 min','speaker','Compare sound from the speaker and headphones.','Test speech and music at several volume levels.']],
 'MacBook Core Duo':[['RAM','Startup errors','Memory errors or failed startup.','Easy','15–30 min','memory','Confirm the supported memory type and capacity.','Verify the installed capacity in System Profiler.'],['Hard Drive','Storage failure','The startup disk is missing or reports errors.','Moderate','30–45 min','drive','Back up readable data and check the disk status.','Verify the replacement disk is detected and boots.']],
 'ASUS ROG Strix GL503VD-DB71':[['Keyboard Keys','Sticking keys','Individual keys stick or miss presses.','Moderate','20–40 min','keyboard','Identify affected keys in a text editor.','Check each repaired key for consistent input.']]
}
