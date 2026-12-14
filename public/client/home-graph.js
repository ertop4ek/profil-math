export function activateGraph(card) {
  const graph = card.querySelector('svg');
  const line = graph.querySelector('.dash');
  const [left, right] = graph.querySelectorAll('circle');
  const label = card.querySelector('.graphic-tag');
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '-2';
  slider.max = '9';
  slider.value = '4';
  slider.setAttribute('aria-label', 'Высота прямой на графике параболы');
  card.append(slider);
  graph.setAttribute('aria-hidden', 'true');
  graph.querySelector('.parabola').setAttribute('d', 'M30 17 Q100 143 170 17');

  function draw() {
    const level = Number(slider.value);
    const y = 80 - 7 * level;
    const offset = 70 * Math.sqrt(Math.max(0, level) / 9);
    line.setAttribute('d', `M20 ${y}H190`);
    left.setAttribute('cx', 100 - offset);
    right.setAttribute('cx', 100 + offset);
    left.setAttribute('cy', y);
    right.setAttribute('cy', y);
    left.style.display = level < 0 ? 'none' : '';
    right.style.display = level <= 0 ? 'none' : '';
    const count = level < 0 ? 'Нет пересечений' : level === 0 ? 'Касание' : 'Два пересечения';
    label.textContent = count;
    slider.setAttribute('aria-valuetext', `Уровень ${level}. ${count}`);
  }
  function move(event) {
    const matrix = graph.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    slider.value = String(Math.round((80 - point.y) / 7));
    draw();
  }
  graph.addEventListener('pointerdown', event => {
    graph.setPointerCapture(event.pointerId);
    move(event);
  });
  graph.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' || graph.hasPointerCapture(event.pointerId)) move(event);
  });
  slider.addEventListener('input', draw);
  draw();
}
