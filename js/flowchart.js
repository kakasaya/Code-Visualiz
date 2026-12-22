/**
 * flowchart.js
 * Merender diagram alur (flowchart) berbasis SVG beserta animasi aliran garis & node aktif.
 */

(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function renderFlowchart(container, flowchartDef, currentStep, visitedNodes) {
    container.innerHTML = '';

    const svg = el('svg', {
      class: 'flowchart-svg',
      viewBox: flowchartDef.viewBox,
      role: 'img',
      'aria-label': 'Animasi alur algoritma'
    });

    // Arrowhead markers
    const defs = el('defs');
    const markers = [
      { id: 'arrow-default', color: '#94a3b8' },
      { id: 'arrow-active', color: '#4f46e5' },
      { id: 'arrow-true', color: '#059669' },
      { id: 'arrow-false', color: '#e11d48' }
    ];

    markers.forEach((m) => {
      const marker = el('marker', {
        id: m.id,
        viewBox: '0 0 10 10',
        refX: '8',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto-start-reverse'
      });
      marker.appendChild(el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: m.color }));
      defs.appendChild(marker);
    });

    svg.appendChild(defs);

    const activeEdgeId = currentStep ? currentStep.edgeId : null;
    const activeNodeId = currentStep ? currentStep.nodeId : null;
    const condResult = currentStep ? currentStep.conditionResult : null;

    // Layer 1: Edges
    const edgesGroup = el('g', { class: 'fc-edges-layer' });
    let activeEdgeData = null;

    flowchartDef.edges.forEach((edge) => {
      const isActive = edge.id === activeEdgeId;
      let cls = 'fc-edge';
      let markerId = 'arrow-default';

      if (isActive) {
        cls += ' active-edge';
        if (edge.kind === 'true') {
          cls += ' edge-true';
          markerId = 'arrow-true';
        } else if (edge.kind === 'false') {
          cls += ' edge-false';
          markerId = 'arrow-false';
        } else {
          markerId = 'arrow-active';
        }
        activeEdgeData = edge;
      }

      const path = el('path', {
        d: edge.d,
        class: cls,
        'marker-end': `url(#${markerId})`
      });
      edgesGroup.appendChild(path);

      if (edge.label) {
        const lbl = el(
          'text',
          {
            x: edge.lx,
            y: edge.ly,
            class: isActive ? 'fc-edge-label active-label' : 'fc-edge-label',
            'text-anchor': 'middle'
          },
          edge.label
        );
        edgesGroup.appendChild(lbl);
      }
    });
    svg.appendChild(edgesGroup);

    // Animated traveling orb on active edge
    if (activeEdgeData) {
      const orbColor =
        activeEdgeData.kind === 'true'
          ? '#059669'
          : activeEdgeData.kind === 'false'
            ? '#e11d48'
            : '#4f46e5';

      const orb = el('circle', {
        r: '5',
        class: 'fc-pulse-orb',
        fill: orbColor
      });
      const motion = el('animateMotion', {
        dur: '0.75s',
        repeatCount: 'indefinite',
        path: activeEdgeData.d
      });
      orb.appendChild(motion);
      svg.appendChild(orb);
    }

    // Layer 2: Nodes
    const nodesGroup = el('g', { class: 'fc-nodes-layer' });
    flowchartDef.nodes.forEach((node) => {
      const isActive = node.id === activeNodeId;
      const isVisited = visitedNodes && visitedNodes.has(node.id);

      let nodeCls = 'fc-node';
      if (isVisited && !isActive) nodeCls += ' visited';
      if (isActive) {
        nodeCls += ' active-node';
        if (condResult === true) nodeCls += ' node-true';
        else if (condResult === false) nodeCls += ' node-false';
      }

      const g = el('g', { class: nodeCls });
      let shape;

      if (node.type === 'pill') {
        shape = el('rect', {
          x: node.x - node.w / 2,
          y: node.y - node.h / 2,
          width: node.w,
          height: node.h,
          rx: node.h / 2,
          ry: node.h / 2,
          class: 'fc-node-shape'
        });
      } else if (node.type === 'diamond') {
        const hw = node.w / 2;
        const hh = node.h / 2;
        const pts = `${node.x},${node.y - hh} ${node.x + hw},${node.y} ${node.x},${node.y + hh} ${node.x - hw},${node.y}`;
        shape = el('polygon', {
          points: pts,
          class: 'fc-node-shape'
        });
      } else {
        shape = el('rect', {
          x: node.x - node.w / 2,
          y: node.y - node.h / 2,
          width: node.w,
          height: node.h,
          rx: 8,
          ry: 8,
          class: 'fc-node-shape'
        });
      }

      const label = el(
        'text',
        {
          x: node.x,
          y: node.y,
          class: 'fc-node-text'
        },
        node.label
      );

      g.appendChild(shape);
      g.appendChild(label);
      nodesGroup.appendChild(g);
    });

    svg.appendChild(nodesGroup);
    container.appendChild(svg);
  }

  global.AlgoFlowchart = {
    render: renderFlowchart
  };
})(window);
