/**
 * Lightweight D3-compatible Force Directed Layout & Selection module for WebExtensions.
 */

class Selection {
  constructor(elements) {
    this.elements = Array.isArray(elements) ? elements : (elements ? [elements] : []);
  }

  selectAll(selector) {
    const found = [];
    this.elements.forEach(el => {
      if (el.querySelectorAll) {
        found.push(...Array.from(el.querySelectorAll(selector)));
      }
    });
    return new Selection(found);
  }

  append(tagName) {
    const created = [];
    this.elements.forEach(parent => {
      const child = document.createElementNS('http://www.w3.org/2000/svg', tagName);
      parent.appendChild(child);
      created.push(child);
    });
    return new Selection(created);
  }

  remove() {
    this.elements.forEach(el => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  attr(name, value) {
    this.elements.forEach((el, i) => {
      const val = typeof value === 'function' ? value(el.__data__, i) : value;
      el.setAttribute(name, val);
    });
    return this;
  }

  style(name, value) {
    this.elements.forEach((el, i) => {
      const val = typeof value === 'function' ? value(el.__data__, i) : value;
      el.style[name] = val;
    });
    return this;
  }

  text(value) {
    this.elements.forEach((el, i) => {
      const val = typeof value === 'function' ? value(el.__data__, i) : value;
      el.textContent = val;
    });
    return this;
  }

  data(dataArr) {
    this.dataArr = dataArr;
    return this;
  }

  join(tagName) {
    const created = [];
    this.elements.forEach(parent => {
      (this.dataArr || []).forEach(d => {
        const child = document.createElementNS('http://www.w3.org/2000/svg', tagName);
        child.__data__ = d;
        parent.appendChild(child);
        created.push(child);
      });
    });
    return new Selection(created);
  }

  call(fn) {
    fn(this);
    return this;
  }
}

export function select(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  return new Selection(el);
}

export function drag() {
  let startFn, dragFn, endFn;
  const behavior = (selection) => {
    selection.elements.forEach(el => {
      let isDragging = false;
      el.addEventListener('mousedown', (e) => {
        isDragging = true;
        const d = el.__data__;
        if (startFn) startFn(e, d);

        const onMouseMove = (moveEvent) => {
          if (!isDragging) return;
          const svg = el.ownerSVGElement;
          if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = moveEvent.clientX;
            pt.y = moveEvent.clientY;
            const cursorPt = pt.matrixTransform(svg.getScreenCTM().inverse());
            moveEvent.x = cursorPt.x;
            moveEvent.y = cursorPt.y;
          }
          if (dragFn) dragFn(moveEvent, d);
        };

        const onMouseUp = (upEvent) => {
          isDragging = false;
          window.removeEventListener('mousemove', onMouseMove);
          window.removeEventListener('mouseup', onMouseUp);
          if (endFn) endFn(upEvent, d);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
      });
    });
  };

  behavior.on = (event, fn) => {
    if (event === 'start') startFn = fn;
    if (event === 'drag') dragFn = fn;
    if (event === 'end') endFn = fn;
    return behavior;
  };

  return behavior;
}

export function forceSimulation(nodes) {
  let tickFn = () => {};
  let alphaTarget = 0;
  const forces = new Map();

  nodes.forEach((n, idx) => {
    if (n.x === undefined) n.x = 400 + (Math.random() - 0.5) * 200;
    if (n.y === undefined) n.y = 260 + (Math.random() - 0.5) * 200;
    n.vx = 0;
    n.vy = 0;
  });

  const sim = {
    force(name, fn) {
      if (fn === undefined) return forces.get(name);
      forces.set(name, fn);
      return sim;
    },
    alphaTarget(target) {
      alphaTarget = target;
      return sim;
    },
    restart() {
      step();
      return sim;
    },
    on(event, fn) {
      if (event === 'tick') tickFn = fn;
      return sim;
    }
  };

  function step() {
    for (let i = 0; i < 60; i++) {
      forces.forEach(f => f(nodes));

      nodes.forEach(n => {
        if (n.fx !== null && n.fx !== undefined) n.x = n.fx;
        else n.x += n.vx * 0.1;

        if (n.fy !== null && n.fy !== undefined) n.y = n.fy;
        else n.y += n.vy * 0.1;

        n.vx *= 0.85;
        n.vy *= 0.85;
      });
    }
    tickFn();
  }

  setTimeout(step, 50);

  return sim;
}

export function forceLink(links) {
  let idFn = d => d.id;
  let distanceFn = () => 60;

  const force = (nodes) => {
    const nodeMap = new Map(nodes.map(n => [idFn(n), n]));
    links.forEach(l => {
      let sourceNode = typeof l.source === 'object' ? l.source : nodeMap.get(l.source);
      let targetNode = typeof l.target === 'object' ? l.target : nodeMap.get(l.target);
      l.source = sourceNode || l.source;
      l.target = targetNode || l.target;

      if (sourceNode && targetNode) {
        const dx = targetNode.x - sourceNode.x;
        const dy = targetNode.y - sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetDist = distanceFn(l);
        const forceMag = (dist - targetDist) * 0.05;

        const fx = (dx / dist) * forceMag;
        const fy = (dy / dist) * forceMag;

        sourceNode.vx += fx;
        sourceNode.vy += fy;
        targetNode.vx -= fx;
        targetNode.vy -= fy;
      }
    });
  };

  force.id = (fn) => { idFn = fn; return force; };
  force.distance = (fn) => { distanceFn = typeof fn === 'function' ? fn : () => fn; return force; };

  return force;
}

export function forceManyBody() {
  let strength = -200;
  const force = (nodes) => {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distSq = dx * dx + dy * dy + 1;
        const forceMag = strength / distSq;

        const fx = (dx / Math.sqrt(distSq)) * forceMag;
        const fy = (dy / Math.sqrt(distSq)) * forceMag;

        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }
    }
  };
  force.strength = (s) => { strength = s; return force; };
  return force;
}

export function forceCenter(cx, cy) {
  return (nodes) => {
    let meanX = 0, meanY = 0;
    nodes.forEach(n => { meanX += n.x; meanY += n.y; });
    meanX /= nodes.length || 1;
    meanY /= nodes.length || 1;

    const dx = cx - meanX;
    const dy = cy - meanY;
    nodes.forEach(n => { n.x += dx * 0.1; n.y += dy * 0.1; });
  };
}

export function forceCollide() {
  let radiusFn = d => d.radius || 10;
  const force = (nodes) => {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const minDist = radiusFn(a) + radiusFn(b);

        if (dist < minDist) {
          const overlap = (minDist - dist) * 0.5;
          const nx = dx / dist;
          const ny = dy / dist;

          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
        }
      }
    }
  };
  force.radius = (r) => { radiusFn = typeof r === 'function' ? r : () => r; return force; };
  return force;
}
