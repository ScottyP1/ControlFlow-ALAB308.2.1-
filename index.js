// Garden radius
const radius = 5;

// const area = PI * radius * radius;
const area = Math.PI * radius ** 2;

// Each plant requires a minimum space of 0.8 square meters.
const minSpace = 0.8;

// The area is starting with 20 plants.
let startingPlantCount = 20;

// Calc the current capacity
const maxCapacity = area / minSpace;

// Predict the plant growth after a specific number of weeks.
// __________________________________________________________________________________________ Part 1: Growing Pains
const plantGrowth = (weeks = 0) => {
    const plantCount = startingPlantCount * 2 ** weeks;
    const eightyPercent = maxCapacity * 0.8;
    const fiftyPercent = maxCapacity * 0.5;
    let action = "";

    if (plantCount > eightyPercent) action = "Pruned";
    else if (plantCount >= fiftyPercent) action = "Monitored";
    else action = "Planted";

    return `Week ${weeks}: ${plantCount} plants -> ${action}`;
};

// __________________________________________________________________________________________ Part 2: Thinking Bigger
const startingPlantsPart2 = 100;
const weeksPart2 = 10;
const plantCountAfter10Weeks = startingPlantsPart2 * 2 ** weeksPart2;
const requiredArea = plantCountAfter10Weeks * minSpace;
const additionalSpace = requiredArea - area;
const expandedRadius = Math.sqrt(requiredArea / Math.PI);

console.log(`After ${weeksPart2} weeks: ${plantCountAfter10Weeks} plants`);
console.log(`Additional space needed: ${additionalSpace.toFixed(2)} sq meters`);
console.log(`Expanded garden radius: ${expandedRadius.toFixed(2)} meters`);

// __________________________________________________________________________________________ Part 3: Errors in Judgement
try {
    const originalStartPlants = 100;
    const originalRequiredArea = originalStartPlants * minSpace;

    if (originalRequiredArea > area) {
        throw new Error(
            `Not enough space: need ${originalRequiredArea.toFixed(2)} sq meters, but only ${area.toFixed(2)} sq meters available`
        );
    }

    console.log("Original garden can hold the starting plants.");
} catch (error) {
    console.log(`Error: ${error.message}`);
}
