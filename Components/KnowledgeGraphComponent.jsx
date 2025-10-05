import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ForceGraph3D from 'react-force-graph-3d';
import '../styles/KnowledgeGraphComponent.css';

const getGraphData = (publications) => {
    const nodes = new Set();
    const links = [];
    const mainNodeId = 'Búsqueda Principal';

    nodes.add({ id: mainNodeId, name: 'Búsqueda Principal', val: 15 });

    publications.forEach(pub => {
        const pubId = pub.título;
        nodes.add({ id: pubId, name: pub.título, val: 10 });
        links.push({ source: mainNodeId, target: pubId });

        if (pub['artículos relacionados —grafo']) {
            pub['artículos relacionados —grafo'].forEach(relatedTitle => {
                const relatedPub = publications.find(p => p.título === relatedTitle);
                if (relatedPub) {
                    const relatedId = relatedPub.título;
                    if (pubId !== relatedId) {
                        links.push({ source: pubId, target: relatedId });
                    }
                }
            });
        }
    });

    const uniqueNodes = Array.from(nodes).map(node => ({
        ...node,
        name: node.name.length > 30 ? node.name.substring(0, 30) + '...' : node.name
    }));

    return { nodes: uniqueNodes, links };
};

function KnowledgeGraphComponent() {
    const location = useLocation();
    const navigate = useNavigate();
    const graphRef = useRef();

    const [graphData, setGraphData] = useState({ nodes: [], links: [] });

    useEffect(() => {
        const { publications } = location.state || { publications: [] };
        if (publications.length === 0) {
            navigate('/result');
        } else {
            setGraphData(getGraphData(publications));
        }
    }, [location.state, navigate]);

    const handleNodeClick = (node) => {
        const publication = location.state.publications.find(p => p.título === node.id);
        if (publication) {
            const publications = location.state.publications.filter(p => p.título === node.id);
            navigate('/result', { state: { publications, searchTerm: node.id } });
        }
    };

    return (
        <div className="knowledge-graph-container">
            <button className="back-button-graph" onClick={() => navigate(-1)}>← Regresar</button>
            <div className="graph-info-box">
                <h2 className="graph-title">Grafo de Conocimiento</h2>
                <p className="graph-description">
                    Este grafo visualiza las conexiones entre los artículos relacionados con tu búsqueda. Los nodos representan publicaciones y las líneas, sus conexiones.
                </p>
            </div>
            {graphData.nodes.length > 0 ? (
                <ForceGraph3D
                    ref={graphRef}
                    graphData={graphData}
                    nodeLabel="name"
                    nodeAutoColorBy="group"
                    nodeRelSize={5}
                    linkDirectionalParticles={1}
                    linkDirectionalParticleSpeed={d => d.value * 0.005}
                    onNodeClick={handleNodeClick}
                />
            ) : (
                <div className="no-graph-data-message">
                    No se encontraron artículos relacionados para generar el grafo.
                </div>
            )}
        </div>
    );
}

export default KnowledgeGraphComponent;