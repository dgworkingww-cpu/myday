/** Original pictograms designed for the five illustrated idiom clues. */
export function ClueArt({id, label}:{id:number;label:string}){
 const scenes=[
  <g key="water">
   <path d="M25 92q17-13 34 0t34 0 34 0 34 0 34 0 34 0m-190 13q17-13 34 0t34 0 34 0 34 0 34 0" fill="none" stroke="#847dff" strokeWidth="2" opacity=".8"/>
   <path d="M72 60q32-32 81 0-49 32-81 0L45 80V40Z" fill="#c5beff" stroke="#e9e4ff" strokeWidth="2"/>
   <circle cx="130" cy="58" r="3" fill="#212044"/><circle cx="166" cy="51" r="7" stroke="#e9e4ff" fill="none"/><circle cx="185" cy="32" r="4" fill="#c5beff"/><circle cx="201" cy="21" r="2" fill="#c5beff"/>
  </g>,
  <g key="elephant" strokeLinejoin="round">
   <path d="M44 56q-20-20-21-5 5 15 21 9m2-4q20-20 21-5-5 15-21 9" fill="#a69af9" stroke="#e9e4ff" strokeWidth="1.5"/><ellipse cx="46" cy="60" rx="5" ry="10" fill="#eee7ff"/>
   <path d="M77 61h27m-8-7 8 7-8 7" fill="none" stroke="#f8b1a8" strokeWidth="2"/>
   <path d="M138 70c-17 1-19-23-8-28 7-4 16 6 19 13 3-17 33-24 47-8 10 8 12 23 3 35h-9l-3-13h-23l-2 14h-9l-5-15c-5 1-2 17-11 20-7 2-17-2-16-9 5 2 10 5 13 1z" fill="#c4b8ff" stroke="#ede7ff" strokeWidth="2"/>
   <circle cx="147" cy="60" r="2.5" fill="#252041"/><path d="M194 48q15-9 20 1" stroke="#c4b8ff" strokeWidth="2" fill="none"/>
  </g>,
  <g key="cat">
   <path d="M75 71V30l27 16q17-7 34 0l27-16v41c0 26-23 32-44 32S75 97 75 71z" fill="#d1c5ff" stroke="#f1ecff" strokeWidth="2"/>
   <path d="M90 69q7 6 14 0m28 0q7 6 14 0m-30 10 4 3 5-3" fill="none" stroke="#30214d" strokeWidth="2.4" strokeLinecap="round"/>
   <path d="M151 74c11 13 14 21 0 22-13-1-11-9 0-22" fill="#73befd" stroke="#daeaff" strokeWidth="1.6"/>
   <path d="M66 70l19 5m-22 8 21-1m72-6 19-5m-18 12 20 2" stroke="#f1ecff" strokeWidth="2" fill="none"/>
  </g>,
  <g key="jars" fill="none" strokeWidth="3" strokeLinejoin="round">
   <path d="M34 35h49l-6 62H40zM159 35h49l-6 62h-37z" stroke="#dbceff"/><path d="M33 35h51m74 0h51" stroke="#f5eeff" strokeLinecap="round"/>
   <path d="M94 51h51l-9-8m9 8-9 8m10 17H95l9-8m-9 8 9 8" stroke="#fbb0a8" strokeLinecap="round"/>
   <path d="M47 58l3 25m122-25 3 25" stroke="#8c7cdd" strokeWidth="1.5"/>
  </g>,
  <g key="fork">
   <path d="M22 78q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0m-185 15q14-10 28 0t28 0 28 0 28 0 28 0 28 0" fill="none" stroke="#a398fd" strokeWidth="2"/>
   <path d="M173 14l-42 38m-19-5 22 17m-22-17-12 15m23-7-12 15m23-6-12 15" fill="none" stroke="#f5b5a0" strokeWidth="4" strokeLinecap="round"/>
   <path d="M46 66q10-8 20 0m5-4 7 3m110-1 8-5" fill="none" stroke="#ddd3ff" strokeWidth="2" strokeLinecap="round"/>
  </g>,
 ];
 return <svg viewBox="0 0 240 122" role="img" aria-label={label} className="game-art">
  <path d="M15 20v-6h10m190 0h10v6m0 82v6h-10m-190 0H15v-6" fill="none" stroke="#bca9ff" opacity=".45"/>
  {scenes[id-5]}
 </svg>;
}
