
const leaves = new FallingLeaves({
    count: 50,
    size: [15, 35],
    speed: [0.5, 2],
    wind: [-1, 1],
    opacity: 0.8,
    shapes: ['oval', 'oak', 'ginkgo']
});
leaves.start();