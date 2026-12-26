/* ════════════════════════════════════════════════════════════════════════════
   MIMEI · DESK/SCENES
   Which scene the machine is in: night, or late by itself between 01:30
   and 05:00. The pictures that went with each scene belonged to the old
   crane desk and were removed with it on 30 Nov, as was the light scene
   (Ice).
   ════════════════════════════════════════════════════════════════════════════ */

/** 01:30 to 05:00: the night has turned into the 3 a.m. city. */
export const isLate = d => { const m = d.getHours() * 60 + d.getMinutes(); return m >= 90 && m < 300; };

/** The scene on screen at a moment: night, or late from 01:30 to 05:00. There is no light scene any more (Ice went on 30 Nov);
 *  the first argument is the old remembered choice and is ignored. */
export const sceneFor = (_choice, d = new Date()) => (isLate(d) ? 'late' : 'night');
