
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';
import './App.css';

const initialNodes = [
  {
    id: '1',
    position: { x: 100, y: 100 },
    data: { label: 'Emily Carter - Missing Person' },
  },
  {
    id: '2',
    position: { x: 400, y: 50 },
    data: { label: 'Recovered Phone - Evidence' },
  },
  {
    id: '3',
    position: { x: 400, y: 250 },
    data: { label: 'Last Known Sighting - Witness' },
  },
];

const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
  },
  {
    id: 'e1-3',
    source: '1',
    target: '3',
  },
];

function App() {
  const [nodes, setNodes, onNodesChange] =
    useNodesState(initialNodes);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState(initialEdges);

  const onConnect = (connection) => {
    setEdges((currentEdges) =>
      addEdge(connection, currentEdges)
    );
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <h1>Missing Investigation Board</h1>

      <div style={{ width: '100%', height: '85vh' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          nodesDraggable={true}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
