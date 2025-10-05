// src/components/SearchResourceComponent.jsx
import '../SearchResourceComponent.css';
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import allPublications from '/allPublications.json';
import nasaLogo from '../assets/nasaLogo.jpg';
import searchIcon from '../assets/lupaBusqueda.jpg';
import contextImage from '../assets/FotoImage.jpg';

const KeywordButton = ({ name, description }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    return (
        <div
            className="keyword-container"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
        >
            <span className="keyword">{name}</span>
            {showTooltip && <div className="keyword-tooltip">{description}</div>}
        </div>
    );
};

function SearchResourceComponent() {
    const location = useLocation();
    const navigate = useNavigate();

    const initialSearchTerm = location.state?.searchTerm || '';
    const initialPublications = location.state?.publications || [];

    const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
    const [filteredPublications, setFilteredPublications] = useState(initialPublications);

    useEffect(() => {
        if (searchTerm) {
            const results = allPublications.filter(pub =>
                pub.título.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (pub.autor && pub.autor.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (pub.keywords && pub.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())))
            );
            setFilteredPublications(results);
        } else {
            setFilteredPublications([]);
        }
    }, [searchTerm]);

    const handleGoBack = () => navigate('/');

    const handleContextSearch = (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        const newResults = allPublications.filter(pub =>
            pub.título.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (pub.autor && pub.autor.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (pub.keywords && pub.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())))
        );

        setFilteredPublications(newResults);
    };

    const handleViewGraph = () => {
        navigate('/graph', { state: { publications: filteredPublications } });
    };

    const contextData = {
        title: "Resultados de la Búsqueda",
        description: "Aquí se muestran los artículos relacionados con tu búsqueda. Puedes explorar los hallazgos clave y usar los filtros para refinar los resultados.",
    };

    return (
        <>
            <div className="context-container">
                <div className="search-bar">
                    <form className="search-form-context" onSubmit={handleContextSearch}>
                        <img src={nasaLogo} alt="NASA Logo" className="nasa-logo-context" />
                        <input
                            type="text"
                            placeholder="Filtra dentro de los resultados..."
                            className="search-input-context"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="search-button-context">
                            <img src={searchIcon} alt="Buscar" className="search-icon-context" />
                        </button>
                    </form>
                </div>

                <div className="context-box">
                    <div className="context-text-content">
                        <h2 className="context-title">{contextData.title}</h2>
                        <p className="context-description">{contextData.description}</p>
                    </div>
                    <div className="context-image-container">
                        <img src={contextImage} alt="Imagen de contexto" className="context-image" />
                        <button onClick={handleViewGraph} className="view-graph-button">Ver Grafo</button>
                    </div>
                </div>

                <div className="related-articles-section">
                    <h3 className="section-title">Artículos Relacionados</h3>
                    <ul className="articles-list">
                        {filteredPublications.length > 0 ? (
                            filteredPublications.map((article, index) => (
                                <li key={index} className="article-item">
                                    <p><strong>Título:</strong> {article.título}</p>
                                    <p><strong>Autor:</strong> {article.autor}</p>
                                    <p><strong>Año:</strong> {article["año de publicación"]}</p>
                                    <p className="article-summary">{article["Frase de resumen"]}</p>
                                    <div className="article-keywords">
                                        {article.keywords?.map((keyword, kwIndex) => (
                                            <KeywordButton
                                                key={kwIndex}
                                                name={keyword}
                                                description={article["glosario de términos"]?.[keyword] || 'No hay descripción'}
                                            />
                                        ))}
                                    </div>
                                </li>
                            ))
                        ) : (
                            <p className="no-results-message">No se encontraron artículos que coincidan.</p>
                        )}
                    </ul>
                </div>
            </div>
        </>
    );
}

export default SearchResourceComponent;