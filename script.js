// Initial data
const champions = [
  {
    name: "Garen",
    lane: "Top",
    difficulty: 2,
    costBE: 450,
    tags: ["fighter", "tank"],
  },
  {
    name: "Ahri",
    lane: "Mid",
    difficulty: 4,
    costBE: 4800,
    tags: ["mage", "mobility"],
  },
  {
    name: "Ashe",
    lane: "ADC",
    difficulty: 3,
    costBE: 450,
    tags: ["control", "damage"],
  },
  {
    name: "Lee Sin",
    lane: "Jungle",
    difficulty: 5,
    costBE: 4800,
    tags: ["fighter", "mobility"],
  },
  {
    name: "Leona",
    lane: "Support",
    difficulty: 2,
    costBE: 1350,
    tags: ["tank", "control"],
  },
];

// 1. List champions
function listChampions() {
  champions.forEach((champion, index) => {
  console.log(`${index + 1}) ${champion.name} - ${champion.lane} (diff: ${champion.difficulty})`);
});

console.log('_______');
  // TODO: use forEach to display all champions
  // Suggested format:
  // "1) Garen — Top (diff: 2)"
}

listChampions(champions);
let champion = champions;

// 2. Filter by lane
function filterByLane(lane) {
  let found = false;
  champions.forEach(champion => {
  if (champion.lane === lane) {
      console.log(`${champion.name}`);
      found = true;
    }
  }); 
  
  if (!found) {
    console.log(`No champion found for this lane`)
  }
    console.log('_______');
  // TODO: use forEach + if to show only the champions of the lane
  // if none found, show message "No champion found for this lane"
}

filterByLane('Jungle');

// 3. Recommendation by difficulty
function recommendForBeginner(difficulty) {
  for (const champion of champions) {
    if (champion.difficulty <= difficulty) {
    console.log(`${champion.name}`)
    }
  } 
  console.log('_______');
  console.log(`Total recommended: ${difficulty}`)
  // TODO: loop through champions and show only those with difficulty <= maxDiff
  // at the end, also show "Total recommended: X"
}

recommendForBeginner(2);
