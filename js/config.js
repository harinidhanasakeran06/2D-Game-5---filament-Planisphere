export const CONFIG = {
  canvasWidth: 960, canvasHeight: 600,
  heatLimit: 100,
  levels: [
    {name:"Level 1 — Star Nursery", tag:"GUIDED", moves:8, heatPerSpin:9, target:[0,2,4], wheels:[[0,1,2,3,4,5],[0,1,2,3,4,5]], required:1, timeLimit:0,
     description:"A calm starter lab. Align the target stars and open one portal."},
    {name:"Level 2 — Split-Sky Array", tag:"DUAL TARGET", moves:11, heatPerSpin:14, target:[1,3,5], wheels:[[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5]], required:2, timeLimit:75,
     description:"Two portal lanes. Exact matches refund one move, but the anodes heat faster and time is limited."}
  ],
  wheelCount:2, wheelRadius:112, starCount:6
};