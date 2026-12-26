import { registerLinearGraph } from './shared/linear-graph.js?v=3cf23bc7e1';
registerLinearGraph(JXG);
const first = document.getElementById('first'), second = document.getElementById('second');
document.addEventListener('slope-change', (event) => {
  document.getElementById('report').textContent = 'Slope of the ' + event.target.id + ' graph: ' + event.detail.slope;
});
document.getElementById('reset').addEventListener('click', () => {
  first.slope = 1; second.slope = -1;
  document.getElementById('report').textContent = 'Both slopes reset.';
});
