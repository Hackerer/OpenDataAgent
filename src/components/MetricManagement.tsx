import React, { useState } from 'react';
import UnifiedConfigPage from './UnifiedConfigPage';
import { INITIAL_METRICS, INITIAL_DIMENSIONS } from '../data/initialData';
import type { Metric, Dimension } from './types';

interface MetricManagementProps {
    onBack: () => void;
}

export const MetricManagement: React.FC<MetricManagementProps> = ({ onBack }) => {
    // State for Metrics and Dimensions
    const [metrics, setMetrics] = useState<Metric[]>(INITIAL_METRICS);
    const [dimensions, setDimensions] = useState<Dimension[]>(INITIAL_DIMENSIONS);

    // Handlers
    const handleUpdateMetrics = (newMetrics: Metric[]) => {
        setMetrics(newMetrics);
    };

    const handleUpdateDimensions = (newDimensions: Dimension[]) => {
        setDimensions(newDimensions);
    };

    const handleImportMetrics = (newMetrics: Metric[]) => {
        // Merge logic: Add new metrics, update existing ones if needed
        setMetrics(prev => {
            const existingIds = new Set(prev.map(m => m.id));
            const toAdd = newMetrics.filter(m => !existingIds.has(m.id));
            return [...prev, ...toAdd];
        });
    };

    const handleImportDimensions = (newDimensions: Dimension[]) => {
        // Merge logic
        setDimensions(prev => {
            const existingIds = new Set(prev.map(d => d.id));
            const toAdd = newDimensions.filter(d => !existingIds.has(d.id));
            return [...prev, ...toAdd];
        });
    };

    return (
        <UnifiedConfigPage
            onBack={onBack}
            metrics={metrics}
            onUpdateMetrics={handleUpdateMetrics}
            dimensions={dimensions}
            onUpdateDimensions={handleUpdateDimensions}
            onImportMetrics={handleImportMetrics}
            onImportDimensions={handleImportDimensions}
            existingMetricIds={metrics.map(m => m.id)}
            existingDimensionIds={dimensions.map(d => d.id)}
        />
    );
};
